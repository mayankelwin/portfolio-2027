<script setup>
import { computed } from "vue";
import { useLang } from "../composables/useLang";
import { useProjects } from "../composables/useProjects";

const { t, lang } = useLang();
const { PROJECTS, CATEGORIES, filter, setFilter, filteredList, open, categoryLabel } =
  useProjects();

const filterKeys = computed(() => [
  ["all", t.value.all],
  ["pro", CATEGORIES.pro[lang.value]],
  ["pessoal", CATEGORIES.pessoal[lang.value]],
  ["estudo", CATEGORIES.estudo[lang.value]],
]);

function countFor(key) {
  return key === "all"
    ? PROJECTS.value.length
    : PROJECTS.value.filter((p) => p.cat === key).length;
}
</script>

<template>
  <section id="projetos" class="projects">
    <div class="projects__head">
      <div class="projects__heading">
        <span class="kicker">{{ t.projectsKicker }}</span>
        <h2 class="section-title">{{ t.projectsTitle }}</h2>
      </div>

      <div class="projects__filters">
        <button
          v-for="[key, label] in filterKeys"
          :key="key"
          type="button"
          class="filter-pill"
          :class="{ 'is-active': filter === key }"
          @click="setFilter(key)"
        >
          {{ label }}
          <span class="filter-pill__count">{{ countFor(key) }}</span>
        </button>
      </div>
    </div>

    <div class="projects__grid">
      <button
        v-for="p in filteredList"
        :key="p.id"
        type="button"
        class="project-card"
        :style="{ '--shadow': CATEGORIES[p.cat].bg }"
        @click="open(p.id)"
      >
        <div class="project-card__bar">
          <span class="project-card__dot"></span>
          <span class="project-card__dot"></span>
          <span class="project-card__dot"></span>
          <span
            class="project-card__cat"
            :style="{ background: CATEGORIES[p.cat].bg, color: CATEGORIES[p.cat].fg }"
          >
            {{ categoryLabel(p.cat) }}
          </span>
        </div>

        <div class="project-card__image">
          <img v-if="p.src" :src="p.src" :alt="p.title" />
          <span v-else class="project-card__placeholder">{{ t.dropImage }}</span>
        </div>

        <div class="project-card__body">
          <div class="project-card__title-row">
            <h3 class="project-card__title">{{ p.title }}</h3>
            <span class="project-card__year">{{ p.year }}</span>
          </div>
          <p class="project-card__summary">{{ p.summary[lang] }}</p>

          <div class="project-card__foot">
            <div class="project-card__tags">
              <span v-for="tag in p.tags" :key="tag" class="project-card__tag">{{ tag }}</span>
            </div>
            <span class="project-card__details">
              {{ t.details }}
              <span class="project-card__arrow">→</span>
            </span>
          </div>
        </div>
      </button>
    </div>
  </section>
</template>

<style scoped>
.projects {
  padding: 0 0 120px;
  scroll-margin-top: 96px;
}

.projects__head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 24px 40px;
  flex-wrap: wrap;
  margin-bottom: 40px;
  padding-bottom: 28px;
  border-bottom: 2px dashed var(--border-dark);
}

.projects__heading {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.projects__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.filter-pill {
  font-size: 15px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px 8px 18px;
  border-radius: 999px;
  border: var(--border-w) solid var(--border-dark);
  background: transparent;
  color: var(--text-faint);
  transition: background 0.2s var(--ease), border-color 0.2s var(--ease), color 0.2s var(--ease);
}

.filter-pill__count {
  font-size: 12px;
  min-width: 24px;
  height: 24px;
  padding: 0 7px;
  border-radius: 999px;
  display: grid;
  place-content: center;
  background: var(--surface-2);
  color: var(--text-faint);
  transition: background 0.2s var(--ease), color 0.2s var(--ease);
}

.filter-pill.is-active {
  border-color: var(--cream);
  background: var(--cream);
  color: var(--ink);
}

.filter-pill.is-active .filter-pill__count {
  background: var(--ink);
  color: var(--cream);
}

.projects__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr));
  gap: 36px 32px;
}

.project-card {
  all: unset;
  box-sizing: border-box;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  text-align: left;
  background: var(--cream);
  color: var(--ink);
  border: var(--border-w) solid var(--ink);
  border-radius: var(--radius-xl);
  box-shadow: 6px 6px 0 var(--shadow);
  overflow: hidden;
  transition: transform 0.15s var(--ease), box-shadow 0.15s var(--ease);
}

.project-card:hover {
  transform: translate(-3px, -3px);
  box-shadow: 10px 10px 0 var(--accent);
}

.project-card__bar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 14px;
  border-bottom: var(--border-w) solid var(--ink);
}

.project-card__dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 2px solid var(--ink);
}

.project-card__cat {
  margin-left: auto;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  padding: 3px 10px;
  border-radius: 999px;
  border: 2px solid var(--ink);
}

.project-card__image {
  aspect-ratio: 16 / 10;
  background: var(--placeholder);
  border-bottom: var(--border-w) solid var(--ink);
  display: grid;
  place-items: center;
}

.project-card__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.project-card__placeholder {
  font-size: 13px;
  font-weight: 700;
  color: var(--ink);
  opacity: 0.55;
}

.project-card__body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 22px 24px 24px;
  flex: 1;
}

.project-card__title-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.project-card__title {
  font-weight: 400;
  font-size: 26px;
  line-height: 1.15;
  margin: 0;
}

.project-card__year {
  font-size: 13px;
  font-weight: 700;
  color: var(--border-darker);
  white-space: nowrap;
}

.project-card__summary {
  font-size: 15.5px;
  line-height: 1.55;
  margin: 0;
  color: #33373c;
}

.project-card__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding-top: 10px;
}

.project-card__tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.project-card__tag {
  font-size: 12px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 999px;
  border: 2px solid var(--ink);
}

.project-card__details {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 700;
}

.project-card__arrow {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--ink);
  color: var(--cream);
  display: grid;
  place-content: center;
  font-size: 16px;
}
</style>
