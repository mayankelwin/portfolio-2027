<script setup>
import { computed, watch, onMounted, onUnmounted } from "vue";
import { useLang } from "../composables/useLang";
import { useProjects } from "../composables/useProjects";

const { t, lang } = useLang();
const { CATEGORIES, current, close, step, categoryLabel } = useProjects();

const meta = computed(() => {
  if (!current.value) return [];
  const p = current.value;
  const items = [{ k: t.value.mRole, v: p.role[lang.value] }];
  if (p.client) items.push({ k: t.value.mClient, v: p.client });
  items.push({ k: t.value.mYear, v: p.year });
  return items;
});

const highlights = computed(() => current.value?.highlights[lang.value] ?? []);

function onKeydown(e) {
  if (!current.value) return;
  if (e.key === "Escape") close();
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
}

watch(current, (value) => {
  document.body.style.overflow = value ? "hidden" : "";
});

onMounted(() => window.addEventListener("keydown", onKeydown));
onUnmounted(() => {
  window.removeEventListener("keydown", onKeydown);
  document.body.style.overflow = "";
});
</script>

<template>
  <div v-if="current" class="modal-backdrop" @click="close">
    <div role="dialog" aria-modal="true" class="modal" @click.stop>
      <div class="modal__bar">
        <span class="modal__dot modal__dot--accent"></span>
        <span class="modal__dot modal__dot--gray"></span>
        <span class="modal__dot modal__dot--sage"></span>
        <span class="modal__slug">{{ current.id }}</span>
        <button type="button" class="modal__close" :aria-label="t.close" @click="close">✕</button>
      </div>

      <div class="modal__scroll">
        <div class="modal__image">
          <img v-if="current.src" :src="current.src" :alt="current.title" />
          <span v-else class="modal__placeholder">{{ t.dropImage }}</span>
        </div>

        <div class="modal__content">
          <span
            class="modal__cat"
            :style="{ background: CATEGORIES[current.cat].bg, color: CATEGORIES[current.cat].fg }"
          >
            {{ categoryLabel(current.cat) }}
          </span>

          <h3 class="modal__title">{{ current.title }}</h3>
          <p class="modal__desc">{{ current.desc[lang] }}</p>

          <div class="modal__meta">
            <div v-for="m in meta" :key="m.k" class="modal__meta-item">
              <span class="modal__meta-key">{{ m.k }}</span>
              <span class="modal__meta-value">{{ m.v }}</span>
            </div>
          </div>

          <div class="modal__stack">
            <span class="modal__section-label">{{ t.stack }}</span>
            <div class="modal__stack-tags">
              <span v-for="s in current.stack" :key="s" class="modal__stack-tag">
                <span
                  class="modal__stack-dot"
                  :style="{ background: CATEGORIES[current.cat].bg }"
                ></span>
                {{ s }}
              </span>
            </div>
          </div>

          <div v-if="highlights.length" class="modal__highlights">
            <span class="modal__section-label modal__section-label--accent">{{ t.highlights }}</span>
            <div v-for="h in highlights" :key="h" class="modal__highlight">
              <span class="modal__check">✓</span>
              <span>{{ h }}</span>
            </div>
          </div>

          <div v-if="current.links.length" class="modal__links">
            <a
              v-for="(l, i) in current.links"
              :key="l.label"
              :href="l.href"
              target="_blank"
              rel="noopener"
              class="modal__link"
              :class="{ 'modal__link--primary': i === 0 }"
            >
              {{ l.label }}<span>↗</span>
            </a>
          </div>
        </div>
      </div>

      <div class="modal__footer">
        <button type="button" class="modal__nav" @click="step(-1)">← {{ t.prev }}</button>
        <button type="button" class="modal__nav modal__nav--primary" @click="step(1)">
          {{ t.next }} →
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgba(10, 11, 13, 0.82);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(16px, 4vh, 48px) clamp(12px, 3vw, 32px);
  box-sizing: border-box;
}

.modal {
  position: relative;
  width: 100%;
  max-width: 900px;
  max-height: 100%;
  display: flex;
  flex-direction: column;
  background: var(--cream);
  color: var(--ink);
  border: var(--border-w) solid var(--ink);
  border-radius: var(--radius-xl);
  box-shadow: 10px 10px 0 var(--accent);
  overflow: hidden;
}

.modal__bar {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 12px 12px 18px;
  border-bottom: var(--border-w) solid var(--ink);
}

.modal__dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid var(--ink);
}

.modal__dot--accent {
  background: var(--accent);
}

