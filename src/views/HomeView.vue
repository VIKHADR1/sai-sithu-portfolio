<script setup lang="ts">
import { ref } from 'vue'
import { usePanorama } from '@/panorama'
import AppNavbar from '@/components/AppNavbar.vue'
import SpaceRoom from '@/components/SpaceRoom.vue'
import HeroSection from '@/components/HeroSection.vue'
import ProjectsSection from '@/components/ProjectsSection.vue'
import ExperienceSection from '@/components/ExperienceSection.vue'
import SkillsSection from '@/components/SkillsSection.vue'
import AboutSection from '@/components/AboutSection.vue'
import EducationSection from '@/components/EducationSection.vue'
import ContactSection from '@/components/ContactSection.vue'

const strip = ref<HTMLElement>()
const { chapter, step, first, last } = usePanorama(strip)
</script>

<template>
  <a class="skip" href="#projects">Skip to projects</a>
  <AppNavbar :active="chapter" :first="first" :last="last" @step="step" />
  <div class="space" aria-hidden="true"><SpaceRoom /></div>
  <main ref="strip" class="panorama" aria-label="Portfolio" tabindex="-1">
    <HeroSection />
    <ProjectsSection />
    <ExperienceSection />
    <SkillsSection />
    <AboutSection />
    <EducationSection />
    <ContactSection />
  </main>
</template>
