<script setup>
import { computed } from "vue";
import { useLang } from "../composables/useLang";
import { useProjects } from "../composables/useProjects";

const { t, skillList } = useLang();
const { PROJECTS } = useProjects();
const featured = computed(() => PROJECTS.value[0]);
</script>

<template>
  <section id="top" class="hero">
    <div class="hero__copy">
      <div class="hero__badge">
        <span class="hero__badge-dot"></span>
        <span class="hero__badge-text">{{ t.available }}</span>
      </div>

      <h1 class="hero__title">
        {{ t.h1a }} <span class="hero__highlight">{{ t.h1b }}</span>
      </h1>

      <p class="hero__intro">{{ t.intro }}</p>

      <div class="hero__actions">
        <a href="#contato" class="btn-hard btn-hard--primary">{{ t.cta }}</a>
        <a href="#projetos" class="btn-hard btn-hard--ghost">{{ t.seeProjects }}</a>
      </div>

      <div class="hero__skills">
        <span v-for="s in skillList" :key="s" class="tag-pill">{{ s }}</span>
      </div>
    </div>

    <div class="hero__preview">
      <div class="hero__sticker">
        <span class="hero__sticker-title">{{ t.stickerA }}</span>
        <span class="hero__sticker-sub">ERP · SaaS</span>
      </div>

      <div class="hero__window">
        <div class="hero__window-bar">
          <span class="hero__dot hero__dot--accent"></span>
          <span class="hero__dot hero__dot--gray"></span>
          <span class="hero__dot hero__dot--sage"></span>
          <span class="hero__window-title">gestao-auto</span>
        </div>
        <div class="hero__window-image">
          <img :src="featured.src" :alt="featured.title" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 440px), 1fr));
  gap: 64px clamp(32px, 5vw, 72px);
  align-items: center;
  padding: 104px 0 120px;
}

.hero__copy {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.hero__badge {
  display: flex;
  align-items: center;
  gap: 12px;
}

.hero__badge-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--sage-light);
  box-shadow: 0 0 0 4px var(--sage-dark);
}

.hero__badge-text {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-soft);
}

.hero__title {
  font-weight: 400;
  font-size: clamp(44px, 6vw, 80px);
  line-height: 1.06;
  margin: 0 0 0 -0.028em;
  color: var(--text);
}

.hero__highlight {
  display: inline-block;
  background: var(--accent);
  color: var(--ink);
  border: var(--border-w) solid var(--ink);
  border-radius: 999px;
  padding: 0 0.28em 0.06em;
  transform: rotate(-2deg);
  box-shadow: 5px 5px 0 var(--cream);
}

.hero__intro {
  font-size: 18px;
  line-height: 1.65;
  max-width: 48ch;
  margin: 0;
  color: var(--text-muted);
}

.hero__actions {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  align-items: center;
}

.hero__skills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}

.hero__preview {
  position: relative;
  padding: 24px 24px 32px 0;
}

.hero__sticker {
  position: absolute;
  right: -8px;
  top: -20px;
  z-index: 2;
  width: 124px;
  height: 124px;
  border-radius: 50%;
  background: var(--sage);
  color: var(--sage-cream);
  border: var(--border-w) solid var(--ink);
  display: grid;
  place-content: center;
  text-align: center;
  transform: rotate(10deg);
  box-shadow: 4px 4px 0 var(--ink);
}

.hero__sticker-title {
  font-family: var(--font-heading);
  font-size: 22px;
  line-height: 1.1;
}

.hero__sticker-sub {
  display: block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  margin-top: 4px;
}

.hero__window {
  border: var(--border-w) solid var(--ink);
  border-radius: var(--radius-xl);
  background: var(--cream);
  box-shadow: 10px 10px 0 var(--accent);
  overflow: hidden;
  transform: rotate(-1.5deg);
}

.hero__window-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-bottom: var(--border-w) solid var(--ink);
  color: var(--ink);
}

.hero__dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid var(--ink);
}

.hero__dot--accent {
  background: var(--accent);
}

.hero__dot--gray {
  background: var(--gray);
}

.hero__dot--sage {
  background: var(--sage);
}

.hero__window-title {
  margin-left: 12px;
  font-size: 13px;
  font-weight: 700;
}

.hero__window-image {
  aspect-ratio: 16 / 10;
  background: var(--placeholder);
}

.hero__window-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (max-width: 640px) {
  .hero {
    padding: 72px 0 88px;
  }

  .hero__preview {
    padding: 24px 0 32px;
  }
}
</style>
