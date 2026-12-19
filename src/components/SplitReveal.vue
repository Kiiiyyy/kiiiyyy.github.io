<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { introDone, prefersReducedMotion } from '../composables/useMotion.js'
const props = defineProps({ delay: { type: Number, default: 0 }, stagger: { type: Number, default: 70 }, immediate: Boolean })
const root = ref(null)
const shown = ref(false)
let observer
let timer
function reveal() {
  timer = window.setTimeout(() => { shown.value = true }, props.delay)
}
onMounted(() => {
  if (props.immediate) { if (introDone.value) reveal(); else { const stop = watch(introDone, (done) => { if (done) { stop(); reveal() } }) }; return }
  if (prefersReducedMotion.value || typeof IntersectionObserver === 'undefined') { shown.value = true; return }
  observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) { reveal(); observer?.disconnect(); observer = null }
  }, { threshold: 0.15 })
  if (root.value) observer.observe(root.value)
})
watch(prefersReducedMotion, (reduced) => { if (reduced) { shown.value = true; observer?.disconnect() } })
onUnmounted(() => { observer?.disconnect(); clearTimeout(timer) })
</script>
<template><span ref="root" class="split-reveal-mask"><span class="split-reveal-inner" :class="{ 'is-shown': shown }"><slot /></span></span></template>
<style scoped>
.split-reveal-mask { display: inline-block; overflow: hidden; vertical-align: bottom; }
.split-reveal-inner { display: inline-block; opacity: 0; filter: blur(2px); transform: translate3d(0, 105%, 0); transition: transform 700ms cubic-bezier(0.16, 1, 0.3, 1), opacity 500ms ease, filter 500ms ease; will-change: transform, opacity, filter; }
.split-reveal-inner.is-shown { opacity: 1; filter: none; transform: none; will-change: auto; }
@media (prefers-reduced-motion: reduce) { .split-reveal-inner { opacity: 1; filter: none; transform: none; will-change: auto; } }
</style>
