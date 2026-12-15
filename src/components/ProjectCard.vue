<script setup>
import { Github, ExternalLink, ArrowUpRight } from 'lucide-vue-next'
import { computed } from 'vue'
import BaseBadge from './ui/BaseBadge.vue'
import { cn } from '../lib/cn.js'

const props = defineProps({
  project: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['select'])

const maxVisibleTech = 4
const visibleTech = computed(() => props.project.techStack.slice(0, maxVisibleTech))
const remainingTech = computed(() =>
  Math.max(props.project.techStack.length - maxVisibleTech, 0),
)

const statusStyles = {
  Live: 'border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan',
  Aktif: 'border-brand-500/30 bg-brand-500/10 text-brand-500',
  Internal: 'border-navy-700 bg-navy-850 text-ink-secondary',
  Eksperimen: 'border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan',
  'Studi Kasus PKL (non-NDA)': 'border-navy-700 bg-navy-850 text-ink-secondary',
}

const statusStyle = computed(
  () => statusStyles[props.project.status] ?? statusStyles.Internal,
)

const isUsableLink = (url) => Boolean(url) && url !== '#'

const open = () => emit('select', props.project)
</script>

<template>
  <article
    class="flex h-full flex-col rounded-2xl border border-navy-800 bg-navy-900 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-navy-700 hover:bg-navy-850"
  >
    <div class="flex flex-wrap items-center gap-2">
      <BaseBadge>{{ project.category }}</BaseBadge>
      <span
        :class="cn('inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs', statusStyle)"
      >
        {{ project.status }}
      </span>
    </div>

    <h3 class="mt-4 text-lg sm:text-xl font-semibold text-ink-primary">
      {{ project.title }}
    </h3>
    <p class="mt-1 font-mono text-xs text-ink-muted">{{ project.role }}</p>
    <p class="mt-3 text-sm leading-relaxed text-ink-secondary">{{ project.tagline }}</p>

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
        :aria-label="`Lihat detail proyek ${project.title}`"
        @click="open"
      >
        Detail
        <ArrowUpRight :size="16" aria-hidden="true" />
      </button>

      <div class="flex items-center gap-1">
        <a
          v-if="isUsableLink(project.repoUrl)"
          :href="project.repoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-navy-800 text-ink-secondary transition-colors hover:border-navy-700 hover:text-ink-primary"
          :aria-label="`Buka repository ${project.title}`"
        >
          <Github :size="16" aria-hidden="true" />
        </a>
        <a
          v-if="isUsableLink(project.demoUrl)"
          :href="project.demoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-navy-800 text-ink-secondary transition-colors hover:border-navy-700 hover:text-ink-primary"
          :aria-label="`Buka demo ${project.title}`"
        >
          <ExternalLink :size="16" aria-hidden="true" />
        </a>
      </div>
    </div>
  </article>
</template>
