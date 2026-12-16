<script setup>
import { computed, nextTick, onUnmounted, ref, watch } from 'vue'
import { useClipboard, useEventListener, useScrollLock } from '@vueuse/core'
import {
  Briefcase,
  CornerDownLeft,
  FolderGit2,
  Github,
  GraduationCap,
  House,
  Link as LinkIcon,
  Linkedin,
  Mail,
  MessageCircle,
  Search,
  Terminal,
  User,
} from 'lucide-vue-next'
import { cn } from '../lib/cn.js'
import { profile } from '../data/profile.js'
import { projects } from '../data/projects.js'
import { useCommandPalette } from '../composables/useCommandPalette.js'
import { useProjectModal } from '../composables/useProjectModal.js'
import { useDevHud } from '../composables/useDevHud.js'
import { scrollTo, startScroll, stopScroll } from '../composables/useSmoothScroll.js'
import { useLocale } from '../composables/useLocale.js'

const { isOpen, close } = useCommandPalette()
const { openProject } = useProjectModal()
const { isHudVisible, toggleHud } = useDevHud()
const { locale, toggleLocale, t, pickLocalized } = useLocale()

const query = ref('')
const activeIndex = ref(0)
const inputRef = ref(null)
const listRef = ref(null)

const isBodyLocked = useScrollLock(document.body, false)

const { copy, isSupported } = useClipboard({ legacy: true })
const statusMessage = ref('')
let statusTimer = null

const setStatus = (message) => {
  statusMessage.value = message

  if (statusTimer) clearTimeout(statusTimer)
  statusTimer = setTimeout(() => {
    statusMessage.value = ''
  }, 2600)
}

watch(isOpen, async (value) => {
  isBodyLocked.value = value

  if (value) {
    stopScroll('cmdk')
    query.value = ''
    activeIndex.value = 0
    await nextTick()
    inputRef.value?.focus()
    return
  }

  startScroll('cmdk')
})

onUnmounted(() => {
  startScroll('cmdk')
  if (statusTimer) clearTimeout(statusTimer)
})

// Clipboard API bisa tidak tersedia (non-HTTPS / browser lama),
// jadi sediakan fallback textarea + execCommand.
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

const copyText = async (text, successMessage) => {
  try {
    if (isSupported.value) {
      await copy(text)
    } else {
      fallbackCopy(text)
    }
    setStatus(successMessage)
  } catch {
    setStatus(t('cmdk.copyFailed'))
  }
}

const findSocial = (name) => profile.socials.find((social) => social.name === name)

const github = findSocial('github')
const linkedin = findSocial('linkedin')
const whatsapp = findSocial('whatsapp')

const goToSection = (target) => {
  close()
  nextTick(() => scrollTo(target))
}

const openExternal = (href) => {
  if (!href) return
  close()
  window.open(href, '_blank', 'noopener,noreferrer')
}

const openProjectFromPalette = (project) => {
  close()
  nextTick(() => openProject(project))
}

const toggleHudCommand = () => {
  toggleHud()
  setStatus(isHudVisible.value ? t('cmdk.statusOn') : t('cmdk.statusOff'))
}

