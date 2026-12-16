import { nextTick, readonly, ref } from 'vue'
import { useEventListener } from '@vueuse/core'
import { toggleHud } from './useDevHud.js'

// Singleton di level module: satu command palette untuk seluruh aplikasi.
const isOpenState = ref(false)

/** State readonly supaya komponen lain tidak bisa mengubah paksa. */
export const isOpen = readonly(isOpenState)

let triggerElement = null
let isShortcutRegistered = false

export function open() {
  if (isOpenState.value) return

  if (typeof document !== 'undefined') {
    const active = document.activeElement
    triggerElement =
      active instanceof HTMLElement && active !== document.body ? active : null
  }

  isOpenState.value = true
}

export function close() {
  if (!isOpenState.value) return

  isOpenState.value = false

  const target = triggerElement
  triggerElement = null

  if (!target) return

  nextTick(() => {
    if (target.isConnected && typeof target.focus === 'function') {
      target.focus({ preventScroll: true })
    }
  })
}

export function toggle() {
  if (isOpenState.value) {
    close()
  } else {
    open()
  }
}

/**
 * Shortcut global: `Ctrl/Cmd + K` untuk command palette dan
 * `Ctrl/Cmd + Shift + D` untuk toggle Dev / Perf HUD.
 * Dipanggil sekali di root (`App.vue`) agar listener otomatis dibersihkan
 * bersama scope komponen root.
 */
export function registerCommandPaletteShortcut() {
  if (typeof window === 'undefined' || isShortcutRegistered) return

  isShortcutRegistered = true

  useEventListener(window, 'keydown', (event) => {
    const modifier = event.metaKey || event.ctrlKey
    if (!modifier) return

    const key = event.key.toLowerCase()

    if (event.shiftKey && key === 'd') {
      event.preventDefault()
      toggleHud()
      return
    }

    if (key === 'k') {
      event.preventDefault()
      toggle()
    }
  })
}

export function useCommandPalette() {
  return { isOpen, open, close, toggle }
}
