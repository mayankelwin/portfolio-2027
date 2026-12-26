<script setup>
import { reactive, ref } from "vue";
import {
  testimonialsStore,
  addTestimonial,
  updateTestimonial,
  removeTestimonial,
} from "../../stores/testimonialsStore";

const TINT_OPTIONS = [
  { value: "accent", label: "Laranja" },
  { value: "gray", label: "Cinza" },
];

function emptyForm() {
  return {
    order: (testimonialsStore.items.value.length + 1) * 10,
    tint: "accent",
    textPT: "",
    textEN: "",
    namePT: "",
    nameEN: "",
    rolePT: "",
    roleEN: "",
  };
}

const form = reactive(emptyForm());
const editingId = ref(null);
const saving = ref(false);
const error = ref("");

function resetForm() {
  Object.assign(form, emptyForm());
  editingId.value = null;
  error.value = "";
}

function startEdit(q) {
  editingId.value = q.id;
  Object.assign(form, {
    order: q.order ?? 0,
    tint: q.tint || "accent",
    textPT: q.text?.PT || "",
    textEN: q.text?.EN || "",
    namePT: q.name?.PT || "",
    nameEN: q.name?.EN || "",
    rolePT: q.role?.PT || "",
    roleEN: q.role?.EN || "",
  });
  error.value = "";
}

async function onSubmit() {
  saving.value = true;
  error.value = "";
  try {
    const payload = {
      order: Number(form.order) || 0,
      tint: form.tint,
      text: { PT: form.textPT, EN: form.textEN },
      name: { PT: form.namePT, EN: form.nameEN },
      role: { PT: form.rolePT, EN: form.roleEN },
    };
    if (editingId.value) {
      await updateTestimonial(editingId.value, payload);
    } else {
      await addTestimonial(payload);
    }
    resetForm();
  } catch {
    error.value = "Não foi possível salvar. Tente novamente.";
  } finally {
    saving.value = false;
  }
}

async function onDelete(q) {
  if (!confirm("Excluir este depoimento?")) return;
  await removeTestimonial(q.id);
  if (editingId.value === q.id) resetForm();
}
</script>

<template>
  <div class="admin-card">
    <h2 class="admin-section-title">Depoimentos</h2>

    <p v-if="!testimonialsStore.items.value.length" class="admin-empty">
      Nenhum depoimento cadastrado ainda — o site está exibindo os depoimentos de exemplo.
    </p>

    <div class="admin-list">
      <div v-for="q in testimonialsStore.items.value" :key="q.id" class="admin-list-row">
        <div class="admin-list-row__main">
          <span class="admin-list-row__title">{{ q.name?.PT }}</span>
          <span class="admin-list-row__meta">{{ q.role?.PT }} · ordem {{ q.order }}</span>
        </div>
        <div class="admin-list-row__actions">
          <button type="button" class="admin-btn admin-btn--ghost admin-btn--sm" @click="startEdit(q)">
            Editar
          </button>
          <button type="button" class="admin-btn admin-btn--danger admin-btn--sm" @click="onDelete(q)">
            Excluir
          </button>
        </div>
      </div>
    </div>
  </div>

  <div class="admin-card">
    <h2 class="admin-section-title">{{ editingId ? "Editar depoimento" : "Novo depoimento" }}</h2>

    <form @submit.prevent="onSubmit">
      <div class="admin-row-2">
        <label class="admin-field">
          <span class="admin-label">Ordem (menor aparece primeiro)</span>
          <input v-model.number="form.order" type="number" class="admin-input" />
        </label>
        <label class="admin-field">
          <span class="admin-label">Cor do avatar</span>
          <select v-model="form.tint" class="admin-select">
            <option v-for="opt in TINT_OPTIONS" :key="opt.value" :value="opt.value">
              {{ opt.label }}
            </option>
          </select>
        </label>
      </div>

      <div class="admin-lang-pair">
        <span class="admin-lang-pair-title">Depoimento</span>
        <label class="admin-field">
          <span class="admin-label">PT</span>
          <textarea v-model="form.textPT" class="admin-textarea"></textarea>
        </label>
        <label class="admin-field">
          <span class="admin-label">EN</span>
          <textarea v-model="form.textEN" class="admin-textarea"></textarea>
        </label>
      </div>

      <div class="admin-lang-pair">
        <span class="admin-lang-pair-title">Nome</span>
        <label class="admin-field">
          <span class="admin-label">PT</span>
          <input v-model="form.namePT" class="admin-input" />
        </label>
        <label class="admin-field">
          <span class="admin-label">EN</span>
          <input v-model="form.nameEN" class="admin-input" />
        </label>
      </div>

      <div class="admin-lang-pair">
        <span class="admin-lang-pair-title">Cargo / empresa</span>
        <label class="admin-field">
          <span class="admin-label">PT</span>
          <input v-model="form.rolePT" class="admin-input" />
        </label>
        <label class="admin-field">
          <span class="admin-label">EN</span>
          <input v-model="form.roleEN" class="admin-input" />
        </label>
      </div>

      <div class="admin-save-bar">
        <p v-if="error" class="admin-error">{{ error }}</p>
        <button v-if="editingId" type="button" class="admin-btn admin-btn--ghost" @click="resetForm">
          Cancelar
        </button>
        <button type="submit" class="admin-btn" :disabled="saving">
          {{ saving ? "Salvando…" : editingId ? "Salvar alterações" : "Adicionar" }}
        </button>
      </div>
    </form>
  </div>
</template>

