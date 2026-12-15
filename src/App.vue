<script setup>
import { onMounted, onUnmounted } from 'vue'
import Navbar from './components/Navbar.vue'
import HeroSection from './sections/HeroSection.vue'
import AboutSection from './sections/AboutSection.vue'
import ExperienceSection from './sections/ExperienceSection.vue'
import ProjectsSection from './sections/ProjectsSection.vue'
import EducationActivitySection from './sections/EducationActivitySection.vue'
import ContactFooter from './sections/ContactFooter.vue'
import { destroySmoothScroll, initSmoothScroll } from './composables/useSmoothScroll.js'

onMounted(() => {
  initSmoothScroll()
})

onUnmounted(() => {
  destroySmoothScroll()
})
</script>

<template>
  <Navbar />
  <main>
    <HeroSection />
    <AboutSection />
    <ExperienceSection />
    <ProjectsSection />
    <EducationActivitySection />
  </main>
  <ContactFooter />
</template>
