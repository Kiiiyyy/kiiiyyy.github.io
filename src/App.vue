<script setup>
import { onMounted, onUnmounted } from 'vue'
import Navbar from './components/Navbar.vue'
import HeroSection from './sections/HeroSection.vue'
import AboutSection from './sections/AboutSection.vue'
import ExperienceSection from './sections/ExperienceSection.vue'
import ProjectsSection from './sections/ProjectsSection.vue'
import EducationActivitySection from './sections/EducationActivitySection.vue'
import ContactFooter from './sections/ContactFooter.vue'
import CommandPalette from './components/CommandPalette.vue'
import DevPerfHud from './components/DevPerfHud.vue'
import IntroCurtain from './components/IntroCurtain.vue'
import CustomCursor from './components/CustomCursor.vue'
import { destroySmoothScroll, initSmoothScroll } from './composables/useSmoothScroll.js'
import { registerCommandPaletteShortcut } from './composables/useCommandPalette.js'
import { initProjectModalSync } from './composables/useProjectModal.js'

onMounted(() => {
  initSmoothScroll()
  registerCommandPaletteShortcut()
  initProjectModalSync()
})

onUnmounted(() => {
  destroySmoothScroll()
})
</script>

<template>
  <IntroCurtain />
  <CustomCursor />
  <Navbar />
  <main>
    <HeroSection />
    <AboutSection />
    <ExperienceSection />
    <ProjectsSection />
    <EducationActivitySection />
  </main>
  <ContactFooter />

  <CommandPalette />
  <DevPerfHud />
</template>
