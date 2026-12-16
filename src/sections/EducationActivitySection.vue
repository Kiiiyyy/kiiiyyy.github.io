<script setup>
import { useLocale } from '../composables/useLocale.js'
const { t, pickLocalized } = useLocale()
import { ref } from 'vue'
import { Award, Code2, ExternalLink, Network, Terminal } from 'lucide-vue-next'
import SectionHeader from '../components/ui/SectionHeader.vue'
import { activities, educations } from '../data/education.js'
import { cn } from '../lib/cn.js'
import { useScrollReveal } from '../composables/useScrollReveal.js'

const createReveals = (list) =>
  list.map((_, index) => {
    const target = ref(null)

    return {
      setTarget: (element) => {
        target.value = element
      },
      ...useScrollReveal(target, { delay: Math.min(index * 70, 210) }),
    }
  })

const educationReveals = createReveals(educations)
const activityReveals = createReveals(activities)

const logoIcons = {
  code: Code2,
  terminal: Terminal,
  network: Network,
  award: Award,
}

const getLogoIcon = (icon) => logoIcons[icon] ?? Award

const hasLink = (url) => Boolean(url) && url !== '#'

const tabs = [
  { id: 'pendidikan', key: 'education', count: educations.length },
  { id: 'aktivitas', key: 'activityTab', count: activities.length },
]

const activeTab = ref('pendidikan')

const tabButtonClasses = (isActive) =>
  cn(
    'inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
    isActive
      ? 'border-brand-500/60 bg-brand-500/15 text-brand-500'
      : 'border-navy-800 bg-navy-900 text-ink-secondary hover:border-navy-700 hover:text-ink-primary',
  )

const countClasses = (isActive) =>
  cn(
    'inline-flex min-w-6 items-center justify-center rounded-full px-1.5 py-0.5 font-mono text-[11px]',
    isActive ? 'bg-brand-500/20 text-brand-500' : 'bg-navy-850 text-ink-muted',
  )

const selectTab = (id) => {
  activeTab.value = id
}
</script>

<template>
  <section id="pendidikan" class="scroll-mt-20 py-20 lg:py-28 border-t border-navy-800/60">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeader
        :eyebrow="t('education.eyebrow')"
        :title="t('education.title')"
        :description="t('education.description')"
      />

      <div
        role="tablist"
          :aria-label="t('education.title')"
        class="mt-8 flex flex-wrap gap-2"
      >
        <button
          v-for="tab in tabs"
          :id="`tab-${tab.id}`"
          :key="tab.id"
          type="button"
          role="tab"
          :aria-selected="activeTab === tab.id"
          :aria-controls="`panel-${tab.id}`"
          :tabindex="activeTab === tab.id ? 0 : -1"
          :class="tabButtonClasses(activeTab === tab.id)"
          @click="selectTab(tab.id)"
        >
          {{ t(`education.${tab.key}`) }}
          <span :class="countClasses(activeTab === tab.id)">{{ tab.count }}</span>
        </button>
      </div>

      <div
        v-show="activeTab === 'pendidikan'"
        id="panel-pendidikan"
        role="tabpanel"
        aria-labelledby="tab-pendidikan"
        tabindex="0"
        class="mt-6 grid grid-cols-1 gap-6 focus-visible:outline-none md:grid-cols-2"
      >
        <article
          v-for="(item, index) in educations"
          :key="item.id"
          :ref="educationReveals[index].setTarget"
          :style="educationReveals[index].revealStyle"
          class="bg-navy-900 border border-navy-800 rounded-2xl p-6 transition-colors duration-200 hover:border-navy-700 hover:bg-navy-850"
        >
          <div class="flex items-start gap-4">
            <div
              class="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-navy-800 bg-navy-950/80 p-2 sm:h-16 sm:w-16"
            >
              <img
                :src="item.logo"
                :alt="pickLocalized(item.school)"
                width="64"
                height="64"
                class="h-full w-full rounded-lg object-contain"
                 loading="lazy"
                 decoding="async"
              />
            </div>
            <div class="min-w-0">
              <h3 class="text-lg font-semibold text-ink-primary">{{ pickLocalized(item.school) }}</h3>
              <p class="mt-1 font-mono text-xs text-accent-cyan">{{ pickLocalized(item.period) }}</p>
              <p v-if="item.major" class="mt-1 text-sm text-ink-secondary">{{ pickLocalized(item.major) }}</p>
              <p v-if="item.location" class="mt-1 text-xs text-ink-muted">{{ pickLocalized(item.location) }}</p>
            </div>
          </div>

          <p class="mt-4 text-sm leading-relaxed text-ink-secondary">{{ pickLocalized(item.description) }}</p>

          <ul
            v-if="pickLocalized(item.highlights)?.length"
            class="mt-4 space-y-2 border-t border-navy-800/80 pt-4"
          >
            <li
              v-for="highlight in pickLocalized(item.highlights)"
              :key="highlight"
              class="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
            >
              <span
                class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan"
                aria-hidden="true"
              ></span>
              <span>{{ pickLocalized(highlight) }}</span>
            </li>
          </ul>

          <a
            v-if="hasLink(item.url)"
            :href="item.url"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-500 transition-colors hover:text-brand-600"
            :aria-label="t('footer.detail', { name: pickLocalized(item.school) })"
          >
            {{ t('education.detailsAction') }}
            <ExternalLink :size="14" aria-hidden="true" />
          </a>
        </article>
      </div>

      <div
        v-show="activeTab === 'aktivitas'"
        id="panel-aktivitas"
        role="tabpanel"
        aria-labelledby="tab-aktivitas"
        tabindex="0"
        class="mt-6 grid grid-cols-1 gap-6 focus-visible:outline-none md:grid-cols-2"
      >
        <article
          v-for="(item, index) in activities"
          :key="item.id"
          :ref="activityReveals[index].setTarget"
          :style="activityReveals[index].revealStyle"
          class="bg-navy-900 border border-navy-800 rounded-2xl p-6 transition-colors duration-200 hover:border-navy-700 hover:bg-navy-850"
        >
          <div class="flex items-start gap-4">
            <div
              class="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-navy-800 bg-navy-950/80 p-2 sm:h-16 sm:w-16"
            >
              <img
                v-if="item.logo"
                :src="item.logo"
                :alt="pickLocalized(item.name)"
                width="64"
                height="64"
                class="h-full w-full rounded-lg object-contain"
                 loading="lazy"
                 decoding="async"
              />
              <component
                :is="getLogoIcon(item.icon)"
                v-else
                :size="28"
                class="text-accent-cyan"
                aria-hidden="true"
              />
            </div>
            <div class="min-w-0">
              <h3 class="text-lg font-semibold text-ink-primary">{{ pickLocalized(item.name) }}</h3>
              <p class="mt-1 font-mono text-xs text-accent-cyan">{{ pickLocalized(item.period) }}</p>
              <p class="mt-1 text-sm text-ink-secondary">{{ pickLocalized(item.role) }}</p>
            </div>
          </div>

          <p class="mt-4 text-sm leading-relaxed text-ink-secondary">{{ pickLocalized(item.description) }}</p>

          <a
            v-if="hasLink(item.url)"
            :href="item.url"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-500 transition-colors hover:text-brand-600"
            :aria-label="t('footer.visit', { name: pickLocalized(item.name) })"
          >
            {{ t('education.visitAction') }}
            <ExternalLink :size="14" aria-hidden="true" />
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
