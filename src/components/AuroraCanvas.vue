<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { canUsePointerFX, prefersReducedMotion, setAuroraStatus } from '../composables/useMotion.js'
import { scrollProgress } from '../composables/useSmoothScroll.js'

const props = defineProps({ target: { type: Object, default: null } })
const canvasRef = ref(null)
const fallback = ref(false)
const fragmentSource = `#version 300 es
precision mediump float;
uniform vec2 u_resolution; uniform vec2 u_mouse; uniform float u_time; uniform float u_scroll;
out vec4 outColor;
void main(){ vec2 uv=gl_FragCoord.xy/u_resolution; vec2 p=uv-.5; float t=u_time*.12+u_scroll*.18;
float wave=sin(p.x*5.0+t+sin(p.y*4.0-t))*.5+.5; float aur=sin(p.y*7.0-t+u_mouse.x*.25+wave)*.5+.5;
float mask=smoothstep(.8,.05,length(p+vec2(sin(t)*.08,cos(t)*.06)));
vec3 navy=vec3(.043,.067,.125), indigo=vec3(.12,.16,.32), cyan=vec3(.08,.48,.62);
vec3 c=mix(navy,indigo,smoothstep(.1,.9,wave)*.42); c=mix(c,cyan,aur*mask*.24);
outColor=vec4(c,mask*.52); }`
let gl, program, vertexShader, fragmentShader, buffer, raf = 0, resizeObserver, intersectionObserver
let visible = true, pageVisible = true, mouseX = .5, mouseY = .5, targetMouseX = .5, targetMouseY = .5, start = 0, contextLost = false
let heroNode
function compile(type, source) {
  const shader = gl.createShader(type); gl.shaderSource(shader, source); gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) { gl.deleteShader(shader); return null }
  return shader
}
function fallbackMode() { fallback.value = true; setAuroraStatus('fallback'); stop() }
function resize() {
  if (!gl || !canvasRef.value) return
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5), rect = canvasRef.value.getBoundingClientRect()
  const width = Math.max(1, Math.round(rect.width * dpr)), height = Math.max(1, Math.round(rect.height * dpr))
  if (canvasRef.value.width !== width || canvasRef.value.height !== height) { canvasRef.value.width = width; canvasRef.value.height = height; gl.viewport(0, 0, width, height) }
}
function draw(timestamp) {
  raf = 0
  if (!visible || !pageVisible || contextLost) { setAuroraStatus('paused'); return }
  if (!start) start = timestamp
  mouseX += (targetMouseX - mouseX) * .025; mouseY += (targetMouseY - mouseY) * .025
  gl.useProgram(program); gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  gl.uniform2f(gl.getUniformLocation(program, 'u_resolution'), canvasRef.value.width, canvasRef.value.height)
  gl.uniform2f(gl.getUniformLocation(program, 'u_mouse'), mouseX, mouseY)
  gl.uniform1f(gl.getUniformLocation(program, 'u_time'), (timestamp - start) / 1000)
  gl.uniform1f(gl.getUniformLocation(program, 'u_scroll'), scrollProgress.value)
  gl.drawArrays(gl.TRIANGLES, 0, 6)
  raf = requestAnimationFrame(draw)
}
function startLoop() { if (!raf && visible && pageVisible && !fallback.value && !contextLost) { setAuroraStatus('active'); raf = requestAnimationFrame(draw) } }
function stop() { if (raf) cancelAnimationFrame(raf); raf = 0 }
function pointerMove(event) { if (typeof window === 'undefined') return; const rect = heroNode?.getBoundingClientRect(); if (rect) { targetMouseX = (event.clientX - rect.left) / rect.width; targetMouseY = 1 - (event.clientY - rect.top) / rect.height } }
function visibilityChange() { pageVisible = !document.hidden; pageVisible ? startLoop() : (stop(), setAuroraStatus('paused')) }
function onContextLost(event) { event.preventDefault(); contextLost = true; stop(); fallbackMode() }
function onContextRestored() { contextLost = false; fallback.value = false; initialize() }
function initialize() {
  const canvas = canvasRef.value
  if (!canvas || prefersReducedMotion.value || typeof WebGL2RenderingContext === 'undefined') { fallbackMode(); return }
  try { gl = canvas.getContext('webgl2', { antialias: false, alpha: true, powerPreference: 'low-power' }) } catch { gl = null }
  if (!gl) { fallbackMode(); return }
  vertexShader = compile(gl.VERTEX_SHADER, '#version 300 es\nin vec2 position;\nvoid main(){gl_Position=vec4(position,0.,1.);}')
  fragmentShader = compile(gl.FRAGMENT_SHADER, fragmentSource)
  if (!vertexShader || !fragmentShader) { fallbackMode(); return }
  program = gl.createProgram(); gl.attachShader(program, vertexShader); gl.attachShader(program, fragmentShader); gl.bindAttribLocation(program, 0, 'position'); gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { fallbackMode(); return }
  buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]), gl.STATIC_DRAW)
  resize(); startLoop()
}
onMounted(() => {
  heroNode = props.target?.value ?? canvasRef.value?.parentElement
  initialize()
  if (typeof ResizeObserver !== 'undefined') { resizeObserver = new ResizeObserver(resize); resizeObserver.observe(canvasRef.value) }
  if (typeof IntersectionObserver !== 'undefined' && heroNode) { intersectionObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) startLoop(); else { stop(); setAuroraStatus('paused') } }, { threshold: 0 }); intersectionObserver.observe(heroNode) }
  canvasRef.value?.addEventListener('webglcontextlost', onContextLost); canvasRef.value?.addEventListener('webglcontextrestored', onContextRestored)
  document.addEventListener('visibilitychange', visibilityChange)
  if (canUsePointerFX.value) heroNode?.addEventListener('pointermove', pointerMove, { passive: true })
})
onUnmounted(() => {
  stop(); resizeObserver?.disconnect(); intersectionObserver?.disconnect(); document.removeEventListener('visibilitychange', visibilityChange); heroNode?.removeEventListener('pointermove', pointerMove)
  canvasRef.value?.removeEventListener('webglcontextlost', onContextLost); canvasRef.value?.removeEventListener('webglcontextrestored', onContextRestored)
  if (gl) { if (program) gl.deleteProgram(program); if (vertexShader) gl.deleteShader(vertexShader); if (fragmentShader) gl.deleteShader(fragmentShader); if (buffer) gl.deleteBuffer(buffer) }
})
</script>
<template><div class="aurora-layer pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true"><canvas ref="canvasRef" class="absolute inset-0 h-full w-full" :class="{ 'opacity-0': fallback }"></canvas><div v-if="fallback" class="aurora-fallback absolute inset-0"></div></div></template>
<style scoped>
.aurora-fallback { background: radial-gradient(ellipse at 72% 18%, rgb(56 189 248 / .13), transparent 46%), radial-gradient(ellipse at 38% 52%, rgb(49 46 129 / .24), transparent 55%), linear-gradient(145deg, #0b1120, #10172b 58%, #0b1120); }
</style>