.modal__dot--gray {
  background: var(--gray);
}

.modal__dot--sage {
  background: var(--sage);
}

.modal__slug {
  margin-left: 12px;
  font-size: 13px;
  font-weight: 700;
}

.modal__close {
  margin-left: auto;
  cursor: pointer;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: var(--border-w) solid var(--ink);
  background: var(--ink);
  color: var(--cream);
  font-size: 18px;
  font-weight: 700;
  display: grid;
  place-content: center;
  flex: none;
}

.modal__scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
}

.modal__image {
  aspect-ratio: 16 / 9;
  background: var(--placeholder);
  border-bottom: var(--border-w) solid var(--ink);
  display: grid;
  place-items: center;
}

.modal__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.modal__placeholder {
  font-size: 13px;
  font-weight: 700;
  color: var(--ink);
  opacity: 0.55;
}

.modal__content {
  display: flex;
  flex-direction: column;
  gap: 22px;
  padding: clamp(22px, 4vw, 40px);
}

.modal__cat {
  align-self: flex-start;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  padding: 4px 12px;
  border-radius: 999px;
  border: 2px solid var(--ink);
}

.modal__title {
  font-weight: 400;
  font-size: clamp(28px, 4vw, 46px);
  line-height: 1.1;
  margin: 0;
}

.modal__desc {
  font-size: 16.5px;
  line-height: 1.65;
  margin: 0;
  color: #2a2e33;
}

.modal__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 28px;
  padding: 16px 0;
  border-top: 2px dashed var(--border-dark);
  border-bottom: 2px dashed var(--border-dark);
}

.modal__meta-item {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.modal__section-label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--border-darker);
}

.modal__section-label--accent {
  color: var(--accent-deep);
}

.modal__meta-key {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--border-darker);
}

.modal__meta-value {
  font-size: 15.5px;
  font-weight: 600;
}

.modal__stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.modal__stack-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.modal__stack-tag {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 13.5px;
  font-weight: 700;
  padding: 7px 14px 7px 11px;
  border-radius: 14px;
  border: 2px solid var(--ink);
  background: var(--cream-2);
}

.modal__stack-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 1.5px solid var(--ink);
  flex: none;
}

.modal__highlights {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.modal__highlight {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  font-size: 15.5px;
  line-height: 1.55;
}

.modal__check {
  flex: none;
  width: 22px;
  height: 22px;
  margin-top: 1px;
  border-radius: 50%;
  background: var(--sage);
  border: 2px solid var(--ink);
  color: var(--sage-cream);
  font-size: 12px;
  font-weight: 700;
  display: grid;
  place-content: center;
}

.modal__links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.modal__link {
  flex: 1 1 180px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 700;
  font-size: 15px;
  padding: 12px 18px;
  border-radius: 999px;
  background: var(--cream);
  color: var(--ink);
  border: var(--border-w) solid var(--ink);
  box-shadow: 3px 3px 0 var(--ink);
  transition: transform 0.15s var(--ease), box-shadow 0.15s var(--ease);
}

.modal__link--primary {
  background: var(--accent);
}

.modal__link:hover {
  transform: translate(-2px, -2px);
  box-shadow: 5px 5px 0 var(--ink);
}

.modal__footer {
  flex: 0 0 auto;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 14px clamp(22px, 4vw, 40px);
  border-top: var(--border-w) solid var(--ink);
  background: var(--cream-2);
}

.modal__nav {
  cursor: pointer;
  font-weight: 700;
  font-size: 15px;
  padding: 10px 18px;
  border-radius: 999px;
  border: var(--border-w) solid var(--ink);
  background: transparent;
  color: var(--ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.modal__nav--primary {
  background: var(--ink);
  color: var(--cream);
}

@media (max-width: 640px) {
  .modal-backdrop {
    padding: 10px;
    align-items: flex-start;
  }

  .modal {
    border-radius: var(--radius-lg);
    margin-top: 8px;
  }

  .modal__bar {
    padding: 10px 10px 10px 14px;
  }

  .modal__close {
    width: 34px;
    height: 34px;
    font-size: 15px;
  }

  .modal__content {
    gap: 18px;
  }

  .modal__title {
    font-size: clamp(24px, 8vw, 34px);
  }

  .modal__desc {
    font-size: 15px;
  }

  .modal__meta {
    gap: 12px 20px;
  }

  .modal__footer {
    padding: 12px 16px;
  }

  .modal__nav {
    flex: 1;
  }
}
</style>
