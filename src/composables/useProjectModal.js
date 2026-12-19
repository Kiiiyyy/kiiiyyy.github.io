import { computed, nextTick, readonly, ref } from 'vue'
import { useEventListener } from '@vueuse/core'
import { projects } from '../data/projects.js'
import { prefersReducedMotion, runViewTransition } from './useMotion.js'

// Singleton di level module: kartu proyek, command palette, dan deep-link URL
// semuanya membaca / menulis state yang sama.
const selectedProjectState = ref(null)
const transitioningSlugState = ref('')

let triggerElement = null
let isSyncInitialized = false

export const isModalOpen = computed(() => selectedProjectState.value !== null)
export const transitioningSlug = readonly(transitioningSlugState)

const getProjectSlug = (project) => project?.slug ?? project?.id ?? ''

const resolveProject = (projectOrSlug) => {
  if (!projectOrSlug) return null

  if (typeof projectOrSlug === 'object') {
    return (
      projects.find(
        (project) =>
          project.slug === projectOrSlug.slug || project.id === projectOrSlug.id,
      ) ?? null
    )
  }

  const key = String(projectOrSlug).trim()
  return projects.find((project) => project.slug === key || project.id === key) ?? null
}

/**
 * Tulis / hapus query `?project=<slug>` tanpa reload dan tanpa mengganggu
 * hash maupun parameter lain yang sedang aktif.
 */
const syncUrl = (slug) => {
  if (typeof window === 'undefined') return

  const url = new URL(window.location.href)

  if (slug) {
    url.searchParams.set('project', slug)
  } else {
    url.searchParams.delete('project')
  }

  window.history.replaceState(
    window.history.state,
    '',
    `${url.pathname}${url.search}${url.hash}`,
  )
}

/** Baca `?project=<slug>` dari URL dan selaraskan state modal. */
export function syncFromUrl() {
  if (typeof window === 'undefined') return

  const slug = new URLSearchParams(window.location.search).get('project')

  if (!slug) {
    selectedProjectState.value = null
    return
  }

  const project = resolveProject(slug)

  if (!project) {
    // Slug tidak dikenal: bersihkan URL tanpa melempar error.
    syncUrl(null)
    selectedProjectState.value = null
    return
  }

  selectedProjectState.value = project
}

/** Buka modal dari kartu proyek, command palette, atau slug deep-link. */
export function openProject(projectOrSlug) {
  const project = resolveProject(projectOrSlug)
  if (!project) return null

  if (!selectedProjectState.value && typeof document !== 'undefined') {
    // Simpan elemen pemicu untuk focus restoration saat modal ditutup.
    const active = document.activeElement
    triggerElement =
      active instanceof HTMLElement && active !== document.body ? active : null
  }

  const slug = getProjectSlug(project)
  if (selectedProjectState.value || typeof document === 'undefined' || typeof document.startViewTransition !== 'function' || prefersReducedMotion.value) {
    selectedProjectState.value = project
    syncUrl(slug)
    return project
  }
  transitioningSlugState.value = slug
  const transition = runViewTransition(async () => {
    selectedProjectState.value = project
    syncUrl(slug)
    await nextTick()
  })
  transition?.finished?.finally(() => { transitioningSlugState.value = '' })

  return project
}

/** Tutup modal, bersihkan query param, lalu kembalikan fokus ke pemicu. */
export function closeProject() {
  if (!selectedProjectState.value) return
  const slug = getProjectSlug(selectedProjectState.value)
  if (typeof document !== 'undefined' && typeof document.startViewTransition === 'function' && !prefersReducedMotion.value) {
    transitioningSlugState.value = slug
    const transition = runViewTransition(async () => { selectedProjectState.value = null; syncUrl(null); await nextTick() })
    transition?.finished?.finally(() => { transitioningSlugState.value = '' })
  } else { selectedProjectState.value = null; syncUrl(null) }

  const target = triggerElement
  triggerElement = null

  nextTick(() => {
    // Elemen pemicu bisa saja sudah tidak ada di DOM (mis. kartu ter-filter).
    if (target && target.isConnected && typeof target.focus === 'function') {
      target.focus({ preventScroll: true })
    }
  })
}

/**
 * Dipanggil sekali di root (`App.vue`): dukung tombol back/forward browser
 * dan buka modal otomatis bila halaman dibuka dengan `?project=<slug>`.
 */
export function initProjectModalSync() {
  if (typeof window === 'undefined' || isSyncInitialized) return

  isSyncInitialized = true
  useEventListener(window, 'popstate', syncFromUrl)
  syncFromUrl()
}

export function useProjectModal() {
  return {
    selectedProject: readonly(selectedProjectState),
    isModalOpen,
    openProject,
    closeProject,
    syncFromUrl,
    transitioningSlug,
  }
}
