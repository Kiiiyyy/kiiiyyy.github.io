<script setup>
import { CheckCircle2 } from 'lucide-vue-next'
import SectionHeader from '../components/ui/SectionHeader.vue'
import BaseBadge from '../components/ui/BaseBadge.vue'
import { experiences, skillGroups } from '../data/experience.js'

const typeBadgeVariants = {
  Internship: 'cyan',
  Leadership: 'brand',
  Community: 'neutral',
}

const getTypeVariant = (type) => typeBadgeVariants[type] ?? 'neutral'
</script>

<template>
  <section id="pengalaman" class="scroll-mt-20 py-20 lg:py-28 border-t border-navy-800/60">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Pengalaman & Keahlian"
        title="Belajar dari proyek nyata dan peran yang dijalankan"
        description="Rekam jejak magang, kepemimpinan divisi, serta stack yang saya pakai sehari-hari untuk membangun aplikasi web."
      />

      <div class="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div class="lg:col-span-7">
          <ol class="space-y-4">
            <li v-for="item in experiences" :key="item.id">
              <article
                class="bg-navy-900 border border-navy-800 rounded-2xl p-6 transition-colors duration-200 hover:border-navy-700 hover:bg-navy-850"
              >
                <div class="flex flex-wrap items-start justify-between gap-3">
                  <div class="min-w-0">
                    <h3 class="text-lg sm:text-xl font-semibold text-ink-primary">
                      {{ item.role }}
                    </h3>
                    <p class="mt-1 text-sm text-ink-secondary">{{ item.organization }}</p>
                  </div>
                  <div class="flex flex-wrap items-center gap-2">
                    <BaseBadge :variant="getTypeVariant(item.type)">{{ item.type }}</BaseBadge>
                    <span class="font-mono text-xs text-ink-muted">{{ item.period }}</span>
                  </div>
                </div>

                <p class="mt-4 text-sm leading-relaxed text-ink-secondary">{{ item.summary }}</p>

                <ul class="mt-4 space-y-2">
                  <li
                    v-for="achievement in item.achievements"
                    :key="achievement"
                    class="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                  >
                    <CheckCircle2
                      :size="16"
                      class="mt-0.5 shrink-0 text-brand-500"
                      aria-hidden="true"
                    />
                    <span>{{ achievement }}</span>
                  </li>
                </ul>
              </article>
            </li>
          </ol>
        </div>

        <div class="lg:col-span-5">
          <div class="bg-navy-900 border border-navy-800 rounded-2xl p-6">
            <h3 class="font-mono text-xs uppercase tracking-widest text-accent-cyan">Tech Stack</h3>
            <div class="mt-5 space-y-5">
              <div v-for="group in skillGroups" :key="group.category">
                <p class="font-mono text-xs text-ink-muted">{{ group.category }}</p>
                <div class="mt-2 flex flex-wrap gap-2">
                  <BaseBadge v-for="skill in group.items" :key="skill" variant="neutral">
                    {{ skill }}
                  </BaseBadge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
