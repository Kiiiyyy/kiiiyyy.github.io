import { computed, readonly, ref, watch } from 'vue'
import {
  tryOnScopeDispose,
  usePreferredReducedMotion,
  useWindowScroll,
  useWindowSize,
} from '@vueuse/core'
import { activeLockCount, isLenisActive, scrollProgress, scrollVelocity } from './useSmoothScroll.js'
import { auroraStatus, isFinePointer } from './useMotion.js'

// Singleton di level module: HUD tersembunyi secara default dan hanya
// menjalankan loop RAF ketika benar-benar terlihat.
const isHudVisibleState = ref(false)

export const isHudVisible = readonly(isHudVisibleState)

const fps = ref(0)
const domNodes = ref(0)

const { width, height } = useWindowSize()
const { y } = useWindowScroll()
const reducedMotion = usePreferredReducedMotion()

const FPS_SAMPLE_WINDOW = 500

let rafId = null
let frameCount = 0
let sampleStart = 0

const readDomNodeCount = () =>
  typeof document === 'undefined' ? 0 : document.getElementsByTagName('*').length

const measureFrame = (timestamp) => {
  if (!isHudVisibleState.value) {
    rafId = null
    return
  }

  if (!sampleStart) sampleStart = timestamp

  frameCount += 1
  const elapsed = timestamp - sampleStart

  // Render angka tiap ~500ms supaya tidak berkedip liar tiap frame.
  if (elapsed >= FPS_SAMPLE_WINDOW) {
    const sample = (frameCount * 1000) / elapsed
    fps.value = fps.value === 0 ? Math.round(sample) : Math.round(fps.value * 0.72 + sample * 0.28)
    domNodes.value = readDomNodeCount()
    frameCount = 0
    sampleStart = timestamp
  }

  rafId = window.requestAnimationFrame(measureFrame)
}

const startLoop = () => {
  if (typeof window === 'undefined' || rafId !== null) return

  frameCount = 0
  sampleStart = 0
  fps.value = 0
  domNodes.value = readDomNodeCount()
  rafId = window.requestAnimationFrame(measureFrame)
}

const stopLoop = () => {
  if (typeof window === 'undefined' || rafId === null) return

  window.cancelAnimationFrame(rafId)
  rafId = null
  frameCount = 0
  sampleStart = 0
}

watch(isHudVisibleState, (visible) => {
  if (visible) {
    startLoop()
  } else {
    stopLoop()
  }
})

// Aman dipanggil di luar scope (module-level singleton) berkat fail silently.
tryOnScopeDispose(stopLoop)

const breakpoint = computed(() => {
  const w = width.value
  if (w >= 1536) return '2xl'
  if (w >= 1280) return 'xl'
  if (w >= 1024) return 'lg'
  if (w >= 768) return 'md'
  if (w >= 640) return 'sm'
  return 'base'
})

const viewport = computed(() => `${width.value}×${height.value}`)
const scrollPercent = computed(() => Math.round(scrollProgress.value * 100))
const scrollY = computed(() => Math.round(y.value))
const engine = computed(() => (isLenisActive.value ? 'Lenis Smooth' : 'Native'))
const isReducedMotion = computed(() => reducedMotion.value === 'reduce')

export function toggleHud() {
  isHudVisibleState.value = !isHudVisibleState.value
}

export function closeHud() {
  if (!isHudVisibleState.value) return

  isHudVisibleState.value = false
  stopLoop()
  fps.value = 0
}

export function useDevHud() {
  return {
    isHudVisible,
    fps: readonly(fps),
    domNodes: readonly(domNodes),
    breakpoint,
    viewport,
    scrollPercent,
    scrollY,
    engine,
    isReducedMotion,
    isLenisActive,
    auroraStatus,
    scrollVelocity,
    activeLockCount,
    isFinePointer,
    toggleHud,
    closeHud,
  }
}
