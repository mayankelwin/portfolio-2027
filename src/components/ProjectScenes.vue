<script setup>
import { useLang } from "../composables/useLang";
import { useProjects } from "../composables/useProjects";
import { vScene } from "../directives/motion";
import ProjectFrame from "./ProjectFrame.vue";

const { t, lang } = useLang();
const { featured, open } = useProjects();
</script>

<template>
  <section id="projetos" :aria-label="t.navProjects">
    <article v-for="p in featured" :key="p.id" v-scene class="scene">
      <div class="scene__stage">
        <ProjectFrame :project="p" class="scene__frame" />

        <div class="scene__caption">
          <h2 class="scene__title">{{ p.title }}<span v-if="p.status" class="status">{{ p.status }}</span></h2>
          <p class="scene__summary">{{ p.summary[lang] }}</p>
          <button type="button" class="action" :aria-label="`${t.details}: ${p.title}`" @click="open(p.id)">
            {{ t.details }}
          </button>
        </div>
      </div>
    </article>
  </section>
</template>

<style scoped>
#projetos { scroll-margin-top: calc(var(--nav-h) * -1); }

.scene {
  --o: 1;
  height: 210vh;
}

.scene__stage {
  position: sticky;
  top: 0;
  height: 100vh;
  height: 100svh;
  padding-top: var(--nav-h);
  display: flex;
  flex-direction: column;
  background: var(--bg);
}

.scene__frame {
  flex: 1;
  min-height: 0;
  clip-path: inset(calc((1 - var(--o)) * 40%) calc((1 - var(--o)) * 32%));
}

.scene__caption {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 34ch) auto;
  align-items: end;
  gap: 16px clamp(24px, 5vw, 88px);
  padding: clamp(20px, 3.4vh, 36px) var(--gutter) clamp(22px, 4vh, 44px);
}

.scene__title {
  font-size: clamp(38px, 6vw, 108px);
  line-height: 0.95;
  transform: scaleX(calc(0.6 + var(--o) * 0.4));
  transform-origin: left;
}

.scene__summary { color: var(--dim); }

@media (max-width: 760px) {
  .scene { height: 180vh; }
  .scene__caption { grid-template-columns: minmax(0, 1fr); }
  .scene__caption .action { justify-self: start; }
}

@media (prefers-reduced-motion: reduce) {
  .scene { height: auto; }
  .scene__stage { position: static; }
}
</style>
