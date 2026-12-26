<script setup>
import { reactive, ref, watch } from "vue";
import { contactStore, saveContact } from "../../stores/contactStore";

const model = reactive({ email: "", socials: [] });
const seeded = ref(false);
const saving = ref(false);
const savedAt = ref(null);
const error = ref("");

function seed() {
  model.email = contactStore.data.value?.email || "mayankelwin@gmail.com";
  model.socials = (contactStore.data.value?.socials || []).map((s) => ({ ...s }));
  seeded.value = true;
}

watch(
  () => contactStore.loading.value,
  (loading) => {
    if (!loading && !seeded.value) seed();
  },
  { immediate: true }
);

function addSocial() {
  model.socials.push({ label: "", href: "" });
}

function removeSocial(i) {
  model.socials.splice(i, 1);
}

async function onSave() {
  saving.value = true;
  error.value = "";
  savedAt.value = null;
  try {
    await saveContact({
      email: model.email,
      socials: model.socials.filter((s) => s.label && s.href),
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
  <div v-if="!seeded" class="admin-empty">Carregando…</div>

  <div v-else class="admin-card">
    <h2 class="admin-section-title">Contato</h2>

    <label class="admin-field">
      <span class="admin-label">E-mail exibido no site</span>
      <input v-model="model.email" type="email" class="admin-input" />
    </label>

    <div class="admin-field socials-field">
      <span class="admin-label">Redes sociais (aparecem no rodapé)</span>
      <div class="admin-list">
        <div v-for="(s, i) in model.socials" :key="i" class="admin-dynamic-row">
          <input v-model="s.label" class="admin-input" placeholder="Rótulo (ex: GitHub)" />
          <input v-model="s.href" class="admin-input" placeholder="https://" />
          <button type="button" class="admin-btn admin-btn--danger admin-btn--sm" @click="removeSocial(i)">
            Remover
          </button>
        </div>
      </div>
      <button type="button" class="admin-btn admin-btn--ghost admin-btn--sm add-social-btn" @click="addSocial">
        + Adicionar rede social
      </button>
    </div>

    <div class="admin-save-bar">
      <p v-if="error" class="admin-error">{{ error }}</p>
      <p v-else-if="savedAt" class="admin-success">Salvo com sucesso.</p>
      <button type="button" class="admin-btn" :disabled="saving" @click="onSave">
        {{ saving ? "Salvando…" : "Salvar contato" }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.socials-field {
  margin-top: 14px;
}

.add-social-btn {
  margin-top: 10px;
}
</style>
