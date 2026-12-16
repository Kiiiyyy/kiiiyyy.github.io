import { computed } from 'vue'
import {
  useElementBounding,
  useMediaQuery,
  usePreferredReducedMotion,
  useWindowSize,
} from '@vueuse/core'

/**
 * Parallax vertikal ringan berbasis `transform` (GPU only, tanpa layout shift).
 *
 * Catatan penting: `targetRef` harus menunjuk elemen statis (tanpa transform)
 * yang dipakai sebagai acuan ukur. Pasang `parallaxStyle` pada elemen anak,
 * supaya pengukuran tidak berosilasi karena transform-nya sendiri.
 */
export function useScrollParallax(targetRef, { speed = 0.12, maxOffset = 40 } = {}) {
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const prefersReducedMotion = usePreferredReducedMotion()
  const { height: viewportHeight } = useWindowSize()
  const { top, height } = useElementBounding(targetRef)

  const isEnabled = computed(
    () => isDesktop.value && prefersReducedMotion.value !== 'reduce',
  )

  const parallaxStyle = computed(() => {
    if (!isEnabled.value) return { transform: 'translate3d(0, 0, 0)' }

    const viewport = viewportHeight.value
    if (!viewport || !height.value) return { transform: 'translate3d(0, 0, 0)' }

    const distanceFromCenter = top.value + height.value / 2 - viewport / 2
    const offset = Math.max(Math.min(distanceFromCenter * speed, maxOffset), -maxOffset)

    return { transform: `translate3d(0, ${offset.toFixed(2)}px, 0)` }
  })

  return { isEnabled, parallaxStyle }
}
