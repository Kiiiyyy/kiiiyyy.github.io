<script setup>
import { onKeyStroke, useScrollLock } from '@vueuse/core'
import { computed, onUnmounted, watch } from 'vue'
import { ExternalLink, Github, X } from 'lucide-vue-next'
import BaseBadge from './ui/BaseBadge.vue'
import BaseButton from './ui/BaseButton.vue'
import { startScroll, stopScroll } from '../composables/useSmoothScroll.js'

const props = defineProps({
  project: {
    type: Object,
    default: null,
  },
  open: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close'])

const isLocked = useScrollLock(document.body, false)

watch(
  () => props.open,
  (value) => {
    isLocked.value = value

    // Selaraskan Lenis dengan state modal supaya latar tidak ikut bergeser.
    if (value) {
      stopScroll()
    } else {
      startScroll()
    }
  },
  { immediate: true },
)

onUnmounted(() => {
  startScroll()
})

const close = () => emit('close')

onKeyStroke('Escape', () => {
  if (props.open) close()
})

const statusStyles = {
  Live: 'border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan',
  Aktif: 'border-brand-500/30 bg-brand-500/10 text-brand-500',
  Internal: 'border-navy-700 bg-navy-850 text-ink-secondary',
  Eksperimen: 'border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan',
  'Studi Kasus PKL (non-NDA)': 'border-navy-700 bg-navy-850 text-ink-secondary',
}

const statusStyle = computed(
  () => statusStyles[props.project?.status] ?? statusStyles.Internal,
)

const isUsableLink = (url) => Boolean(url) && url !== '#'

const hasRepo = computed(() => isUsableLink(props.project?.repoUrl))
const hasDemo = computed(() => isUsableLink(props.project?.demoUrl))
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="open && project"
        class="fixed inset-0 z-[60] flex items-end justify-center overflow-y-auto bg-navy-950/80 p-4 backdrop-blur-sm sm:items-center"
        data-lenis-prevent
        @click.self="close"
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          class="relative w-full max-w-2xl rounded-2xl border border-navy-800 bg-navy-900 p-6 shadow-xl shadow-navy-950/40 transition-transform duration-200 sm:p-8"
          data-lenis-prevent
        >
          <button
            type="button"
            aria-label="Tutup detail proyek"
            class="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-navy-800 text-ink-secondary transition-colors hover:border-navy-700 hover:text-ink-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
            @click="close"
          >
            <X :size="16" aria-hidden="true" />
          </button>

          <div class="flex flex-wrap items-center gap-2 pr-10">
            <BaseBadge>{{ project.category }}</BaseBadge>
            <span
              class="inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs"
              :class="statusStyle"
            >
              {{ project.status }}
            </span>
          </div>

          <h2 id="project-modal-title" class="mt-4 text-2xl font-bold tracking-tight text-ink-primary">
            {{ project.title }}
          </h2>
          <p class="mt-1 font-mono text-xs text-ink-muted">{{ project.role }}</p>

          <p class="mt-4 text-sm leading-relaxed text-ink-secondary">{{ project.description }}</p>

          <div v-if="project.highlights.length" class="mt-6">
            <h3 class="font-mono text-xs uppercase tracking-widest text-accent-cyan">Highlight</h3>
            <ul class="mt-3 space-y-2">
              <li
                v-for="highlight in project.highlights"
                :key="highlight"
                class="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
              >
                <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden="true"></span>
                <span>{{ highlight }}</span>
              </li>
            </ul>
          </div>

          <div class="mt-6">
            <h3 class="font-mono text-xs uppercase tracking-widest text-accent-cyan">Tech Stack</h3>
            <div class="mt-3 flex flex-wrap gap-2">
              <BaseBadge v-for="tech in project.techStack" :key="tech" variant="neutral">
                {{ tech }}
              </BaseBadge>
            </div>
          </div>

          <div v-if="hasDemo || hasRepo" class="mt-7 flex flex-wrap gap-3">
            <BaseButton v-if="hasDemo" :href="project.demoUrl" external>
              <ExternalLink :size="16" aria-hidden="true" />
              Live Demo
            </BaseButton>
            <BaseButton v-if="hasRepo" :href="project.repoUrl" external variant="secondary">
              <Github :size="16" aria-hidden="true" />
              Repository
            </BaseButton>
          </div>
          <p v-else class="mt-7 text-xs text-ink-muted">
            Link demo dan repository belum tersedia untuk proyek ini.
          </p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
