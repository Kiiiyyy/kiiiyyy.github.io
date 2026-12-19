import { onMounted, onUnmounted, unref } from 'vue'
import { canUsePointerFX } from './useMotion.js'

export function useSpotlight(target) {
  let frame = 0
  let node
  const move = (event) => {
    if (!canUsePointerFX.value || frame) return
    const x = event.clientX, y = event.clientY
    frame = requestAnimationFrame(() => {
      frame = 0
      const rect = node.getBoundingClientRect()
      node.style.setProperty('--mx', `${x - rect.left}px`)
      node.style.setProperty('--my', `${y - rect.top}px`)
      node.style.setProperty('--spot-opacity', '1')
    })
  }
  const leave = () => { node?.style.setProperty('--spot-opacity', '0') }
  onMounted(() => { node = unref(target); node?.addEventListener('pointermove', move); node?.addEventListener('pointerleave', leave) })
  onUnmounted(() => { if (frame) cancelAnimationFrame(frame); node?.removeEventListener('pointermove', move); node?.removeEventListener('pointerleave', leave) })
}
