import { computed, readonly, ref } from 'vue'

const reducedState = ref(false)
const fineState = ref(false)
const introState = ref(false)
const mediaQueries = []

function watchQuery(query, state) {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
  const media = window.matchMedia(query)
  const update = () => { state.value = media.matches }
  update()
  if (typeof media.addEventListener === 'function') media.addEventListener('change', update)
  else media.addListener?.(update)
  mediaQueries.push({ media, update })
}

if (typeof window !== 'undefined') {
  watchQuery('(prefers-reduced-motion: reduce)', reducedState)
  watchQuery('(pointer: fine)', fineState)
}

export const prefersReducedMotion = readonly(reducedState)
export const isFinePointer = readonly(fineState)
export const canUsePointerFX = computed(() => fineState.value && !reducedState.value)
export const introDone = readonly(introState)
export function markIntroDone() { introState.value = true }
export function cleanupMotionListeners() {
  for (const { media, update } of mediaQueries.splice(0)) {
    if (typeof media.removeEventListener === 'function') media.removeEventListener('change', update)
    else media.removeListener?.(update)
  }
}
