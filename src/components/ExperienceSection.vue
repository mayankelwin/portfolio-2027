<script setup>
import { computed } from "vue";
import { useLang } from "../composables/useLang";
import { experienceStore } from "../stores/experienceStore";
import { experience as staticExperience } from "../data/translations";
import { vReveal } from "../directives/motion";
import portrait from "../assets/mayan.webp";

const { t, lang, skillList } = useLang();

const list = computed(() => {
  const remote = experienceStore.items.value;
  if (!remote.length) return staticExperience[lang.value];
  return remote.map((e) => ({
    period: e.period?.[lang.value] ?? "",
    role: e.role?.[lang.value] ?? "",
    detail: e.detail?.[lang.value] ?? "",
  }));
});
</script>

<template>
  <section id="experiencia" class="section exp">
    <div class="exp__side">
      <h2 v-reveal class="section-title">{{ t.expTitle }}</h2>
      <p v-reveal class="exp__intro">{{ t.expIntro }}</p>
      <p v-reveal class="exp__skills">{{ skillList.join(", ") }}</p>
      <img v-reveal :src="portrait" alt="Mayan Kelwin" class="exp__photo" width="760" height="950" loading="lazy" decoding="async" />
    </div>

    <div>
      <div v-for="(e, i) in list" :key="i" v-reveal class="exp__item">
        <h3 class="exp__role">{{ e.role }}</h3>
        <p class="exp__detail">{{ e.detail }}</p>
        <p v-if="e.period" class="exp__detail">{{ e.period }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.exp {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 48px clamp(32px, 6vw, 112px);
}

/* A coluna da foto acompanha a leitura da lista ao lado. */
.exp__side {
  position: sticky;
  top: calc(var(--nav-h) + 24px);
  align-self: start;
}

.exp__photo {
  width: min(100%, 460px);
  height: auto;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  margin-top: clamp(32px, 5vh, 48px);
  border-radius: 2px;
}

.exp__intro {
  margin-top: 24px;
  max-width: 36ch;
  font-size: clamp(19px, 1.5vw, 23px);
  line-height: 1.4;
}

.exp__skills {
  margin-top: 16px;
  max-width: 36ch;
  color: var(--dim);
}

.exp__item + .exp__item { margin-top: clamp(40px, 7vh, 72px); }

.exp__role {
  font-size: clamp(23px, 2.3vw, 36px);
  line-height: 1.15;
  text-wrap: wrap;
  margin-bottom: 14px;
}

.exp__detail {
  max-width: 52ch;
  color: var(--dim);
}

@media (max-width: 760px) {
  .exp { grid-template-columns: minmax(0, 1fr); }
  .exp__side { position: static; }
  .exp__photo { width: min(100%, 340px); }
}
</style>
