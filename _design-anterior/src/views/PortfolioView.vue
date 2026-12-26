<script setup>
import AppNavbar from "../components/AppNavbar.vue";
import HeroSection from "../components/HeroSection.vue";
import ProjectsSection from "../components/ProjectsSection.vue";
import ExperienceSection from "../components/ExperienceSection.vue";
import TestimonialsSection from "../components/TestimonialsSection.vue";
import ContactSection from "../components/ContactSection.vue";
import AppFooter from "../components/AppFooter.vue";
import ProjectModal from "../components/ProjectModal.vue";
</script>

<template>
  <AppNavbar />
  <main class="page">
    <HeroSection />
    <ProjectsSection />
    <ExperienceSection />
    <TestimonialsSection />
    <ContactSection />
  </main>
  <AppFooter />
  <ProjectModal />
</template>
