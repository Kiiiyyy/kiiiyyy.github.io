<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { canUsePointerFX } from '../composables/useMotion.js'
import { useLocale } from '../composables/useLocale.js'
const { t } = useLocale()
const enabled = ref(false), visible = ref(false), project = ref(false), interactive = ref(false)
const x = ref(-100), y = ref(-100)
let targetX = -100, targetY = -100, frame = 0
function tick() {
  x.value += (targetX - x.value) * 0.22; y.value += (targetY - y.value) * 0.22
  if (Math.abs(targetX - x.value) < 0.15 && Math.abs(targetY - y.value) < 0.15) { x.value = targetX; y.value = targetY; frame = 0; return }
  frame = requestAnimationFrame(tick)
}
function move(event) { targetX = event.clientX; targetY = event.clientY; visible.value = true; if (!frame) frame = requestAnimationFrame(tick) }
function over(event) { const target = event.target instanceof Element ? event.target.closest('[data-cursor="project"], a, button, [role="button"]') : null; project.value = target?.getAttribute('data-cursor') === 'project'; interactive.value = Boolean(target) }
function leave(event) { if (!event.relatedTarget) visible.value = false }
onMounted(() => { enabled.value = canUsePointerFX.value; if (!enabled.value) return; window.addEventListener('pointermove', move, { passive: true }); document.addEventListener('pointerover', over); window.addEventListener('pointerout', leave) })
onUnmounted(() => { cancelAnimationFrame(frame); window.removeEventListener('pointermove', move); document.removeEventListener('pointerover', over); window.removeEventListener('pointerout', leave) })
</script>
<template><div v-if="enabled" class="custom-cursor pointer-events-none fixed left-0 top-0 z-[120]" :class="{ 'is-visible': visible }" :style="{ transform: `translate3d(${x}px, ${y}px, 0)` }" aria-hidden="true"><span class="cursor-core"></span><span class="cursor-ring" :class="{ 'is-interactive': interactive, 'is-project': project }">{{ project ? t('cursor.viewProject') : '' }}</span></div></template>
<style scoped>
.custom-cursor { opacity: 0; transition: opacity 180ms ease; }
.custom-cursor.is-visible { opacity: 1; }
.cursor-core { position: absolute; width: 4px; height: 4px; border-radius: 9999px; background: #38bdf8; transform: translate(-50%, -50%); }
.cursor-ring { position: absolute; width: 28px; height: 28px; border: 1px solid rgb(56 189 248 / .65); border-radius: 9999px; transform: translate(-50%, -50%); transition: width 180ms ease, height 180ms ease, background 180ms ease; }
.cursor-ring.is-interactive { width: 42px; height: 42px; background: rgb(56 189 248 / .08); }
.cursor-ring.is-project { display: grid; width: 92px; height: 38px; place-items: center; border-radius: 9999px; font: 9px ui-monospace, monospace; letter-spacing: .1em; color: #f8fafc; }
</style>
