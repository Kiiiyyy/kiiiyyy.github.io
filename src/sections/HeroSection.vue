<script setup>
import { useLocale } from '../composables/useLocale.js'
const { t, pickLocalized } = useLocale()
import { ref } from 'vue'
import { ArrowUpRight, Mail } from 'lucide-vue-next'
import BaseBadge from '../components/ui/BaseBadge.vue'
import BaseButton from '../components/ui/BaseButton.vue'
import { profile } from '../data/profile.js'
import { useScrollParallax } from '../composables/useScrollParallax.js'
import { scrollTo } from '../composables/useSmoothScroll.js'
import SplitReveal from '../components/SplitReveal.vue'
import MagneticButton from '../components/MagneticButton.vue'
import AuroraCanvas from '../components/AuroraCanvas.vue'

const ambientRef = ref(null)
const photoRef = ref(null)

// Lapisan ambient paling belakang bergerak paling pelan.
const { parallaxStyle: ambientStyle } = useScrollParallax(ambientRef, {
  speed: 0.08,
  maxOffset: 36,
})

// Bingkai foto + badge lokasi memakai kecepatan berbeda agar terasa berlapis.
const { parallaxStyle: photoStyle } = useScrollParallax(photoRef, {
  speed: 0.05,
  maxOffset: 24,
})
const { parallaxStyle: badgeStyle } = useScrollParallax(photoRef, {
  speed: 0.025,
  maxOffset: 12,
})

const goTo = (target, event) => {
  event?.preventDefault()
  scrollTo(target)
}

// Staggered entrance 60ms antar elemen (dinonaktifkan via CSS saat reduced motion).
const entranceStyle = (index) => ({ '--enter-delay': `${index * 60}ms` })
</script>

<template>
  <section
    id="beranda"
    class="relative isolate scroll-mt-20 overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28"
  >
    <!-- Ambient depth layer: grid halus + glow radial tipis, murni dekoratif -->
    <div ref="ambientRef" class="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
      <AuroraCanvas :target="ambientRef" />
      <div class="hero-grid absolute -inset-16" :style="ambientStyle"></div>
      <div class="hero-glow absolute -top-40 right-0 h-[26rem] w-[26rem]"></div>
      <div class="hero-glow absolute -bottom-48 -left-24 h-[22rem] w-[22rem]"></div>
    </div>

    <div class="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div class="lg:col-span-7">
          <p
            class="hero-entrance inline-flex items-center gap-2 rounded-full border border-navy-800 bg-navy-900 px-3 py-1 text-xs text-ink-secondary"
            :style="entranceStyle(0)"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-accent-cyan" aria-hidden="true"></span>
            {{ pickLocalized(profile.availabilityText) }}
          </p>

          <h1
            class="hero-entrance mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink-primary"
            :style="entranceStyle(1)"
          >
            <SplitReveal immediate>{{ profile.fullName }}</SplitReveal>
          </h1>

          <p
            class="hero-entrance mt-3 text-lg sm:text-xl font-medium text-brand-500"
            :style="entranceStyle(2)"
          >
            {{ pickLocalized(profile.roleHeadline) }}
          </p>

          <div class="hero-entrance mt-5 flex flex-wrap gap-2" :style="entranceStyle(3)">
            <BaseBadge v-for="badge in pickLocalized(profile.roleBadges)" :key="badge">
              {{ badge }}
            </BaseBadge>
          </div>

          <p
            class="hero-entrance mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-ink-secondary"
            :style="entranceStyle(4)"
          >
            {{ pickLocalized(profile.tagline) }}
          </p>

          <div class="hero-entrance mt-8 flex flex-wrap gap-3" :style="entranceStyle(5)">
            <MagneticButton><BaseButton href="#projects" size="lg" @click="goTo('#projects', $event)">
              {{ t('hero.projects') }}
              <ArrowUpRight :size="18" aria-hidden="true" />
            </BaseButton></MagneticButton>
            <BaseButton
              href="#kontak"
              variant="secondary"
              size="lg"
              @click="goTo('#kontak', $event)"
            >
              <Mail :size="18" aria-hidden="true" />
              {{ t('hero.contact') }}
            </BaseButton>
          </div>
        </div>

        <div ref="photoRef" class="lg:col-span-5">
          <div class="hero-entrance" :style="entranceStyle(6)">
            <div
              class="relative mx-auto w-full max-w-sm rounded-2xl border border-navy-800 bg-navy-900 p-2.5"
              :style="photoStyle"
            >
              <img
                :src="profile.avatar"
                :alt="t('hero.photo', { name: profile.fullName })"
                width="480"
                height="600"
                class="h-auto w-full rounded-xl object-cover"
                 fetchpriority="high"
                 decoding="async"
              />
              <p
                class="absolute bottom-5 left-5 inline-flex items-center gap-1.5 rounded-full border border-navy-800 bg-navy-950/80 px-3 py-1 font-mono text-xs text-accent-cyan backdrop-blur-sm"
                :style="badgeStyle"
              >
                <span class="h-1.5 w-1.5 rounded-full bg-accent-cyan" aria-hidden="true"></span>
                {{ pickLocalized(profile.location) }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
