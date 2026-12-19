<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { markIntroDone, prefersReducedMotion } from '../composables/useMotion.js'
import { useLocale } from '../composables/useLocale.js'

const { t } = useLocale()
const visible = ref(false)
const exiting = ref(false)
const progress = ref(0)
let timer
let finishTimer

onMounted(() => {
  let seen = false
  try { seen = sessionStorage.getItem('portfolio-intro-seen') === '1' } catch { /* storage may be blocked */ }
  if (seen || prefersReducedMotion.value) { markIntroDone(); return }
  visible.value = true
  const start = performance.now()
  const tick = () => {
    progress.value = Math.min(100, Math.floor(((performance.now() - start) / 650) * 100))
    if (progress.value < 100) timer = requestAnimationFrame(tick)
    else {
      exiting.value = true
      markIntroDone()
      try { sessionStorage.setItem('portfolio-intro-seen', '1') } catch { /* storage may be blocked */ }
      finishTimer = window.setTimeout(() => { visible.value = false }, 720)
    }
  }
  timer = requestAnimationFrame(tick)
})
onUnmounted(() => { cancelAnimationFrame(timer); clearTimeout(finishTimer) })
</script>

<template>
  <div v-if="visible" class="intro-curtain fixed inset-0 z-[100] grid place-items-center bg-navy-950" :class="{ 'intro-curtain--exit pointer-events-none': exiting }" aria-hidden="true">
    <div class="text-center">
      <div class="font-sans text-4xl font-bold tracking-tight text-ink-primary">DR</div>
      <p class="mt-3 font-mono text-[10px] uppercase tracking-[0.3em] text-accent-cyan">{{ t('intro.loading') }}</p>
      <div class="mt-3 font-mono text-xs tabular-nums text-ink-secondary">{{ String(progress).padStart(2, '0') }}</div>
    </div>
  </div>
</template>

<style scoped>
.intro-curtain { transition: transform 720ms cubic-bezier(0.76, 0, 0.24, 1); }
.intro-curtain--exit { transform: translate3d(0, -100%, 0); }
</style>
