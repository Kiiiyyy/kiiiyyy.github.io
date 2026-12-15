<script setup>
import { computed, ref } from 'vue'
import SectionHeader from '../components/ui/SectionHeader.vue'
import ProjectCard from '../components/ProjectCard.vue'
import ProjectModal from '../components/ProjectModal.vue'
import { projectCategories, projects } from '../data/projects.js'
import { cn } from '../lib/cn.js'

const activeCategory = ref('Semua')

const filteredProjects = computed(() => {
  if (activeCategory.value === 'Semua') return projects
  return projects.filter((project) => project.category === activeCategory.value)
})

const selectedProject = ref(null)
const isModalOpen = computed(() => selectedProject.value !== null)

const openProject = (project) => {
  selectedProject.value = project
}

const closeProject = () => {
  selectedProject.value = null
}

const resetFilter = () => {
  activeCategory.value = 'Semua'
}
</script>

<template>
  <section id="projects" class="scroll-mt-20 py-20 lg:py-28 border-t border-navy-800/60">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Portfolio"
        title="Featured Projects"
        description="Kumpulan proyek yang saya kerjakan di organisasi, lingkungan magang, dan eksplorasi pribadi."
      />

      <div class="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter kategori proyek">
        <button
          v-for="category in projectCategories"
          :key="category"
          type="button"
          :aria-pressed="activeCategory === category"
          :class="
            cn(
              'inline-flex items-center rounded-xl border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
              activeCategory === category
                ? 'border-brand-500/60 bg-brand-500/15 text-brand-500'
                : 'border-navy-800 bg-navy-900 text-ink-secondary hover:border-navy-700 hover:text-ink-primary',
            )
          "
          @click="activeCategory = category"
        >
          {{ category }}
        </button>
      </div>

      <TransitionGroup
        v-if="filteredProjects.length"
        tag="div"
        class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="opacity-0 translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="pointer-events-none transition duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-1"
        move-class="transition-transform duration-300 ease-out"
      >
        <ProjectCard
          v-for="project in filteredProjects"
          :key="project.id"
          :project="project"
          @select="openProject"
        />
      </TransitionGroup>

      <div
        v-else
        class="mt-8 rounded-2xl border border-navy-800 bg-navy-900 p-10 text-center"
      >
        <p class="font-mono text-xs uppercase tracking-widest text-accent-cyan">Kosong</p>
        <p class="mt-3 text-lg font-semibold text-ink-primary">
          Belum ada proyek di kategori ini
        </p>
        <p class="mt-2 text-sm leading-relaxed text-ink-secondary">
          Coba lihat seluruh proyek yang tersedia dengan mereset filter kategori.
        </p>
        <button
          type="button"
          class="mt-5 inline-flex items-center justify-center rounded-xl border border-navy-700 bg-navy-950 px-5 py-2.5 text-sm font-semibold text-ink-primary transition-colors hover:border-brand-500/60 hover:bg-navy-850 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
          @click="resetFilter"
        >
          Tampilkan Semua
        </button>
      </div>
    </div>

    <ProjectModal :project="selectedProject" :open="isModalOpen" @close="closeProject" />
  </section>
</template>
