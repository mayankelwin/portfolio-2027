<script setup>
import { reactive, ref } from "vue";
import { projectsStore, saveProject, deleteProject } from "../../stores/projectsStore";
import { CATEGORIES } from "../../data/projects";
import { fileToCompressedBase64, base64SizeKb } from "../../utils/image";

function slugify(str) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function splitCsv(str) {
  return str.split(",").map((s) => s.trim()).filter(Boolean);
}

function splitLines(str) {
  return str.split("\n").map((s) => s.trim()).filter(Boolean);
}

function emptyForm() {
  return {
    id: "",
    cat: "pro",
    title: "",
    year: String(new Date().getFullYear()),
    client: "",
    tagsText: "",
    stackText: "",
    summaryPT: "",
    summaryEN: "",
    descPT: "",
    descEN: "",
    highlightsPT: "",
    highlightsEN: "",
    rolePT: "",
    roleEN: "",
    links: [],
    featured: false,
    src: "",
  };
}

const form = reactive(emptyForm());
const editingId = ref(null);
const idTouched = ref(false);
const saving = ref(false);
const error = ref("");
const imgError = ref("");

function resetForm() {
  Object.assign(form, emptyForm());
  editingId.value = null;
  idTouched.value = false;
  error.value = "";
  imgError.value = "";
}

function onTitleInput() {
  if (!editingId.value && !idTouched.value) {
    form.id = slugify(form.title);
  }
}

function startEdit(p) {
  editingId.value = p.id;
  idTouched.value = true;
  Object.assign(form, {
    id: p.id,
    cat: p.cat || "pro",
    title: p.title || "",
    year: p.year || "",
    client: p.client || "",
    tagsText: (p.tags || []).join(", "),
    stackText: (p.stack || []).join(", "),
    summaryPT: p.summary?.PT || "",
    summaryEN: p.summary?.EN || "",
    descPT: p.desc?.PT || "",
    descEN: p.desc?.EN || "",
    highlightsPT: (p.highlights?.PT || []).join("\n"),
    highlightsEN: (p.highlights?.EN || []).join("\n"),
    rolePT: p.role?.PT || "",
    roleEN: p.role?.EN || "",
    links: (p.links || []).map((l) => ({ ...l })),
    featured: !!p.featured,
    src: p.src || "",
  });
  error.value = "";
  imgError.value = "";
}

function addLink() {
  form.links.push({ label: "", href: "" });
}

function removeLink(i) {
  form.links.splice(i, 1);
}

async function onFileChange(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  imgError.value = "";
  try {
    const base64 = await fileToCompressedBase64(file);
    const kb = base64SizeKb(base64);
    if (kb > 700) {
      imgError.value = `Imagem ainda grande (${kb} KB) — pode aproximar o limite de 1 MB do documento.`;
    }
    form.src = base64;
  } catch {
    imgError.value = "Não foi possível processar essa imagem.";
  }
}

function removeImage() {
  form.src = "";
}

async function onSubmit() {
  error.value = "";
  if (!form.id) {
    error.value = "Informe um identificador (slug) para o projeto.";
    return;
  }
  saving.value = true;
  try {
    await saveProject(form.id, {
      cat: form.cat,
      title: form.title,
      year: form.year,
      client: form.client,
      tags: splitCsv(form.tagsText),
      stack: splitCsv(form.stackText),
      summary: { PT: form.summaryPT, EN: form.summaryEN },
      desc: { PT: form.descPT, EN: form.descEN },
      highlights: { PT: splitLines(form.highlightsPT), EN: splitLines(form.highlightsEN) },
      role: { PT: form.rolePT, EN: form.roleEN },
      links: form.links.filter((l) => l.label && l.href),
      featured: form.featured,
      src: form.src,
    });
    resetForm();
  } catch {
    error.value = "Não foi possível salvar o projeto. Tente novamente.";
  } finally {
    saving.value = false;
  }
}

async function onDelete(p) {
  if (!confirm(`Excluir o projeto "${p.title}"? Essa ação não pode ser desfeita.`)) return;
  await deleteProject(p.id);
  if (editingId.value === p.id) resetForm();
}
</script>

