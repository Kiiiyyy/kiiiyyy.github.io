<script setup>
import { onKeyStroke, useClipboard, useScrollLock } from '@vueuse/core'
import { computed, nextTick, onUnmounted, ref, watch } from 'vue'
import { Check, Copy, ExternalLink, Github, X } from 'lucide-vue-next'
import BaseBadge from './ui/BaseBadge.vue'
import BaseButton from './ui/BaseButton.vue'
import { startScroll, stopScroll } from '../composables/useSmoothScroll.js'
import { useLocale } from '../composables/useLocale.js'
import { transitioningSlug } from '../composables/useProjectModal.js'
const { t, pickLocalized } = useLocale()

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
const dialogRef = ref(null)

watch(
  () => props.open,
  async (value) => {
    isLocked.value = value

    // Selaraskan Lenis dengan state modal supaya latar tidak ikut bergeser.
    if (value) {
      stopScroll('modal')
      await nextTick()
      // Fokus awal ke kontainer dialog; focus trap meneruskan Tab ke tombol.
      dialogRef.value?.focus()
    } else {
      startScroll('modal')
    }
  },
  { immediate: true },
)

onUnmounted(() => {
  startScroll('modal')
  if (resetTimer) clearTimeout(resetTimer)
})

const close = () => emit('close')

onKeyStroke('Escape', () => {
  if (props.open) close()
})

/* -------------------------------------------------------------------------
   Focus trap ringan: Tab / Shift+Tab hanya berputar di dalam dialog.
   ------------------------------------------------------------------------- */
const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

const getFocusableElements = () => {
  const nodes = Array.from(dialogRef.value?.querySelectorAll(FOCUSABLE_SELECTOR) ?? [])

  return nodes.filter(
    (element) =>
      element instanceof HTMLElement &&
      (element.offsetParent !== null || element === document.activeElement),
  )
}

const trapFocus = (event) => {
  if (event.key !== 'Tab') return

  const items = getFocusableElements()

  if (!items.length) {
    event.preventDefault()
    dialogRef.value?.focus()
    return
  }

  const first = items[0]
  const last = items[items.length - 1]
  const active = document.activeElement
  const isInside = items.includes(active)

  if (event.shiftKey) {
    if (!isInside || active === first || active === dialogRef.value) {
      event.preventDefault()
      last.focus()
    }
    return
  }

  if (!isInside || active === last) {
    event.preventDefault()
    first.focus()
  }
}

/* -------------------------------------------------------------------------
   Salin link deep-link proyek aktif.
   ------------------------------------------------------------------------- */
const { copy, isSupported } = useClipboard({ legacy: true })
const copyState = ref('idle')
let resetTimer = null

// Clipboard API bisa tidak tersedia (non-HTTPS / browser lama), jadi
// sediakan fallback textarea + execCommand seperti di ContactFooter.
const fallbackCopy = (text) => {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.top = '-9999px'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()

  const succeeded = document.execCommand('copy')
  document.body.removeChild(textarea)

  if (!succeeded) throw new Error('Copy command failed')
}

const copyLabel = computed(() => {
  if (copyState.value === 'copied') return t('modal.copied')
  if (copyState.value === 'error') return t('modal.failed')
  return t('modal.copy')
})

