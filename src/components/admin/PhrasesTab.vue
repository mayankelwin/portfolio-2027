<script setup>
import { reactive, ref, watch } from "vue";
import { translations, skills as defaultSkills } from "../../data/translations";
import { phrasesStore, savePhrases } from "../../stores/phrasesStore";

const FIELD_GROUPS = [
  {
    title: "Navegação",
    fields: [
      { key: "navProjects", label: "Link Projetos" },
      { key: "navExp", label: "Link Experiência" },
      { key: "cta", label: "Botão CTA (menu e hero)" },
    ],
  },
  {
    title: "Hero",
    fields: [
      { key: "role", label: "Cargo (linha abaixo do nome)" },
      { key: "years", label: "Tempo de experiência (linha abaixo do nome)" },
      { key: "available", label: "Selo de disponibilidade" },
      { key: "h1a", label: "Título — parte 1" },
      { key: "h1b", label: "Título — parte 2 (destaque)" },
      { key: "intro", label: "Parágrafo de introdução", multiline: true },
      { key: "seeProjects", label: "Botão \"ver projetos\"" },
    ],
  },
  {
    title: "Projetos",
    fields: [
      { key: "allProjects", label: "Título da lista de projetos" },
      { key: "all", label: "Filtro \"Todos\"" },
      { key: "details", label: "Texto \"Detalhes\"" },
      { key: "highlights", label: "Rótulo \"Destaques\"" },
      { key: "stack", label: "Rótulo \"Tecnologias\"" },
      { key: "prev", label: "Botão anterior" },
      { key: "next", label: "Botão próximo" },
      { key: "mRole", label: "Rótulo \"Papel\"" },
      { key: "mClient", label: "Rótulo de empresa parceira" },
      { key: "mYear", label: "Rótulo \"Ano\"" },
      { key: "close", label: "Fechar modal (acessibilidade)" },
    ],
  },
  {
    title: "Experiência & Depoimentos",
    fields: [
      { key: "expTitle", label: "Título da seção Experiência" },
      { key: "testiTitle", label: "Título da seção Depoimentos" },
    ],
  },
  {
    title: "Contato",
    fields: [
      { key: "contactTitle", label: "Título do bloco de contato", multiline: true },
      { key: "contactSub", label: "Subtítulo do bloco de contato", multiline: true },
    ],
  },
  {
    title: "Rodapé",
    fields: [{ key: "top", label: "Link \"Voltar ao topo\"" }],
  },
];

const model = reactive({ PT: {}, EN: {} });
const skillsModel = reactive({ PT: "", EN: "" });
const seeded = ref(false);
const saving = ref(false);
const savedAt = ref(null);
const error = ref("");

function seed() {
  for (const L of ["PT", "EN"]) {
    model[L] = { ...translations[L], ...(phrasesStore.data.value?.[L] ?? {}) };
    const remoteSkills = phrasesStore.data.value?.skills?.[L];
    skillsModel[L] = (remoteSkills?.length ? remoteSkills : defaultSkills[L]).join(", ");
  }
  seeded.value = true;
}

watch(
  () => phrasesStore.loading.value,
  (loading) => {
    if (!loading && !seeded.value) seed();
  },
  { immediate: true }
);

async function onSave() {
  saving.value = true;
  error.value = "";
  savedAt.value = null;
  try {
    await savePhrases({
      PT: { ...model.PT },
      EN: { ...model.EN },
      skills: {
        PT: skillsModel.PT.split(",").map((s) => s.trim()).filter(Boolean),
        EN: skillsModel.EN.split(",").map((s) => s.trim()).filter(Boolean),
      },
    });
    savedAt.value = new Date();
  } catch {
    error.value = "Não foi possível salvar. Tente novamente.";
  } finally {
    saving.value = false;
  }
}
</script>

<template>
  <div v-if="!seeded" class="admin-empty">Carregando frases…</div>

  <template v-else>
    <div class="admin-card">
      <h2 class="admin-section-title">Tecnologias (seção Experiência)</h2>
      <div class="admin-lang-pair">
        <label class="admin-field">
          <span class="admin-label">PT (separado por vírgula)</span>
          <input v-model="skillsModel.PT" class="admin-input" />
        </label>
        <label class="admin-field">
          <span class="admin-label">EN (separado por vírgula)</span>
          <input v-model="skillsModel.EN" class="admin-input" />
        </label>
      </div>
    </div>

    <div v-for="group in FIELD_GROUPS" :key="group.title" class="admin-card">
      <h2 class="admin-section-title">{{ group.title }}</h2>

      <div v-for="field in group.fields" :key="field.key" class="admin-lang-pair">
        <span class="admin-lang-pair-title">{{ field.label }}</span>

        <label class="admin-field">
          <span class="admin-label">PT</span>
          <textarea
            v-if="field.multiline"
            v-model="model.PT[field.key]"
            class="admin-textarea"
            rows="2"
          ></textarea>
          <input v-else v-model="model.PT[field.key]" class="admin-input" />
        </label>

        <label class="admin-field">
          <span class="admin-label">EN</span>
          <textarea
            v-if="field.multiline"
            v-model="model.EN[field.key]"
            class="admin-textarea"
            rows="2"
          ></textarea>
          <input v-else v-model="model.EN[field.key]" class="admin-input" />
        </label>
      </div>
    </div>

    <div class="admin-save-bar">
      <p v-if="error" class="admin-error">{{ error }}</p>
      <p v-else-if="savedAt" class="admin-success">Salvo com sucesso.</p>
      <button type="button" class="admin-btn" :disabled="saving" @click="onSave">
        {{ saving ? "Salvando…" : "Salvar frases" }}
      </button>
    </div>
  </template>
</template>

