import { computed, ref, watch } from 'vue'
import { useIntersectionObserver, usePreferredReducedMotion } from '@vueuse/core'

const EASING = 'cubic-bezier(0.22, 1, 0.36, 1)'

/**
 * Reveal sekali jalan saat elemen masuk viewport.
 * Begitu terlihat, observer langsung berhenti (trigger once).
 * Jika `prefers-reduced-motion: reduce`, elemen langsung tampil tanpa animasi.
 */
export function useScrollReveal(targetRef, { threshold = 0.12, delay = 0 } = {}) {
  const prefersReducedMotion = usePreferredReducedMotion()
  const isVisible = ref(false)
  const isReduced = computed(() => prefersReducedMotion.value === 'reduce')

  const { stop } = useIntersectionObserver(
    targetRef,
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return

      isVisible.value = true
      stop()
    },
    { threshold, rootMargin: '0px 0px -10% 0px' },
  )

  watch(
    isReduced,
    (reduced) => {
      if (!reduced) return

      isVisible.value = true
      stop()
    },
    { immediate: true },
  )

  const revealStyle = computed(() => {
    if (isReduced.value) return {}

    return {
      opacity: isVisible.value ? '1' : '0',
      transform: isVisible.value ? 'translate3d(0, 0, 0)' : 'translate3d(0, 18px, 0)',
      transition: [
        `opacity 520ms ${EASING} ${delay}ms`,
        `transform 520ms ${EASING} ${delay}ms`,
        'border-color 200ms ease',
        'background-color 200ms ease',
      ].join(', '),
    }
  })

  return { isVisible, isReduced, revealStyle }
}