const buildGroups = () => [
  {
    name: t('cmdk.groups.nav'),
    items: [
      {
        id: 'nav-beranda',
        label: t('nav.home'),
        subtitle: t('cmdk.navHome'),
        keywords: 'home hero awal beranda',
        icon: House,
        run: () => goToSection('#beranda'),
      },
      {
        id: 'nav-tentang',
        label: t('nav.about'),
        subtitle: t('cmdk.navAbout'),
        keywords: 'about tentang profil bio',
        icon: User,
        run: () => goToSection('#tentang'),
      },
      {
        id: 'nav-pengalaman',
        label: t('nav.experience'),
        subtitle: t('cmdk.navExperience'),
        keywords: 'experience pengalaman kerja magang pkl',
        icon: Briefcase,
        run: () => goToSection('#pengalaman'),
      },
      {
        id: 'nav-projects',
        label: t('nav.projects'),
        subtitle: t('cmdk.navProjects'),
        keywords: 'projects proyek portfolio karya',
        icon: FolderGit2,
        run: () => goToSection('#projects'),
      },
      {
        id: 'nav-pendidikan',
        label: t('nav.education'),
        subtitle: t('cmdk.navEducation'),
        keywords: 'pendidikan aktivitas education activity organisasi kampus',
        icon: GraduationCap,
        run: () => goToSection('#pendidikan'),
      },
      {
        id: 'nav-kontak',
        label: t('nav.contact'),
        subtitle: t('cmdk.navContact'),
        keywords: 'kontak contact hubungi email whatsapp',
        icon: Mail,
        run: () => goToSection('#kontak'),
      },
    ],
  },
  {
    name: t('cmdk.groups.projects'),
    items: projects.map((project) => ({
      id: `project-${project.slug}`,
        label: pickLocalized(project.title),
        subtitle: `${pickLocalized(project.category)} · ${pickLocalized(project.role)}`,
       keywords: `${project.slug} ${project.id} ${pickLocalized(project.category)} ${pickLocalized(project.tagline)} ${pickLocalized(project.title, 'id')} ${pickLocalized(project.title, 'en')} proyek project`,
      icon: FolderGit2,
      run: () => openProjectFromPalette(project),
    })),
  },
  {
    name: t('cmdk.groups.quick'),
    items: [
      { id: 'switch-language', label: t('cmdk.switch'), subtitle: t('cmdk.language', { locale: locale.value.toUpperCase() }), keywords: 'language bahasa switch ganti id en', icon: Search, badge: locale.value.toUpperCase(), run: toggleLocale },
      {
        id: 'copy-email',
        label: t('cmdk.copyEmail'),
        subtitle: profile.email,
        keywords: 'salin copy email kontak',
        icon: Mail,
        run: () => copyText(profile.email, t('cmdk.emailCopied', { email: profile.email })),
      },
      {
        id: 'open-github',
        label: t('cmdk.github'),
        subtitle: t('cmdk.githubHint'),
        keywords: 'github git repo kode',
        icon: Github,
        run: () => openExternal(github?.href),
      },
      {
        id: 'open-linkedin',
        label: t('cmdk.linkedin'),
        subtitle: t('cmdk.linkedinHint'),
        keywords: 'linkedin kerja profesional',
        icon: Linkedin,
        run: () => openExternal(linkedin?.href),
      },
      {
        id: 'open-whatsapp',
        label: t('cmdk.whatsapp'),
        subtitle: t('cmdk.whatsappHint'),
        keywords: 'whatsapp wa chat pesan kontak',
        icon: MessageCircle,
        run: () => openExternal(whatsapp?.href),
      },
    ],
  },
  {
    name: t('cmdk.groups.tools'),
    items: [
      {
        id: 'toggle-hud',
        label: t('cmdk.hudToggle'),
        subtitle: t('cmdk.hudHint'),
        keywords: 'dev hud perf performance fps debug toggle',
        icon: Terminal,
        badge: isHudVisible.value ? 'ON' : 'OFF',
        run: toggleHudCommand,
      },
      {
        id: 'copy-page-link',
        label: t('cmdk.copyPage'),
        subtitle: t('cmdk.copyPageHint'),
        keywords: 'salin copy link url share halaman',
        icon: LinkIcon,
        run: () => copyText(window.location.href, t('cmdk.pageCopied')),
      },
    ],
  },
]

const normalizedQuery = computed(() => query.value.trim().toLowerCase())

const filteredGroups = computed(() => {
  const keyword = normalizedQuery.value
  const groups = buildGroups()

  if (!keyword) return groups

  return groups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        [item.label, item.subtitle, item.keywords].some((value) =>
          String(value ?? '').toLowerCase().includes(keyword),
        ),
      ),
    }))
    .filter((group) => group.items.length > 0)
})

// Ratakan index global supaya navigasi keyboard tetap linear antar grup.
const indexedGroups = computed(() => {
  let index = -1

  return filteredGroups.value.map((group) => ({
    ...group,
    items: group.items.map((item) => {
      index += 1
      return { ...item, index }
    }),
  }))
})

const flatItems = computed(() => indexedGroups.value.flatMap((group) => group.items))

watch(query, () => {
  activeIndex.value = 0
})

watch(flatItems, (items) => {
  if (activeIndex.value >= items.length) activeIndex.value = 0
})

watch(activeIndex, () => {
  nextTick(() => {
    const activeNode = listRef.value?.querySelector('[data-command-active="true"]')
    activeNode?.scrollIntoView({ block: 'nearest' })
  })
})

const moveActive = (delta) => {
  const total = flatItems.value.length
  if (!total) return
  activeIndex.value = (activeIndex.value + delta + total) % total
}

const runItem = (item) => {
  if (!item) return
  item.run()
}

const handleKeydown = (event) => {
  if (!isOpen.value) return

  if (event.key === 'ArrowDown') {
    event.preventDefault()
    moveActive(1)
    return
  }

  if (event.key === 'ArrowUp') {
    event.preventDefault()
    moveActive(-1)
    return
  }

  if (event.key === 'Enter') {
    if (event.isComposing) return
    event.preventDefault()
    runItem(flatItems.value[activeIndex.value])
    return
  }

  if (event.key === 'Escape') {
    event.preventDefault()
    close()
  }
}

