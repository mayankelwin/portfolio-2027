<script setup>
import { reactive, ref } from "vue";
import {
  experienceStore,
  addExperience,
  updateExperience,
  removeExperience,
} from "../../stores/experienceStore";

const DOT_OPTIONS = [
  { value: "accent", label: "Laranja" },
  { value: "sage", label: "Verde-sálvia" },
  { value: "gray", label: "Cinza" },
];

function emptyForm() {
  return {
    order: (experienceStore.items.value.length + 1) * 10,
    dot: "accent",
    periodPT: "",
    periodEN: "",
    rolePT: "",
    roleEN: "",
    detailPT: "",
    detailEN: "",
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

function startEdit(e) {
  editingId.value = e.id;
  Object.assign(form, {
    order: e.order ?? 0,
    dot: e.dot || "accent",
    periodPT: e.period?.PT || "",
    periodEN: e.period?.EN || "",
    rolePT: e.role?.PT || "",
    roleEN: e.role?.EN || "",
    detailPT: e.detail?.PT || "",
    detailEN: e.detail?.EN || "",
  });
  error.value = "";
}

async function onSubmit() {
  saving.value = true;
  error.value = "";
  try {
    const payload = {
      order: Number(form.order) || 0,
      dot: form.dot,
      period: { PT: form.periodPT, EN: form.periodEN },
      role: { PT: form.rolePT, EN: form.roleEN },
      detail: { PT: form.detailPT, EN: form.detailEN },
    };
    if (editingId.value) {
      await updateExperience(editingId.value, payload);
    } else {
      await addExperience(payload);
    }
    resetForm();
  } catch {
    error.value = "Não foi possível salvar. Tente novamente.";
  } finally {
    saving.value = false;
  }
}

async function onDelete(e) {
  if (!confirm("Excluir este item de experiência?")) return;
  await removeExperience(e.id);
  if (editingId.value === e.id) resetForm();
}
</script>

<template>
  <div class="admin-card">
    <h2 class="admin-section-title">Linha do tempo</h2>

    <p v-if="!experienceStore.items.value.length" class="admin-empty">
      Nenhum item cadastrado ainda — o site está exibindo a experiência de exemplo.
    </p>

    <div class="admin-list">
      <div v-for="e in experienceStore.items.value" :key="e.id" class="admin-list-row">
        <div class="admin-list-row__main">
          <span class="admin-list-row__title">{{ e.role?.PT }}</span>
          <span class="admin-list-row__meta">{{ e.period?.PT }} · ordem {{ e.order }}</span>
        </div>
        <div class="admin-list-row__actions">
          <button type="button" class="admin-btn admin-btn--ghost admin-btn--sm" @click="startEdit(e)">
            Editar
          </button>
          <button type="button" class="admin-btn admin-btn--danger admin-btn--sm" @click="onDelete(e)">
            Excluir
          </button>
        </div>
      </div>
    </div>
  </div>

  <div class="admin-card">
    <h2 class="admin-section-title">{{ editingId ? "Editar item" : "Novo item" }}</h2>

    <form @submit.prevent="onSubmit">
      <div class="admin-row-2">
        <label class="admin-field">
          <span class="admin-label">Ordem (menor aparece primeiro)</span>
          <input v-model.number="form.order" type="number" class="admin-input" />
        </label>
        <label class="admin-field">
          <span class="admin-label">Cor do marcador</span>
          <select v-model="form.dot" class="admin-select">
            <option v-for="opt in DOT_OPTIONS" :key="opt.value" :value="opt.value">
              {{ opt.label }}
            </option>
          </select>
        </label>
      </div>

      <div class="admin-lang-pair">
        <span class="admin-lang-pair-title">Período</span>
        <label class="admin-field">
          <span class="admin-label">PT</span>
          <input v-model="form.periodPT" class="admin-input" placeholder="20XX — hoje" />
        </label>
        <label class="admin-field">
          <span class="admin-label">EN</span>
          <input v-model="form.periodEN" class="admin-input" placeholder="20XX — now" />
        </label>
      </div>

      <div class="admin-lang-pair">
        <span class="admin-lang-pair-title">Cargo</span>
        <label class="admin-field">
          <span class="admin-label">PT</span>
          <input v-model="form.rolePT" class="admin-input" />
        </label>
        <label class="admin-field">
          <span class="admin-label">EN</span>
          <input v-model="form.roleEN" class="admin-input" />
        </label>
      </div>

      <div class="admin-lang-pair">
        <span class="admin-lang-pair-title">Detalhe</span>
        <label class="admin-field">
          <span class="admin-label">PT</span>
          <textarea v-model="form.detailPT" class="admin-textarea" rows="2"></textarea>
        </label>
        <label class="admin-field">
          <span class="admin-label">EN</span>
          <textarea v-model="form.detailEN" class="admin-textarea" rows="2"></textarea>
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

