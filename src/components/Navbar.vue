<script setup>
import { onKeyStroke, useIntersectionObserver, useWindowScroll } from '@vueuse/core'
import { computed, onMounted, ref } from 'vue'
import { Menu, Search, X } from 'lucide-vue-next'
import { cn } from '../lib/cn.js'
import { scrollProgress, scrollTo } from '../composables/useSmoothScroll.js'
import { useCommandPalette } from '../composables/useCommandPalette.js'
import { useLocale } from '../composables/useLocale.js'

const { y } = useWindowScroll()
const isScrolled = computed(() => y.value > 20)

const { open: openCommandPalette } = useCommandPalette()

const isMac =
  typeof navigator !== 'undefined' &&
  /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent)
const shortcutLabel = isMac ? '⌘ K' : 'Ctrl K'

const isOpen = ref(false)
const { locale, setLocale, t, pickLocalized } = useLocale()

const navLinks = [
  { key: 'home', id: 'beranda', href: '#beranda' },
  { key: 'about', id: 'tentang', href: '#tentang' },
  { key: 'experience', id: 'pengalaman', href: '#pengalaman' },
  { key: 'projects', id: 'projects', href: '#projects' },
  { key: 'education', id: 'pendidikan', href: '#pendidikan' },
]

const activeSection = ref('beranda')

const desktopLinkClasses = (id) =>
  cn(
    'relative text-sm font-medium transition-colors hover:text-ink-primary after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:bg-brand-500 after:transition-transform after:duration-200',
    activeSection.value === id
      ? 'text-brand-500 after:scale-x-100'
      : 'text-ink-secondary after:scale-x-0',
  )

const mobileLinkClasses = (id) =>
  cn(
    'block rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
    activeSection.value === id
      ? 'bg-navy-900 text-brand-500'
      : 'text-ink-secondary hover:bg-navy-900 hover:text-ink-primary',
  )

onMounted(() => {
  const targets = navLinks
    .map((link) => document.getElementById(link.id))
    .filter((element) => element !== null)

  if (!targets.length) return

  useIntersectionObserver(
    targets,
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) activeSection.value = entry.target.id
      })
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
  )
})

const closeMenu = () => {
  isOpen.value = false
}

// Anchor navigasi memakai Lenis agar kurva inersianya konsisten.
const navigate = (target) => {
  closeMenu()
  scrollTo(target)
}

onKeyStroke('Escape', () => {
  if (isOpen.value) closeMenu()
})
</script>

<template>
  <header
    :class="
      cn(
        'fixed top-0 inset-x-0 z-50 h-16 transition-colors duration-200',
        isScrolled
          ? 'bg-navy-950/80 backdrop-blur-md border-b border-navy-800'
          : 'bg-transparent border-b border-transparent',
      )
    "
  >
    <nav
      class="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      :aria-label="t('nav.aria')"
    >
      <a
        href="#beranda"
        class="inline-flex items-center font-mono text-base font-bold tracking-tight text-ink-primary transition-colors hover:text-brand-500"
        @click.prevent="navigate('#beranda')"
      >
        <span aria-hidden="true">&lt;</span>
        <span class="text-brand-500">Dzaky</span>
        <span aria-hidden="true">/&gt;</span>
      </a>

      <div class="flex items-center gap-2 sm:gap-3">
        <div class="hidden md:flex items-center gap-5">
          <ul class="flex items-center gap-5">
            <li v-for="link in navLinks" :key="link.href">
              <a
                :href="link.href"
                :class="desktopLinkClasses(link.id)"
                :aria-current="activeSection === link.id ? 'location' : undefined"
                @click.prevent="navigate(link.href)"
              >
                {{ t(`nav.${link.key}`) }}
              </a>
            </li>
          </ul>

          <button
            type="button"
            class="hidden lg:inline-flex items-center gap-2 rounded-xl border border-navy-800 bg-navy-900/70 px-3 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-navy-700 hover:text-ink-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
            :aria-label="`${t('nav.searchAria')} (${shortcutLabel})`"
            @click="openCommandPalette"
          >
            <Search :size="14" aria-hidden="true" />
            <span>{{ t('nav.search') }}</span>
            <kbd class="rounded border border-navy-700 bg-navy-950 px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
              {{ shortcutLabel }}
            </kbd>
          </button>

          <a
            href="#kontak"
            class="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
            :aria-current="activeSection === 'kontak' ? 'location' : undefined"
            @click.prevent="navigate('#kontak')"
          >
            {{ t('nav.contact') }}
          </a>
        </div>

        <div role="group" :aria-label="t('nav.locale')" class="inline-flex shrink-0 rounded-full border border-navy-800 bg-navy-900 p-0.5">
          <button v-for="lang in ['id', 'en']" :key="lang" type="button" :aria-pressed="locale === lang" :class="cn('rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors', locale === lang ? 'bg-brand-500 text-white' : 'text-ink-secondary hover:text-ink-primary')" @click="setLocale(lang)">{{ lang.toUpperCase() }}</button>
        </div>

        <button
          type="button"
          class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-navy-800 bg-navy-900/80 text-ink-primary transition-colors hover:border-navy-700 lg:hidden"
          :aria-label="t('nav.searchAria')"
          @click="openCommandPalette"
        >
          <Search :size="18" aria-hidden="true" />
        </button>

        <button
          type="button"
          class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-navy-800 bg-navy-900/80 text-ink-primary transition-colors hover:border-navy-700 md:hidden"
          :aria-label="isOpen ? t('nav.menuClose') : t('nav.menuOpen')"
          :aria-expanded="isOpen"
          aria-controls="mobile-menu"
          @click="isOpen = !isOpen"
        >
          <X v-if="isOpen" :size="20" aria-hidden="true" />
          <Menu v-else :size="20" aria-hidden="true" />
        </button>
      </div>
    </nav>

    <div
      v-if="isOpen"
      id="mobile-menu"
      class="md:hidden border-t border-navy-800 bg-navy-950/95 backdrop-blur-md"
    >
      <ul class="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
        <li v-for="link in navLinks" :key="link.href">
          <a
            :href="link.href"
            :class="mobileLinkClasses(link.id)"
            :aria-current="activeSection === link.id ? 'location' : undefined"
            @click.prevent="navigate(link.href)"
          >
            {{ t(`nav.${link.key}`) }}
          </a>
        </li>
        <li class="pt-2">
          <a
            href="#kontak"
            class="inline-flex w-full items-center justify-center rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
            :aria-current="activeSection === 'kontak' ? 'location' : undefined"
            @click.prevent="navigate('#kontak')"
          >
            {{ t('nav.contact') }}
          </a>
        </li>
        <li class="pt-2">
          <div role="group" :aria-label="t('nav.locale')" class="inline-flex rounded-full border border-navy-800 bg-navy-900 p-0.5">
            <button v-for="lang in ['id', 'en']" :key="lang" type="button" :aria-pressed="locale === lang" :class="cn('rounded-full px-3 py-1.5 font-mono text-xs font-semibold transition-colors', locale === lang ? 'bg-brand-500 text-white' : 'text-ink-secondary hover:text-ink-primary')" @click="setLocale(lang)">{{ lang.toUpperCase() }}</button>
          </div>
        </li>
      </ul>
    </div>

    <!-- Reading progress bar: digerakkan murni lewat transform scaleX -->
    <div
      class="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden"
      aria-hidden="true"
    >
      <div
        class="h-full w-full origin-left bg-gradient-to-r from-brand-500 to-accent-cyan"
        :style="{ transform: `scaleX(${scrollProgress})` }"
      ></div>
    </div>
  </header>
</template>
