<script setup>
import { computed } from "vue";
import { useLang } from "../composables/useLang";
import { testimonialsStore } from "../stores/testimonialsStore";
import { testimonials as staticTestimonials } from "../data/translations";

const { t, lang } = useLang();

const TINT_COLORS = { accent: "var(--accent)", gray: "var(--gray)" };

const list = computed(() => {
  const remote = testimonialsStore.items.value;
  if (remote.length) {
    return remote.map((q) => ({
      tint: TINT_COLORS[q.tint] ?? TINT_COLORS.accent,
      text: q.text?.[lang.value] ?? "",
      name: q.name?.[lang.value] ?? "",
      role: q.role?.[lang.value] ?? "",
    }));
  }
  return staticTestimonials[lang.value];
});
</script>

<template>
  <section class="testimonials">
    <h2 class="section-title">{{ t.testiTitle }}</h2>

    <div class="testimonials__grid">
      <figure v-for="(q, i) in list" :key="i" class="testimonial">
        <div class="testimonial__bubble">
          <blockquote class="testimonial__quote">{{ q.text }}</blockquote>
          <span class="testimonial__tail"></span>
        </div>
        <figcaption class="testimonial__caption">
          <div class="testimonial__avatar" :style="{ background: q.tint }"></div>
          <div class="testimonial__who">
            <span class="testimonial__name">{{ q.name }}</span>
            <span class="testimonial__role">{{ q.role }}</span>
          </div>
        </figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.testimonials {
  padding: 0 0 120px;
}

.testimonials .section-title {
  margin-bottom: 56px;
}

.testimonials__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr));
  gap: 48px clamp(28px, 4vw, 56px);
}

.testimonial {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.testimonial__bubble {
  position: relative;
  padding: 28px 32px;
  border: var(--border-w) solid var(--ink);
  border-radius: var(--radius-xl);
  background: var(--cream);
  color: var(--ink);
  box-shadow: 6px 6px 0 var(--sage);
}

.testimonial__quote {
  margin: 0;
  font-size: 19px;
  line-height: 1.55;
  font-weight: 500;
}

.testimonial__tail {
  position: absolute;
  left: 36px;
  bottom: -14px;
  width: 22px;
  height: 22px;
  background: var(--cream);
  border-right: var(--border-w) solid var(--ink);
  border-bottom: var(--border-w) solid var(--ink);
  transform: rotate(45deg);
}

.testimonial__caption {
  display: flex;
  gap: 14px;
  align-items: center;
  padding-left: 20px;
}

.testimonial__avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: var(--border-w) solid var(--cream);
  flex: none;
}

.testimonial__who {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.testimonial__name {
  font-weight: 700;
  font-size: 16px;
}

.testimonial__role {
  font-size: 14px;
  color: var(--text-soft);
}
</style>
