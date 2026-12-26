<script setup>
import { computed, nextTick, onUnmounted, ref, watch } from "vue";
import { useLang } from "../composables/useLang";
import { useProjects } from "../composables/useProjects";
import ProjectFrame from "./ProjectFrame.vue";
import { projectGallery } from "../utils/projectImage";

const { t, lang } = useLang();
const { current, close, step } = useProjects();
const dialog = ref(null);

const meta = computed(() => {
  const p = current.value;
  if (!p) return [];
  return [
    { k: t.value.mRole, v: p.role?.[lang.value] },
    { k: t.value.mClient, v: p.client },
    { k: t.value.mYear, v: p.year },
    { k: t.value.stack, v: p.stack?.join(", ") },
  ].filter((m) => m.v);
});
const highlights = computed(() => current.value?.highlights?.[lang.value] ?? []);
const gallery = computed(() => (current.value ? projectGallery(current.value) : []));
const links = computed(() => (current.value?.links ?? []).filter((l) => l.href && l.href !== "#"));

watch(current, async (p) => {
  await nextTick();
  const el = dialog.value;
  if (p && !el.open) el.showModal();
  if (!p && el.open) el.close();
  if (p) el.scrollTop = 0;
  document.documentElement.style.overflow = p ? "hidden" : "";
});

onUnmounted(() => {
  close();
  document.documentElement.style.overflow = "";
});
</script>

<template>
  <dialog
    ref="dialog"
    class="detail"
    aria-labelledby="detail-title"
    @close="close"
    @keydown.right="step(1)"
    @keydown.left="step(-1)"
  >
    <template v-if="current">
      <div class="detail__bar">
        <button type="button" @click="step(-1)">{{ t.prev }}</button>
        <button type="button" @click="step(1)">{{ t.next }}</button>
        <button type="button" class="detail__close" @click="close">{{ t.close }}</button>
      </div>

      <div :key="current.id" class="detail__in">
        <ProjectFrame :project="current" class="detail__frame" />

        <div class="detail__body">
          <div>
            <h2 id="detail-title" class="detail__title">{{ current.title }}<span v-if="current.status" class="status">{{ current.status }}</span></h2>
            <p class="detail__desc">{{ current.desc[lang] }}</p>

            <template v-if="highlights.length">
              <h3 class="detail__label">{{ t.highlights }}</h3>
              <ul class="detail__points">
                <li v-for="h in highlights" :key="h">{{ h }}</li>
              </ul>
            </template>

            <div v-if="links.length" class="detail__links">
              <a v-for="l in links" :key="l.label" :href="l.href" target="_blank" rel="noopener" class="action">
                {{ l.label }}
              </a>
            </div>
          </div>

          <dl class="detail__meta">
            <div v-for="m in meta" :key="m.k">
              <dt>{{ m.k }}</dt>
              <dd>{{ m.v }}</dd>
            </div>
          </dl>
        </div>

        <section v-if="gallery.length" class="detail__gallery" :aria-label="t.screens">
          <h3 class="detail__label">{{ t.screens }}</h3>
          <figure v-for="g in gallery" :key="g.url" class="detail__shot">
            <a :href="g.url" target="_blank" rel="noopener">
              <img :src="g.url" :alt="g.caption?.[lang] || current.title" loading="lazy" decoding="async" />
            </a>
            <figcaption v-if="g.caption">{{ g.caption[lang] }}</figcaption>
          </figure>
        </section>
      </div>
    </template>
  </dialog>
</template>

<style scoped>
.detail {
  --bg: #0e0e0e;
  --fg: #eceae6;
  --dim: #9c9a95;
  --line: #2b2a29;
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  max-width: none;
  max-height: none;
  border: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--bg);
  color: var(--fg);
}

/* Abre do centro para fora, como o letterbox da entrada. */
.detail[open] { animation: aperture 0.9s cubic-bezier(0.76, 0, 0.18, 1); }

@keyframes aperture {
  from { clip-path: inset(50% 0); }
  to { clip-path: inset(0); }
}

.detail__bar {
  position: sticky;
  top: 0;
  z-index: 1;
  height: var(--nav-h);
  padding: 0 var(--gutter);
  display: flex;
  align-items: center;
  gap: 28px;
  background: var(--bg);
}

.detail__bar button {
  padding: 10px 0;
  color: var(--dim);
}

.detail__bar button:hover { color: var(--fg); }
.detail__bar .detail__close { margin-left: auto; color: var(--fg); }

.detail__in { animation: fade 0.8s ease; }
@keyframes fade { from { opacity: 0; } }

.detail__frame {
  width: 100%;
  aspect-ratio: 2.39;
  max-height: 68vh;
}

.detail__body {
  display: grid;
  grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr);
  gap: 48px clamp(32px, 7vw, 128px);
  padding: clamp(32px, 6vh, 64px) var(--gutter) 96px;
}

.detail__title {
  font-size: clamp(38px, 5.6vw, 96px);
  margin-bottom: 24px;
}

.detail__desc {
  max-width: 60ch;
  font-size: clamp(18px, 1.4vw, 21px);
}

.detail__label {
  margin: 40px 0 12px;
  font-size: 19px;
  letter-spacing: -0.01em;
}

.detail__points { color: var(--dim); }
.detail__points li { padding: 4px 0; }

.detail__links {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 32px;
  margin-top: 32px;
}

.detail__gallery {
  display: grid;
  gap: clamp(40px, 7vh, 72px);
  padding: 0 var(--gutter) 96px;
}

.detail__gallery .detail__label { margin: 0; }

.detail__shot img {
  width: 100%;
  height: auto;
  border: 1px solid var(--line);
  background: #191918;
}

.detail__shot figcaption {
  max-width: 60ch;
  margin-top: 14px;
  color: var(--dim);
  font-size: 15px;
}

.detail__meta { display: grid; gap: 22px; align-content: start; }
.detail__meta dt { color: var(--dim); font-size: 15px; }

@media (max-width: 760px) {
  .detail__frame { aspect-ratio: 16 / 10; }
  .detail__body { grid-template-columns: minmax(0, 1fr); }
}
</style>