useEventListener(window, 'keydown', handleKeydown)

const itemClass = (active) =>
  cn(
    'group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors focus:outline-none',
    active
      ? 'bg-navy-850 text-ink-primary'
      : 'text-ink-secondary hover:bg-navy-850/60 hover:text-ink-primary',
  )

const iconClass = (active) =>
  cn(
    'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-navy-950/70 transition-colors',
    active ? 'border-brand-500/50 text-brand-500' : 'border-navy-800 text-accent-cyan',
  )

const badgeStyles = {
  ON: 'border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan',
  OFF: 'border-navy-700 bg-navy-850 text-ink-muted',
}

const badgeClass = (value) =>
  cn(
    'shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px]',
    badgeStyles[value] ?? badgeStyles.OFF,
  )

const kbdClass =
  'inline-flex h-5 min-w-5 items-center justify-center rounded border border-navy-700 bg-navy-950 px-1 font-mono text-[10px] text-ink-secondary'
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-if="isOpen"
        class="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-navy-950/80 p-4 pt-20 backdrop-blur-sm sm:pt-28"
        data-lenis-prevent
        @click.self="close"
      >
        <div
          role="dialog"
          aria-modal="true"
          :aria-label="t('cmdk.search')"
          class="w-full max-w-xl overflow-hidden rounded-2xl border border-navy-800 bg-navy-900 shadow-xl shadow-navy-950/40"
        >
          <div class="flex items-center gap-3 border-b border-navy-800 px-4 py-3.5">
            <Search :size="18" class="shrink-0 text-ink-muted" aria-hidden="true" />
            <input
              ref="inputRef"
              v-model="query"
              type="text"
              class="h-6 w-full bg-transparent text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none"
              :placeholder="t('cmdk.placeholder')"
              :aria-label="t('cmdk.search')"
              autocomplete="off"
              spellcheck="false"
            />
            <kbd :class="kbdClass">{{ t('cmdk.escape') }}</kbd>
          </div>

          <div ref="listRef" class="max-h-[min(60vh,26rem)] overflow-y-auto p-2" data-lenis-prevent>
            <template v-if="indexedGroups.length">
              <div v-for="group in indexedGroups" :key="group.name" class="py-1">
                <p class="px-3 pb-1.5 pt-2 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  {{ group.name }}
                </p>

                <button
                  v-for="item in group.items"
                  :key="item.id"
                  type="button"
                  :data-command-active="item.index === activeIndex ? 'true' : 'false'"
                  :class="itemClass(item.index === activeIndex)"
                  @mouseenter="activeIndex = item.index"
                  @click="runItem(item)"
                >
                  <span :class="iconClass(item.index === activeIndex)">
                    <component :is="item.icon" :size="15" aria-hidden="true" />
                  </span>

                  <span class="min-w-0 flex-1">
                    <span class="block truncate text-sm font-medium">{{ item.label }}</span>
                    <span class="mt-0.5 block truncate text-xs text-ink-muted">{{ item.subtitle }}</span>
                  </span>

                  <span v-if="item.badge" :class="badgeClass(item.badge)">
                    {{ item.badge }}
                  </span>
                  <CornerDownLeft
                    v-else-if="item.index === activeIndex"
                    :size="14"
                    class="shrink-0 text-ink-muted"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </template>

            <div v-else class="px-3 py-10 text-center">
              <p class="text-sm text-ink-secondary">
                {{ t('cmdk.empty', { query: query.trim() }) }}
              </p>
              <p class="mt-1.5 text-xs text-ink-muted">
                {{ t('cmdk.emptyHint') }}
              </p>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2 border-t border-navy-800 px-4 py-2.5">
            <p class="min-w-0 truncate text-xs text-ink-muted" role="status" aria-live="polite">
              {{ statusMessage || t('cmdk.footer') }}
            </p>

            <div class="flex items-center gap-3 font-mono text-[10px] text-ink-muted">
              <span class="inline-flex items-center gap-1">
                <kbd :class="kbdClass">↑↓</kbd>
                <span class="sr-only">{{ t('common.keyboardHint') }}</span>
                {{ t('cmdk.navigation') }}
              </span>
              <span class="inline-flex items-center gap-1">
                <kbd :class="kbdClass">↵</kbd>
                {{ t('cmdk.select') }}
              </span>
              <span class="inline-flex items-center gap-1">
                <kbd :class="kbdClass">{{ t('cmdk.escape') }}</kbd>
                {{ t('cmdk.close') }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
