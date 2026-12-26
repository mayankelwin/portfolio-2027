<script setup>
import { onMounted, onUnmounted } from "vue";
import AppNavbar from "../components/AppNavbar.vue";
import HeroSection from "../components/HeroSection.vue";
import ProjectScenes from "../components/ProjectScenes.vue";
import ProjectIndex from "../components/ProjectIndex.vue";
import ExperienceSection from "../components/ExperienceSection.vue";
import TestimonialsSection from "../components/TestimonialsSection.vue";
import ContactSection from "../components/ContactSection.vue";
import ProjectModal from "../components/ProjectModal.vue";

// A luz da sala: a página fica clara enquanto um trecho .lit cruza o meio da tela.
let observer;
document.documentElement.dataset.tone = "light"; // a abertura já começa acesa
onMounted(() => {
  const lit = new Set();
  observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) e.isIntersecting ? lit.add(e.target) : lit.delete(e.target);
      document.documentElement.dataset.tone = lit.size ? "light" : "dark";
    },
    { rootMargin: "-50% 0px -50% 0px" }
  );
  document.querySelectorAll(".lit").forEach((el) => observer.observe(el));
});
onUnmounted(() => {
  observer?.disconnect();
  delete document.documentElement.dataset.tone;
});
</script>

<template>
  <AppNavbar />
  <main>
    <HeroSection />
    <ProjectScenes />
    <div class="lit">
      <ProjectIndex />
      <ExperienceSection />
      <TestimonialsSection />
    </div>
    <ContactSection />
  </main>
  <ProjectModal />
</template>