<template>
  <div class="admin-card">
    <h2 class="admin-section-title">Projetos cadastrados</h2>

    <p v-if="!projectsStore.items.value.length" class="admin-empty">
      Nenhum projeto no banco ainda — o site está exibindo os projetos de exemplo. Cadastre um
      abaixo para substituí-los.
    </p>

    <div class="admin-list">
      <div v-for="p in projectsStore.items.value" :key="p.id" class="admin-list-row">
        <div class="admin-list-row__main">
          <span class="admin-list-row__title">{{ p.title }}</span>
          <span class="admin-list-row__meta">
            {{ CATEGORIES[p.cat]?.PT ?? p.cat }} · {{ p.year }} · /{{ p.id }}
          </span>
        </div>
        <div class="admin-list-row__actions">
          <button type="button" class="admin-btn admin-btn--ghost admin-btn--sm" @click="startEdit(p)">
            Editar
          </button>
          <button type="button" class="admin-btn admin-btn--danger admin-btn--sm" @click="onDelete(p)">
            Excluir
          </button>
        </div>
      </div>
    </div>
  </div>

  <div class="admin-card">
    <h2 class="admin-section-title">{{ editingId ? "Editar projeto" : "Novo projeto" }}</h2>

    <form @submit.prevent="onSubmit">
      <div class="admin-row-2">
        <label class="admin-field">
          <span class="admin-label">Título</span>
          <input v-model="form.title" class="admin-input" required @input="onTitleInput" />
        </label>
        <label class="admin-field">
          <span class="admin-label">Identificador (slug)</span>
          <input
            v-model="form.id"
            class="admin-input"
            required
            :disabled="!!editingId"
            @input="idTouched = true"
          />
        </label>
      </div>

      <div class="admin-row-3">
        <label class="admin-field">
          <span class="admin-label">Categoria</span>
          <select v-model="form.cat" class="admin-select">
            <option value="pro">Profissional</option>
            <option value="pessoal">Pessoal</option>
            <option value="estudo">Estudo</option>
          </select>
        </label>
        <label class="admin-field">
          <span class="admin-label">Ano</span>
          <input v-model="form.year" class="admin-input" />
        </label>
        <label class="admin-field">
          <span class="admin-label">Feito em conjunto com (opcional)</span>
          <input v-model="form.client" class="admin-input" />
        </label>
      </div>

      <label class="admin-check">
        <input v-model="form.featured" type="checkbox" />
        Mostrar em destaque, em tela cheia
      </label>

      <div class="admin-row-2">
        <label class="admin-field">
          <span class="admin-label">Tags (separadas por vírgula)</span>
          <input v-model="form.tagsText" class="admin-input" placeholder="ERP, SPA" />
        </label>
        <label class="admin-field">
          <span class="admin-label">Stack / tecnologias (separadas por vírgula)</span>
          <input v-model="form.stackText" class="admin-input" placeholder="SPA, OpenAPI, REST" />
        </label>
      </div>

      <div class="admin-lang-pair">
        <span class="admin-lang-pair-title">Resumo (card da listagem)</span>
        <label class="admin-field">
          <span class="admin-label">PT</span>
          <input v-model="form.summaryPT" class="admin-input" />
        </label>
        <label class="admin-field">
          <span class="admin-label">EN</span>
          <input v-model="form.summaryEN" class="admin-input" />
        </label>
      </div>

      <div class="admin-lang-pair">
        <span class="admin-lang-pair-title">Descrição (modal)</span>
        <label class="admin-field">
          <span class="admin-label">PT</span>
          <textarea v-model="form.descPT" class="admin-textarea"></textarea>
        </label>
        <label class="admin-field">
          <span class="admin-label">EN</span>
          <textarea v-model="form.descEN" class="admin-textarea"></textarea>
        </label>
      </div>

      <div class="admin-lang-pair">
        <span class="admin-lang-pair-title">Destaques (um por linha)</span>
        <label class="admin-field">
          <span class="admin-label">PT</span>
          <textarea v-model="form.highlightsPT" class="admin-textarea"></textarea>
        </label>
        <label class="admin-field">
          <span class="admin-label">EN</span>
          <textarea v-model="form.highlightsEN" class="admin-textarea"></textarea>
        </label>
      </div>

      <div class="admin-lang-pair">
        <span class="admin-lang-pair-title">Papel / função</span>
        <label class="admin-field">
          <span class="admin-label">PT</span>
          <input v-model="form.rolePT" class="admin-input" />
        </label>
        <label class="admin-field">
          <span class="admin-label">EN</span>
          <input v-model="form.roleEN" class="admin-input" />
        </label>
      </div>

      <div class="admin-field">
        <span class="admin-label">Imagem do projeto</span>
        <div class="admin-image-field">
          <img v-if="form.src" :src="form.src" class="admin-image-preview" alt="" />
          <input type="file" accept="image/*" @change="onFileChange" />
          <button v-if="form.src" type="button" class="admin-btn admin-btn--ghost admin-btn--sm" @click="removeImage">
            Remover imagem
          </button>
        </div>
        <span v-if="form.src" class="admin-image-meta">{{ base64SizeKb(form.src) }} KB (após compressão)</span>
        <p v-if="imgError" class="admin-error">{{ imgError }}</p>
      </div>

      <div class="admin-field">
        <span class="admin-label">Links (demo, GitHub…)</span>
        <div class="admin-list">
          <div v-for="(l, i) in form.links" :key="i" class="admin-dynamic-row">
            <input v-model="l.label" class="admin-input" placeholder="Rótulo" />
            <input v-model="l.href" class="admin-input" placeholder="https://" />
            <button type="button" class="admin-btn admin-btn--danger admin-btn--sm" @click="removeLink(i)">
              Remover
            </button>
          </div>
        </div>
        <button type="button" class="admin-btn admin-btn--ghost admin-btn--sm add-link-btn" @click="addLink">
          + Adicionar link
        </button>
      </div>

      <div class="admin-save-bar">
        <p v-if="error" class="admin-error">{{ error }}</p>
        <button v-if="editingId" type="button" class="admin-btn admin-btn--ghost" @click="resetForm">
          Cancelar
        </button>
        <button type="submit" class="admin-btn" :disabled="saving">
          {{ saving ? "Salvando…" : editingId ? "Salvar alterações" : "Criar projeto" }}
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.add-link-btn {
  margin-top: 10px;
}
</style>
