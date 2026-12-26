<script setup>
import { computed } from "vue";
import { useLang } from "../composables/useLang";
import { testimonialsStore } from "../stores/testimonialsStore";
import { vReveal } from "../directives/motion";

const { t, lang } = useLang();

const list = computed(() =>
  testimonialsStore.items.value.map((q) => ({
    text: q.text?.[lang.value] ?? "",
    name: q.name?.[lang.value] ?? "",
    role: q.role?.[lang.value] ?? "",
  }))
);
</script>

<template>
  <!-- Só aparece quando houver depoimentos reais cadastrados no /admin. -->
  <section v-if="list.length" class="section">
    <h2 v-reveal class="section-title">{{ t.testiTitle }}</h2>
    <div class="quotes">
      <figure v-for="(q, i) in list" :key="i" v-reveal>
        <blockquote>{{ q.text }}</blockquote>
        <figcaption>{{ q.name }}<br />{{ q.role }}</figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.quotes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 360px), 1fr));
  gap: 56px clamp(32px, 6vw, 112px);
  margin-top: clamp(36px, 7vh, 72px);
}

blockquote {
  font-size: clamp(21px, 2vw, 30px);
  line-height: 1.35;
  letter-spacing: -0.015em;
}

figcaption {
  margin-top: 20px;
  color: var(--dim);
}
</style>
