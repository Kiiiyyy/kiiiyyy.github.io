<script setup>
import { useLocale } from '../composables/useLocale.js'
const { t } = useLocale()
import { computed, ref } from 'vue'
import SectionHeader from '../components/ui/SectionHeader.vue'
import ProjectCard from '../components/ProjectCard.vue'
import ProjectModal from '../components/ProjectModal.vue'
import { projectCategories, projects } from '../data/projects.js'
import { useProjectModal } from '../composables/useProjectModal.js'
import { cn } from '../lib/cn.js'
import { prefersReducedMotion } from '../composables/useMotion.js'

const activeCategory = ref('all')

const filteredProjects = computed(() => {
  if (activeCategory.value === 'all') return projects
  return projects.filter((project) => {
    const category = projectCategories.find((item) => item.id === activeCategory.value)
    return category && project.category.id === category.value
  })
})

// Satu sumber kebenaran untuk kartu proyek, command palette, dan deep-link URL.
const { selectedProject, isModalOpen, openProject, closeProject } = useProjectModal()
const transitionDuration = computed(() => prefersReducedMotion.value ? 'duration-0' : 'duration-300')

const resetFilter = () => {
  activeCategory.value = 'all'
}
</script>

<template>
  <section id="projects" class="scroll-mt-20 py-20 lg:py-28 border-t border-navy-800/60">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeader
        :eyebrow="t('projects.eyebrow')"
        :title="t('projects.title')"
        :description="t('projects.description')"
      />

      <div class="mt-8 flex flex-wrap gap-2" role="group" :aria-label="t('projects.filter')">
        <button
          v-for="category in projectCategories"
          :key="category.id"
          type="button"
          :aria-pressed="activeCategory === category.id"
          :class="
            cn(
              'inline-flex items-center rounded-xl border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
              activeCategory === category.id
                ? 'border-brand-500/60 bg-brand-500/15 text-brand-500'
                : 'border-navy-800 bg-navy-900 text-ink-secondary hover:border-navy-700 hover:text-ink-primary',
            )
          "
          @click="activeCategory = category.id"
        >
          {{ category.id === 'all' ? t('projects.all') : t(`projectCategories.${category.id}`) }}
        </button>
      </div>

      <TransitionGroup
        v-if="filteredProjects.length"
        tag="div"
        class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
        :enter-active-class="`transition ${transitionDuration} ease-[cubic-bezier(0.16,1,0.3,1)]`"
        enter-from-class="opacity-0 scale-[0.96]"
        enter-to-class="opacity-100 translate-y-0"
        :leave-active-class="`pointer-events-none transition ${transitionDuration} ease-[cubic-bezier(0.16,1,0.3,1)]`"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 scale-[0.96]"
        move-class="transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
      >
        <ProjectCard
          v-for="project in filteredProjects"
          :key="project.slug"
          :project="project"
          @select="openProject"
        />
      </TransitionGroup>

      <div
        v-else
        class="mt-8 rounded-2xl border border-navy-800 bg-navy-900 p-10 text-center"
      >
        <p class="font-mono text-xs uppercase tracking-widest text-accent-cyan">{{ t('common.noResults') }}</p>
        <p class="mt-3 text-lg font-semibold text-ink-primary">
          {{ t('projects.empty') }}
        </p>
        <p class="mt-2 text-sm leading-relaxed text-ink-secondary">
          {{ t('projects.emptyHint') }}
        </p>
        <button
          type="button"
          class="mt-5 inline-flex items-center justify-center rounded-xl border border-navy-700 bg-navy-950 px-5 py-2.5 text-sm font-semibold text-ink-primary transition-colors hover:border-brand-500/60 hover:bg-navy-850 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
          @click="resetFilter"
        >
          {{ t('projects.all') }}
        </button>
      </div>
    </div>

    <ProjectModal :project="selectedProject" :open="isModalOpen" @close="closeProject" />
  </section>
</template>
