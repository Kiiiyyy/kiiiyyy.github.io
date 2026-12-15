<script setup>
import { onKeyStroke, useWindowScroll } from '@vueuse/core'
import { computed, ref } from 'vue'
import { Menu, X } from 'lucide-vue-next'
import { cn } from '../lib/cn.js'

const { y } = useWindowScroll()
const isScrolled = computed(() => y.value > 20)

const isOpen = ref(false)

const navLinks = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Pengalaman', href: '#pengalaman' },
  { label: 'Projects', href: '#projects' },
  { label: 'Pendidikan', href: '#pendidikan' },
]

const closeMenu = () => {
  isOpen.value = false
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
      aria-label="Navigasi utama"
    >
      <a
        href="#beranda"
        class="inline-flex items-center font-mono text-base font-bold tracking-tight text-ink-primary transition-colors hover:text-brand-500"
        @click="closeMenu"
      >
        <span aria-hidden="true">&lt;</span>
        <span class="text-brand-500">Dzaky</span>
        <span aria-hidden="true">/&gt;</span>
      </a>

      <div class="hidden md:flex items-center gap-6">
        <ul class="flex items-center gap-6">
          <li v-for="link in navLinks" :key="link.href">
            <a
              :href="link.href"
              class="text-sm font-medium text-ink-secondary transition-colors hover:text-ink-primary"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>
        <a
          href="#kontak"
          class="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
        >
          Kontak
        </a>
      </div>

      <button
        type="button"
        class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-navy-800 bg-navy-900/80 text-ink-primary transition-colors hover:border-navy-700 md:hidden"
        :aria-label="isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'"
        :aria-expanded="isOpen"
        aria-controls="mobile-menu"
        @click="isOpen = !isOpen"
      >
        <X v-if="isOpen" :size="20" aria-hidden="true" />
        <Menu v-else :size="20" aria-hidden="true" />
      </button>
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
            class="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:bg-navy-900 hover:text-ink-primary"
            @click="closeMenu"
          >
            {{ link.label }}
          </a>
        </li>
        <li class="pt-2">
          <a
            href="#kontak"
            class="inline-flex w-full items-center justify-center rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
            @click="closeMenu"
          >
            Kontak
          </a>
        </li>
      </ul>
    </div>
  </header>
</template>
