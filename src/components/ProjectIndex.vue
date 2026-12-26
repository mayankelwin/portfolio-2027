<script setup>
import { ref, computed } from "vue";
import { useLang } from "../composables/useLang";
import { useProjects } from "../composables/useProjects";
import { vReveal } from "../directives/motion";
import ProjectFrame from "./ProjectFrame.vue";

const { t, lang } = useLang();
const { PROJECTS, CATEGORIES, filter, setFilter, filteredList, open, categoryLabel } = useProjects();

// Só mostra filtros de categorias que têm projeto.
const filters = computed(() => [
  { key: "all", label: t.value.all },
  ...Object.keys(CATEGORIES)
    .filter((c) => PROJECTS.value.some((p) => p.cat === c))
    .map((c) => ({ key: c, label: categoryLabel(c) })),
]);

const preview = ref(null);
const shown = ref(null);
const box = ref(null);
const canHover = window.matchMedia("(hover: hover) and (min-width: 900px)");

function enter(p, e) {
  if (!canHover.matches) return;
  shown.value = p;
  preview.value = p.id;
  move(e);
}

function move(e) {
  if (!box.value) return;
  const w = box.value.offsetWidth;
  const h = box.value.offsetHeight;
  const x = Math.min(e.clientX + 28, window.innerWidth - w - 24);
  const y = Math.min(Math.max(e.clientY - h / 2, 84), window.innerHeight - h - 24);
  box.value.style.translate = `${x}px ${y}px`;
}
</script>

<template>
  <section class="section index">
    <div class="index__head">
      <h2 v-reveal class="section-title">{{ t.allProjects }}</h2>
      <div class="index__filters">
        <button
          v-for="f in filters"
          :key="f.key"
          type="button"
          :aria-pressed="filter === f.key"
          @click="setFilter(f.key)"
        >
          {{ f.label }}
        </button>
      </div>
    </div>

    <ul class="index__list" @mousemove="move" @mouseleave="preview = null">
      <li v-for="p in filteredList" :key="p.id" v-reveal>
        <button type="button" class="row" @mouseenter="enter(p, $event)" @click="open(p.id)">
          <span class="row__title">{{ p.title }}<span v-if="p.status" class="status">{{ p.status }}</span></span>
          <span class="row__summary">
            {{ p.summary[lang] }}
            <span v-if="p.client" class="row__with">{{ t.mClient }}: {{ p.client }}</span>
          </span>
          <span class="row__year">{{ p.year }}</span>
        </button>
      </li>
    </ul>

    <div ref="box" class="index__preview" :class="{ 'is-on': preview }" aria-hidden="true">
      <ProjectFrame v-if="shown" :key="shown.id" :project="shown" class="index__frame" />
    </div>
  </section>
</template>

<style scoped>
.index__head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 24px 48px;
  margin-bottom: clamp(36px, 7vh, 72px);
}

.index__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 24px;
}

.index__filters button {
  padding: 10px 0;
  color: var(--dim);
}

.index__filters button:hover { color: var(--fg); }

.index__filters button[aria-pressed="true"] {
  color: var(--fg);
  text-decoration: underline;
  text-underline-offset: 7px;
}

.index__list { border-bottom: 1px solid var(--line); }

.row {
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 6px 32px;
  padding: clamp(16px, 2.4vh, 24px) 0;
  text-align: left;
  border-top: 1px solid var(--line);
}

.row__title {
  font-size: clamp(25px, 3vw, 46px);
  font-weight: 500;
  font-stretch: 100%;
  line-height: 1.1;
  letter-spacing: -0.03em;
  transform-origin: left;
  transition: transform 0.7s var(--ease);
}

.row__summary, .row__year { color: var(--dim); }
.row__with { display: block; color: var(--fg); }
.row__year { font-variant-numeric: tabular-nums; }

@media (hover: hover) {
  .row:hover .row__title { transform: scaleX(1.12); }
}

.index__preview {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 10;
  width: clamp(320px, 30vw, 520px);
  aspect-ratio: 2.39;
  pointer-events: none;
  clip-path: inset(50% 0);
  transition: clip-path 0.6s var(--ease), translate 0.7s var(--ease);
}

.index__preview.is-on { clip-path: inset(0); }

.index__frame {
  width: 100%;
  height: 100%;
}

@media (max-width: 760px) {
  .row { grid-template-columns: minmax(0, 1fr) auto; }
  .row__summary { grid-row: 2; grid-column: 1 / -1; }
}
</style>
