<script setup>
import { Code2, Sparkles } from 'lucide-vue-next'
</script>

<template>
  <main class="min-h-screen flex items-center justify-center px-4 py-20">
    <div class="w-full max-w-2xl">
      <p class="font-mono text-xs sm:text-sm uppercase tracking-widest text-accent-cyan">
        Sanity Check
      </p>
      <h1 class="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-ink-primary">
        Muhammad Dzaky Ramadhani — Web Developer
      </h1>
      <p class="mt-3 text-sm sm:text-base leading-relaxed text-ink-secondary">
        Fondasi Vue 3 + Vite + Tailwind CSS v4 berjalan. Halaman ini hanya untuk memverifikasi
        token warna, font, dan ikon sebelum section dibangun.
      </p>

      <article
        class="mt-8 bg-navy-900 border border-navy-800 rounded-2xl p-6 transition-colors duration-200 hover:border-navy-700 hover:bg-navy-850"
      >
        <div class="flex items-start gap-4">
          <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy-950 border border-navy-800 text-brand-500">
            <Code2 :size="20" aria-hidden="true" />
          </span>
          <div class="min-w-0">
            <h2 class="text-lg sm:text-xl font-semibold text-ink-primary">Tailwind v4 aktif</h2>
            <p class="mt-1 text-sm leading-relaxed text-ink-secondary">
              Card ini memakai token <span class="font-mono text-xs text-accent-cyan">bg-navy-900</span>
              dan <span class="font-mono text-xs text-accent-cyan">border-navy-800</span>.
            </p>
            <div class="mt-4 flex flex-wrap gap-2">
              <span class="inline-flex items-center rounded-full border border-navy-800 bg-navy-950/80 px-3 py-1 font-mono text-xs text-accent-cyan">
                vue
              </span>
              <span class="inline-flex items-center rounded-full border border-navy-800 bg-navy-950/80 px-3 py-1 font-mono text-xs text-accent-cyan">
                tailwind v4
              </span>
              <span class="inline-flex items-center rounded-full border border-navy-800 bg-navy-950/80 px-3 py-1 font-mono text-xs text-accent-cyan">
                lucide-vue-next
              </span>
            </div>
          </div>
        </div>
      </article>

      <p class="mt-6 inline-flex items-center gap-2 text-xs text-ink-muted">
        <Sparkles :size="14" aria-hidden="true" />
        Ticket #1 — Foundation &amp; Scaffolding
      </p>
    </div>
  </main>
</template>
