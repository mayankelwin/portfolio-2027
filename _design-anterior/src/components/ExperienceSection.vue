<script setup>
import { computed } from "vue";
import { useLang } from "../composables/useLang";
import { experienceStore } from "../stores/experienceStore";
import { experience as staticExperience } from "../data/translations";

const { t, lang } = useLang();

const DOT_COLORS = { accent: "var(--accent)", sage: "var(--sage)", gray: "var(--gray)" };

const list = computed(() => {
  const remote = experienceStore.items.value;
  if (remote.length) {
    return remote.map((e) => ({
      dot: DOT_COLORS[e.dot] ?? DOT_COLORS.accent,
      period: e.period?.[lang.value] ?? "",
      role: e.role?.[lang.value] ?? "",
      detail: e.detail?.[lang.value] ?? "",
    }));
  }
  return staticExperience[lang.value];
});
</script>

<template>
  <section id="experiencia" class="experience">
    <h2 class="section-title">{{ t.expTitle }}</h2>

    <div class="experience__timeline">
      <div v-for="(e, i) in list" :key="i" class="experience__item">
        <span class="experience__dot" :style="{ background: e.dot }"></span>
        <span class="experience__period">{{ e.period }}</span>
        <span class="experience__role">{{ e.role }}</span>
        <span class="experience__detail">{{ e.detail }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.experience {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: 40px clamp(32px, 6vw, 112px);
  padding: 0 0 120px;
  scroll-margin-top: 96px;
}

.experience__timeline {
  display: flex;
  flex-direction: column;
  border-left: 3px solid var(--border-dark);
  margin-left: 10px;
}

.experience__item {
  position: relative;
  padding: 0 0 40px 36px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.experience__dot {
  position: absolute;
  left: -12px;
  top: 2px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 3px solid var(--bg);
}

.experience__period {
  font-size: 14px;
  font-weight: 700;
  color: var(--accent-light);
}

.experience__role {
  font-family: var(--font-heading);
  font-size: 24px;
  line-height: 1.2;
}

.experience__detail {
  font-size: 16px;
  line-height: 1.6;
  color: var(--text-soft);
}
</style>