const copyLink = async () => {
  const url = window.location.href

  try {
    if (isSupported.value) {
      await copy(url)
    } else {
      fallbackCopy(url)
    }
    copyState.value = 'copied'
  } catch {
    copyState.value = 'error'
  }

  if (resetTimer) clearTimeout(resetTimer)
  resetTimer = setTimeout(() => {
    copyState.value = 'idle'
  }, 2200)
}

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
  () => statusStyles[pickLocalized(props.project?.status)] ?? statusStyles.Internal,
)
const statusKeys = { Live: 'live', Aktif: 'active', Active: 'active', Internal: 'internal', Eksperimen: 'experimental', Experimental: 'experimental', 'Studi Kasus PKL (non-NDA)': 'caseStudy', 'Internship Case Study (non-NDA)': 'caseStudy' }
const statusKey = computed(() => statusKeys[pickLocalized(props.project?.status)] ?? 'internal')
const localizedHighlights = computed(() => pickLocalized(props.project?.highlights) ?? [])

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
          ref="dialogRef"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          tabindex="-1"
          class="relative w-full max-w-2xl rounded-2xl border border-navy-800 bg-navy-900 p-6 shadow-xl shadow-navy-950/40 outline-none transition-transform duration-200 sm:p-8"
          data-lenis-prevent
          @keydown="trapFocus"
        >
          <div class="flex items-start justify-between gap-3">
            <div class="flex flex-wrap items-center gap-2">
              <BaseBadge>{{ pickLocalized(project.category) }}</BaseBadge>
              <span
                class="inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs"
                :class="statusStyle"
              >
                 {{ t(`common.${statusKey.value}`) }}
              </span>
            </div>

            <div class="flex shrink-0 items-center gap-2">
              <button
                type="button"
                class="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-navy-800 px-2.5 text-xs font-semibold text-ink-secondary transition-colors hover:border-navy-700 hover:text-ink-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 sm:px-3"
                :aria-label="copyLabel"
                @click="copyLink"
              >
                <Check
                  v-if="copyState === 'copied'"
                  :size="14"
                  class="text-accent-cyan"
                  aria-hidden="true"
                />
                <Copy v-else :size="14" aria-hidden="true" />
                <span class="hidden sm:inline">{{ copyLabel }}</span>
              </button>

              <button
                type="button"
                :aria-label="t('modal.close')"
                class="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-navy-800 text-ink-secondary transition-colors hover:border-navy-700 hover:text-ink-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
                @click="close"
              >
                <X :size="16" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div class="project-cover mt-5 h-32 rounded-xl border border-navy-800/80" :style="transitioningSlug === project.slug ? { viewTransitionName: 'project-cover' } : {}" aria-hidden="true"></div>

          <p
            v-if="copyState === 'copied'"
            class="mt-3 font-mono text-xs text-accent-cyan"
            role="status"
            aria-live="polite"
          >
            {{ t('modal.copied') }}
          </p>

          <h2 id="project-modal-title" class="mt-4 text-2xl font-bold tracking-tight text-ink-primary">
            {{ pickLocalized(project.title) }}
          </h2>
          <p class="mt-1 font-mono text-xs text-ink-muted">{{ pickLocalized(project.role) }}</p>

          <p class="mt-4 text-sm leading-relaxed text-ink-secondary">{{ pickLocalized(project.description) }}</p>

          <div v-if="localizedHighlights.length" class="mt-6">
            <h3 class="font-mono text-xs uppercase tracking-widest text-accent-cyan">{{ t('modal.highlight') }}</h3>
            <ul class="mt-3 space-y-2">
              <li
                v-for="highlight in localizedHighlights"
                :key="highlight"
                class="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
              >
                <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden="true"></span>
                <span>{{ pickLocalized(highlight) }}</span>
              </li>
            </ul>
          </div>

          <div class="mt-6">
            <h3 class="font-mono text-xs uppercase tracking-widest text-accent-cyan">{{ t('modal.tech') }}</h3>
            <div class="mt-3 flex flex-wrap gap-2">
              <BaseBadge v-for="tech in project.techStack" :key="tech" variant="neutral">
                {{ tech }}
              </BaseBadge>
            </div>
          </div>

          <div v-if="hasDemo || hasRepo" class="mt-7 flex flex-wrap gap-3">
            <BaseButton v-if="hasDemo" :href="project.demoUrl" external>
              <ExternalLink :size="16" aria-hidden="true" />
              {{ t('modal.demo') }}
            </BaseButton>
            <BaseButton v-if="hasRepo" :href="project.repoUrl" external variant="secondary">
              <Github :size="16" aria-hidden="true" />
              {{ t('modal.repository') }}
            </BaseButton>
          </div>
          <p v-else class="mt-7 text-xs text-ink-muted">
            {{ t('modal.unavailable') }}
          </p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
