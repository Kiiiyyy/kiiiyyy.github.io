<script setup>
import { useLocale } from '../composables/useLocale.js'
const { t, pickLocalized } = useLocale()
import { computed, ref } from 'vue'
import { useElementBounding, useWindowSize } from '@vueuse/core'
import { CheckCircle2 } from 'lucide-vue-next'
import SectionHeader from '../components/ui/SectionHeader.vue'
import BaseBadge from '../components/ui/BaseBadge.vue'
import { experiences, skillGroups } from '../data/experience.js'
import { useScrollReveal } from '../composables/useScrollReveal.js'

const typeBadgeVariants = {
  Magang: 'cyan',
  Internship: 'cyan',
  Kepemimpinan: 'brand',
  Leadership: 'brand',
  Komunitas: 'neutral',
  Community: 'neutral',
}

const getTypeVariant = (type) => typeBadgeVariants[type] ?? 'neutral'

// Garis timeline memanjang mengikuti progres scroll daftar pengalaman.
const timelineRef = ref(null)
const { top, height } = useElementBounding(timelineRef)
const { height: viewportHeight } = useWindowSize()

const timelineProgress = computed(() => {
  if (!height.value || !viewportHeight.value) return 0

  const progress = (viewportHeight.value - top.value) / height.value
  return Math.min(Math.max(progress, 0), 1)
})

// Reveal sekali jalan per kartu, dengan stagger ringan antar kartu.
// `setTarget` berupa function-ref agar aman dipakai di dalam `v-for`.
const experienceReveals = experiences.map((_, index) => {
  const target = ref(null)

  return {
    setTarget: (element) => {
      target.value = element
    },
    ...useScrollReveal(target, { delay: Math.min(index * 70, 210) }),
  }
})

const techStackRef = ref(null)
const { revealStyle: techStackRevealStyle } = useScrollReveal(techStackRef, { delay: 120 })
</script>

<template>
  <section id="pengalaman" class="scroll-mt-20 py-20 lg:py-28 border-t border-navy-800/60">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeader
        :eyebrow="t('experience.eyebrow')"
        :title="t('experience.title')"
        :description="t('experience.description')"
      />

      <div class="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div class="relative lg:col-span-7">
          <!-- Timeline: track dasar + garis progresif scaleY dari atas -->
          <div
            class="pointer-events-none absolute bottom-0 left-2 top-0 hidden w-px bg-navy-800 sm:block"
            aria-hidden="true"
          >
            <div
              class="h-full w-full origin-top bg-gradient-to-b from-brand-500 to-accent-cyan"
              :style="{ transform: `scaleY(${timelineProgress})` }"
            ></div>
          </div>

          <ol ref="timelineRef" class="space-y-4 sm:pl-8">
            <li v-for="(item, index) in experiences" :key="item.id">
              <article
                :ref="experienceReveals[index].setTarget"
                :style="experienceReveals[index].revealStyle"
                class="bg-navy-900 border border-navy-800 rounded-2xl p-6 transition-colors duration-200 hover:border-navy-700 hover:bg-navy-850"
              >
                <div class="flex flex-wrap items-start justify-between gap-3">
                  <div class="min-w-0">
                    <h3 class="text-lg sm:text-xl font-semibold text-ink-primary">
                      {{ pickLocalized(item.role) }}
                    </h3>
                    <p class="mt-1 text-sm text-ink-secondary">{{ pickLocalized(item.organization) }}</p>
                  </div>
                  <div class="flex flex-wrap items-center gap-2">
                    <BaseBadge :variant="getTypeVariant(pickLocalized(item.type))">{{ pickLocalized(item.type) }}</BaseBadge>
                    <span class="font-mono text-xs text-ink-muted">{{ pickLocalized(item.period) }}</span>
                  </div>
                </div>

                <p class="mt-4 text-sm leading-relaxed text-ink-secondary">{{ pickLocalized(item.summary) }}</p>

                <ul class="mt-4 space-y-2">
                  <li
                    v-for="achievement in pickLocalized(item.achievements)"
                    :key="achievement"
                    class="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                  >
                    <CheckCircle2
                      :size="16"
                      class="mt-0.5 shrink-0 text-brand-500"
                      aria-hidden="true"
                    />
                    <span>{{ pickLocalized(achievement) }}</span>
                  </li>
                </ul>
              </article>
            </li>
          </ol>
        </div>

        <div class="lg:col-span-5">
          <div
            ref="techStackRef"
            class="bg-navy-900 border border-navy-800 rounded-2xl p-6"
            :style="techStackRevealStyle"
          >
            <h3 class="font-mono text-xs uppercase tracking-widest text-accent-cyan">{{ t('experience.skills') }}</h3>
            <div class="mt-5 space-y-5">
              <div v-for="group in skillGroups" :key="group.category">
                <p class="font-mono text-xs text-ink-muted">{{ pickLocalized(group.category) }}</p>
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
