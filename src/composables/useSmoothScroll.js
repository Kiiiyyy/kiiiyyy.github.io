import Lenis from 'lenis'
import { computed, readonly, ref } from 'vue'

// Singleton di level module: satu instance Lenis untuk seluruh aplikasi.
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'
const SCROLL_OFFSET = -72

export const scrollProgress = ref(0)
export const scrollVelocity = ref(0)

// Lock registry: beberapa overlay (modal, command palette, dst.) boleh meminta
// scroll berhenti bersamaan tanpa saling menimpa state satu sama lain.
const scrollLocks = new Set()
export const activeLockCount = computed(() => scrollLocks.size)
const isLenisActiveState = ref(false)

/** True bila engine smooth scroll Lenis benar-benar aktif (bukan native). */
export const isLenisActive = readonly(isLenisActiveState)

let lenis = null
let rafId = null
let isInitialized = false

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia(REDUCED_MOTION_QUERY).matches

const updateScrollProgress = () => {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight

  if (scrollableHeight <= 0) {
    scrollProgress.value = 0
    return
  }

  scrollProgress.value = Math.min(Math.max(window.scrollY / scrollableHeight, 0), 1)
}

let previousScrollY = 0
let previousScrollTime = 0
const updateTelemetry = ({ scroll, velocity }) => {
  if (Number.isFinite(scroll)) {
    const limit = document.documentElement.scrollHeight - window.innerHeight
    scrollProgress.value = limit > 0 ? Math.min(Math.max(scroll / limit, 0), 1) : 0
  }
  if (Number.isFinite(velocity)) scrollVelocity.value = velocity
  previousScrollY = window.scrollY
  previousScrollTime = performance.now()
}
const updateNativeTelemetry = () => {
  const now = performance.now()
  const elapsed = previousScrollTime ? Math.max(now - previousScrollTime, 1) : 16
  scrollVelocity.value = (window.scrollY - previousScrollY) / elapsed
  previousScrollY = window.scrollY
  previousScrollTime = now
  updateScrollProgress()
}

/**
 * Inisialisasi smooth scroll berbasis Lenis.
 * Jika pengguna memilih `prefers-reduced-motion: reduce`, Lenis tidak dibuat
 * sehingga scroll kembali ke perilaku native browser.
 */
export function initSmoothScroll() {
  if (typeof window === 'undefined' || isInitialized) return lenis

  isInitialized = true
  updateScrollProgress()

  window.addEventListener('scroll', updateNativeTelemetry, { passive: true })
  window.addEventListener('resize', updateScrollProgress, { passive: true })

  if (prefersReducedMotion()) return null

  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    syncTouch: false,
  })
  lenis.on('scroll', updateTelemetry)

  isLenisActiveState.value = true

  const raf = (time) => {
    lenis?.raf(time)
    rafId = window.requestAnimationFrame(raf)
  }

  rafId = window.requestAnimationFrame(raf)

  return lenis
}

/** Bersihkan RAF loop, listener, dan instance Lenis agar tidak bocor. */
export function destroySmoothScroll() {
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId)
    rafId = null
  }

  window.removeEventListener('scroll', updateNativeTelemetry)
  window.removeEventListener('resize', updateScrollProgress)

  scrollLocks.clear()
  scrollVelocity.value = 0
  isLenisActiveState.value = false

  if (lenis) {
    lenis.destroy()
    lenis = null
  }

  isInitialized = false
}

/**
 * Wrapper scroll yang aman dipakai di mana pun.
 * Lenis aktif -> animasi inersia; Lenis nonaktif -> fallback native.
 */
export function scrollTo(target, options = {}) {
  if (typeof target === 'string' && !document.querySelector(target)) return

  const element = typeof target === 'string' ? document.querySelector(target) : target

  // Lenis otomatis membaca `scroll-margin-top` (section memakai `scroll-mt-20` = 80px).
  // Jadi offset navbar hanya dipakai bila elemen belum punya scroll-margin,
  // supaya section tidak berhenti terlalu jauh di bawah navbar.
  const hasScrollMargin =
    element instanceof HTMLElement &&
    (Number.parseFloat(getComputedStyle(element).scrollMarginTop) || 0) > 0
  const offset = hasScrollMargin ? 0 : SCROLL_OFFSET

  if (lenis) {
    lenis.scrollTo(element ?? target, { offset, ...options })
    return
  }

  const behavior = prefersReducedMotion() ? 'auto' : 'smooth'

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior })
    return
  }

  if (!element) return

  const top = element.getBoundingClientRect().top + window.scrollY - Math.abs(SCROLL_OFFSET)
  window.scrollTo({ top, behavior })
}

/**
 * Bekukan scroll (dipakai saat modal / command palette terbuka).
 * `owner` menjaga agar dua overlay yang terbuka bersamaan tidak saling
 * menghidupkan scroll saat salah satunya ditutup.
 */
export function stopScroll(owner = 'default') {
  scrollLocks.add(owner)
  if (!lenis) return
  lenis.stop()
}

/**
 * Lanjutkan scroll kembali normal hanya bila tidak ada owner lain
 * yang masih memegang lock.
 */
export function startScroll(owner = 'default') {
  scrollLocks.delete(owner)
  if (!lenis || scrollLocks.size > 0) return
  lenis.start()
}
