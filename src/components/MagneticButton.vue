<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { canUsePointerFX } from '../composables/useMotion.js'
const props = defineProps({ strength: { type: Number, default: 0.28 }, as: { type: String, default: 'div', validator: (value) => ['div', 'span'].includes(value) } })
const element = ref(null)
let frame = 0, targetX = 0, targetY = 0, x = 0, y = 0
function animate() {
  x += (targetX - x) * 0.18; y += (targetY - y) * 0.18
  element.value.style.transform = `translate3d(${x}px, ${y}px, 0)`
  if (Math.abs(targetX - x) < 0.1 && Math.abs(targetY - y) < 0.1) { x = targetX; y = targetY; element.value.style.transform = `translate3d(${x}px, ${y}px, 0)`; frame = 0; return }
  frame = requestAnimationFrame(animate)
}
function move(event) {
  if (!canUsePointerFX.value) return
  const rect = element.value.getBoundingClientRect()
  targetX = (event.clientX - rect.left - rect.width / 2) * props.strength
  targetY = (event.clientY - rect.top - rect.height / 2) * props.strength
  if (!frame) frame = requestAnimationFrame(animate)
}
function reset() { targetX = 0; targetY = 0; if (!frame) frame = requestAnimationFrame(animate) }
onMounted(() => { element.value?.addEventListener('pointermove', move); element.value?.addEventListener('pointerleave', reset) })
onUnmounted(() => { cancelAnimationFrame(frame); element.value?.removeEventListener('pointermove', move); element.value?.removeEventListener('pointerleave', reset) })
</script>
<template><component :is="props.as" ref="element" class="magnetic-wrapper"><slot /></component></template>
