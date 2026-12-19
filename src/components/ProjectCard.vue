<script setup>
import { Github, ExternalLink, ArrowUpRight } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import { useMediaQuery, useMouseInElement, usePreferredReducedMotion } from '@vueuse/core'
import BaseBadge from './ui/BaseBadge.vue'
import { cn } from '../lib/cn.js'
import { useLocale } from '../composables/useLocale.js'
import { useSpotlight } from '../composables/useSpotlight.js'
import { isModalOpen, transitioningSlug } from '../composables/useProjectModal.js'
const { t, pickLocalized } = useLocale()

const props = defineProps({
  project: {
    type: Object,
    required: true,
  },
})
const coverStyle = computed(() => transitioningSlug.value === props.project.slug && !isModalOpen.value ? { viewTransitionName: 'project-cover' } : {})

const emit = defineEmits(['select'])

const maxVisibleTech = 4
const visibleTech = computed(() => props.project.techStack.slice(0, maxVisibleTech))
const remainingTech = computed(() =>
  Math.max(props.project.techStack.length - maxVisibleTech, 0),
)

const statusStyles = {
  Live: 'border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan',
  Aktif: 'border-brand-500/30 bg-brand-500/10 text-brand-500',
  Active: 'border-brand-500/30 bg-brand-500/10 text-brand-500',
  Internal: 'border-navy-700 bg-navy-850 text-ink-secondary',
  Eksperimen: 'border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan',
  Experimental: 'border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan',
  'Studi Kasus PKL (non-NDA)': 'border-navy-700 bg-navy-850 text-ink-secondary',
  'Internship Case Study (non-NDA)': 'border-navy-700 bg-navy-850 text-ink-secondary',
}

const statusStyle = computed(
  () => statusStyles[pickLocalized(props.project.status)] ?? statusStyles.Internal,
)
const statusKeys = { Live: 'live', Aktif: 'active', Active: 'active', Internal: 'internal', Eksperimen: 'experimental', Experimental: 'experimental', 'Studi Kasus PKL (non-NDA)': 'caseStudy', 'Internship Case Study (non-NDA)': 'caseStudy' }
const statusKey = computed(() => statusKeys[pickLocalized(props.project.status)] ?? 'internal')

const isUsableLink = (url) => Boolean(url) && url !== '#'

const open = () => emit('select', props.project)

// Sorotan radial halus mengikuti kursor — hanya di perangkat pointer presisi.
const cardRef = ref(null)
useSpotlight(cardRef)
const { elementX, elementY } = useMouseInElement(cardRef, { type: 'client' })
const isFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
const prefersReducedMotion = usePreferredReducedMotion()

const isGlowEnabled = computed(
  () => isFinePointer.value && prefersReducedMotion.value !== 'reduce',
)

const glowStyle = computed(() => {
  if (!isGlowEnabled.value) return {}

  return {
    '--mouse-x': `${elementX.value}px`,
    '--mouse-y': `${elementY.value}px`,
  }
})
</script>

<template>
  <article
    ref="cardRef"
    data-cursor="project"
    class="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-navy-800 bg-navy-900 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-navy-700 hover:bg-navy-850"
    :style="glowStyle"
  >
    <div
      v-if="isGlowEnabled"
      class="project-card-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      aria-hidden="true"
    ></div>

    <div class="relative flex h-full flex-col">
      <div class="project-cover mb-5 h-24 rounded-xl border border-navy-800/80" :style="coverStyle" aria-hidden="true"></div>
      <div class="flex flex-wrap items-center gap-2">
         <BaseBadge>{{ pickLocalized(project.category) }}</BaseBadge>
        <span
          :class="cn('inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs', statusStyle)"
        >
          {{ t(`common.${statusKey}`) }}
        </span>
      </div>

      <h3 class="mt-4 text-lg sm:text-xl font-semibold text-ink-primary">
        {{ pickLocalized(project.title) }}
      </h3>
       <p class="mt-1 font-mono text-xs text-ink-muted">{{ pickLocalized(project.role) }}</p>
      <p class="mt-3 text-sm leading-relaxed text-ink-secondary">{{ pickLocalized(project.tagline) }}</p>

      <div class="mt-4 flex flex-wrap gap-2">
        <BaseBadge v-for="tech in visibleTech" :key="tech" variant="neutral">
          {{ tech }}
        </BaseBadge>
        <BaseBadge v-if="remainingTech > 0" variant="neutral">+{{ remainingTech }}</BaseBadge>
      </div>

      <div class="mt-auto flex items-center justify-between gap-3 border-t border-navy-800/80 pt-4">
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-xl text-sm font-semibold text-brand-500 transition-colors hover:text-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
          :aria-label="t('projectCard.details', { title: pickLocalized(project.title) })"
          @click="open"
        >
          {{ t('projectCard.detail') }}
          <ArrowUpRight :size="16" aria-hidden="true" />
        </button>

        <div class="flex items-center gap-1">
          <a
            v-if="isUsableLink(project.repoUrl)"
            :href="project.repoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-navy-800 text-ink-secondary transition-colors hover:border-navy-700 hover:text-ink-primary"
            :aria-label="t('projectCard.repository', { title: pickLocalized(project.title) })"
          >
            <Github :size="16" aria-hidden="true" />
          </a>
          <a
            v-if="isUsableLink(project.demoUrl)"
            :href="project.demoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-navy-800 text-ink-secondary transition-colors hover:border-navy-700 hover:text-ink-primary"
            :aria-label="t('projectCard.demo', { title: pickLocalized(project.title) })"
          >
            <ExternalLink :size="16" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  </article>
</template>
