<script setup>
import { computed, onUnmounted } from 'vue'
import { X } from 'lucide-vue-next'
import { cn } from '../lib/cn.js'
import { useDevHud } from '../composables/useDevHud.js'
import { useLocale } from '../composables/useLocale.js'
const { t } = useLocale()

const {
  isHudVisible,
  fps,
  domNodes,
  breakpoint,
  viewport,
  scrollPercent,
  scrollY,
  engine,
  isReducedMotion,
  closeHud,
  auroraStatus,
  scrollVelocity,
  activeLockCount,
  isFinePointer,
} = useDevHud()

const fpsStyles = {
  good: 'text-accent-cyan',
  warn: 'text-amber-400',
  bad: 'text-rose-400',
}

const fpsStyle = computed(() => {
  if (fps.value >= 50) return fpsStyles.good
  if (fps.value >= 30) return fpsStyles.warn
  return fpsStyles.bad
})
const statusStyles = { active: 'text-accent-cyan', paused: 'text-amber-400', fallback: 'text-ink-muted' }

onUnmounted(() => {
  closeHud()
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 translate-y-1"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-1"
    >
      <aside
        v-if="isHudVisible"
        :aria-label="t('hud.aria')"
        class="fixed bottom-5 left-5 z-50 w-64 max-w-[calc(100vw-2.5rem)] rounded-xl border border-navy-800 bg-navy-950/90 p-3.5 font-mono text-[11px] shadow-xl backdrop-blur-md"
      >
        <div class="flex items-center justify-between gap-2">
          <p class="flex items-center gap-2 uppercase tracking-widest text-ink-secondary">
            <span class="h-1.5 w-1.5 rounded-full bg-accent-cyan" aria-hidden="true"></span>
            Dev Perf HUD
          </p>
          <button
            type="button"
            :aria-label="t('hud.close')"
            class="inline-flex h-6 w-6 items-center justify-center rounded-md border border-navy-800 text-ink-muted transition-colors hover:border-navy-700 hover:text-ink-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
            @click="closeHud"
          >
            <X :size="12" aria-hidden="true" />
          </button>
        </div>

        <dl class="mt-3 space-y-1.5">
          <div class="flex items-center justify-between gap-3">
            <dt class="text-ink-muted">{{ t('hud.fps') }}</dt>
            <dd :class="cn('font-semibold tabular-nums', fpsStyle)">{{ fps }}</dd>
          </div>

          <div class="flex items-center justify-between gap-3">
            <dt class="text-ink-muted">{{ t('hud.viewport') }}</dt>
            <dd class="tabular-nums text-ink-primary">
              <span class="text-accent-cyan">{{ breakpoint }}</span>
              <span class="text-ink-muted"> · </span>
              {{ t('hud.pixels', { value: viewport }) }}
            </dd>
          </div>

          <div class="flex items-center justify-between gap-3">
            <dt class="text-ink-muted">{{ t('hud.scroll') }}</dt>
            <dd class="tabular-nums text-ink-primary">
              {{ scrollPercent }}%
              <span class="text-ink-muted"> · </span>
              {{ t('hud.pixels', { value: scrollY }) }}
            </dd>
          </div>

          <div class="flex items-center justify-between gap-3">
            <dt class="text-ink-muted">{{ t('hud.engine') }}</dt>
            <dd :class="engine === 'Lenis Smooth' ? 'text-accent-cyan' : 'text-ink-primary'">
              {{ engine }}
            </dd>
          </div>

          <div class="flex items-center justify-between gap-3">
            <dt class="text-ink-muted">{{ t('hud.motion') }}</dt>
            <dd :class="isReducedMotion ? 'text-amber-400' : 'text-ink-primary'">
              {{ isReducedMotion ? t('hud.reduced') : t('hud.full') }}
            </dd>
          </div>

          <div class="flex items-center justify-between gap-3">
            <dt class="text-ink-muted">{{ t('hud.aurora') }}</dt>
            <dd :class="cn('font-semibold', statusStyles[auroraStatus] || statusStyles.fallback)">{{ t(`hud.${auroraStatus}`) }}</dd>
          </div>
          <div class="flex items-center justify-between gap-3">
            <dt class="text-ink-muted">{{ t('hud.velocity') }}</dt>
            <dd class="tabular-nums text-ink-primary">{{ scrollVelocity.toFixed(2) }} px/f</dd>
          </div>
          <div class="flex items-center justify-between gap-3">
            <dt class="text-ink-muted">{{ t('hud.locks') }}</dt>
            <dd class="tabular-nums text-ink-primary">{{ activeLockCount }}</dd>
          </div>
          <div class="flex items-center justify-between gap-3">
            <dt class="text-ink-muted">{{ t('hud.pointer') }}</dt>
            <dd class="text-ink-primary">{{ isFinePointer ? t('hud.fine') : t('hud.touch') }}</dd>
          </div>
          <div class="flex items-center justify-between gap-3">
            <dt class="text-ink-muted">{{ t('hud.dom') }}</dt>
            <dd class="tabular-nums text-ink-primary">{{ t('hud.nodes', { value: domNodes }) }}</dd>
          </div>
        </dl>
      </aside>
    </Transition>
  </Teleport>
</template>
