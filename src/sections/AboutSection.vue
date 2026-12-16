<script setup>
import { useLocale } from '../composables/useLocale.js'
const { t, pickLocalized } = useLocale()
import { ref } from 'vue'
import {
  Github,
  GraduationCap,
  Heart,
  Instagram,
  Linkedin,
  MapPin,
  MessageCircle,
} from 'lucide-vue-next'
import SectionHeader from '../components/ui/SectionHeader.vue'
import { profile } from '../data/profile.js'
import { useScrollParallax } from '../composables/useScrollParallax.js'
import { useScrollReveal } from '../composables/useScrollReveal.js'

const socialIcons = {
  'message-circle': MessageCircle,
  instagram: Instagram,
  github: Github,
  linkedin: Linkedin,
}

const getSocialIcon = (icon) => socialIcons[icon] ?? MessageCircle

const infoItems = [
  { icon: GraduationCap, key: 'campus', value: profile.campus },
  { icon: MapPin, key: 'location', value: profile.location },
  { icon: Heart, key: 'hobbies', value: profile.hobbies },
]

// Bingkai foto jadi acuan ukur, gambar di dalamnya yang bergeser (inner-frame parallax).
// maxOffset dijaga di dalam bleed `scale-110` supaya tepi foto tidak pernah terbuka.
const photoFrameRef = ref(null)
const { parallaxStyle: photoStyle } = useScrollParallax(photoFrameRef, {
  speed: 0.06,
  maxOffset: 20,
})

const contentRef = ref(null)
const highlightsRef = ref(null)

const { revealStyle: contentRevealStyle } = useScrollReveal(contentRef)
const { revealStyle: highlightsRevealStyle } = useScrollReveal(highlightsRef, { delay: 80 })
</script>

<template>
  <section id="tentang" class="scroll-mt-20 py-20 lg:py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeader
        :eyebrow="t('about.eyebrow')"
        :title="t('about.title')"
        :description="t('about.description')"
      />

      <div class="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
        <div class="lg:col-span-5">
          <div class="overflow-hidden rounded-2xl border border-navy-800 bg-navy-900 p-2">
            <div ref="photoFrameRef" class="aspect-4/5 overflow-hidden rounded-xl bg-navy-950">
              <img
                :src="profile.aboutPhoto"
                :alt="t('hero.photo', { name: profile.fullName })"
                width="480"
                height="560"
                class="h-full w-full scale-110 object-cover"
                :style="photoStyle"
                 loading="lazy"
                 decoding="async"
              />
            </div>
          </div>
        </div>

        <div ref="contentRef" class="lg:col-span-7" :style="contentRevealStyle">
          <div class="space-y-4">
            <p
              v-for="(paragraph, index) in pickLocalized(profile.summary)"
              :key="index"
              class="text-sm sm:text-base leading-relaxed text-ink-secondary"
            >
              {{ pickLocalized(paragraph) }}
            </p>
          </div>

          <ul
            ref="highlightsRef"
            class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3"
            :style="highlightsRevealStyle"
          >
            <li
              v-for="item in pickLocalized(profile.highlights)"
              :key="item.label"
              class="bg-navy-900 border border-navy-800 rounded-xl p-4"
            >
              <p class="font-mono text-xs uppercase tracking-wider text-accent-cyan">
                {{ pickLocalized(item.label) }}
              </p>
              <p class="mt-2 text-sm font-semibold text-ink-primary">{{ pickLocalized(item.value) }}</p>
            </li>
          </ul>

          <ul class="mt-6 space-y-2">
            <li
              v-for="item in infoItems"
              :key="item.key"
              class="flex items-center gap-3 text-sm text-ink-secondary"
            >
              <component :is="item.icon" :size="16" class="shrink-0 text-ink-muted" aria-hidden="true" />
              <span class="text-ink-muted">{{ t(`about.${item.key}`) }}:</span>
              <span class="text-ink-primary">{{ pickLocalized(item.value) }}</span>
            </li>
          </ul>

          <div class="mt-7 flex flex-wrap items-center gap-2">
            <a
              v-for="social in profile.socials"
              :key="social.name"
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded-xl border border-navy-700 bg-navy-900 px-4 py-2 text-sm font-semibold text-ink-primary transition-colors hover:border-brand-500/60 hover:bg-navy-850"
              :aria-label="t('footer.social', { label: social.label, name: profile.fullName })"
            >
              <component :is="getSocialIcon(social.icon)" :size="16" aria-hidden="true" />
              {{ social.label }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
