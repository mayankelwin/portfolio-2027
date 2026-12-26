<script setup>
import { ref } from "vue";
import { useAuth } from "../../composables/useAuth";
import PhrasesTab from "./PhrasesTab.vue";
import ProjectsTab from "./ProjectsTab.vue";
import ExperienceTab from "./ExperienceTab.vue";
import TestimonialsTab from "./TestimonialsTab.vue";
import ContactTab from "./ContactTab.vue";

const { user, logout } = useAuth();

const TABS = [
  { key: "phrases", label: "Frases", component: PhrasesTab },
  { key: "projects", label: "Projetos", component: ProjectsTab },
  { key: "experience", label: "Experiência", component: ExperienceTab },
  { key: "testimonials", label: "Depoimentos", component: TestimonialsTab },
  { key: "contact", label: "Contatos", component: ContactTab },
];

const active = ref(TABS[0].key);
</script>

<template>
  <div class="admin-shell">
    <div class="admin-header">
      <span class="admin-title">Painel administrativo</span>
      <div class="admin-header-actions">
        <a href="/" class="admin-btn admin-btn--ghost admin-btn--sm">Ver site</a>
        <span>{{ user?.email }}</span>
        <button type="button" class="admin-btn admin-btn--dark admin-btn--sm" @click="logout">
          Sair
        </button>
      </div>
    </div>

    <div class="admin-tabs">
      <button
        v-for="tab in TABS"
        :key="tab.key"
        type="button"
        class="admin-tab"
        :class="{ 'is-active': active === tab.key }"
        @click="active = tab.key"
      >
        {{ tab.label }}
      </button>
    </div>

    <component :is="TABS.find((t) => t.key === active).component" />
  </div>
</template>
