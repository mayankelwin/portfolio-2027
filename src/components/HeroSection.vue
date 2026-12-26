<script setup>
import { useLang } from "../composables/useLang";
import HeroName from "./HeroName.vue";

const { t } = useLang();
</script>

<template>
  <section id="top" class="hero lit">
    <HeroName class="hero__name" />

    <ul class="hero__meta">
      <li>{{ t.role }}</li>
      <li>{{ t.years }}</li>
      <li class="hero__available">{{ t.available }}</li>
    </ul>

    <div class="hero__foot">
      <h1 class="hero__title">{{ t.h1a }} {{ t.h1b }}</h1>
      <div class="hero__side">
        <p class="hero__intro">{{ t.intro }}</p>
        <div class="hero__actions">
          <a href="#projetos" class="action">{{ t.seeProjects }}</a>
          <a href="#contato" class="action">{{ t.cta }}</a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  padding: calc(var(--nav-h) + clamp(8px, 2vh, 24px)) var(--gutter) clamp(56px, 10vh, 120px);
}

.hero__meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 32px;
  margin-top: clamp(16px, 2.6vh, 28px);
  padding-top: 14px;
  border-top: 1px solid var(--line);
  color: var(--dim);
  font-size: 15px;
}

.hero__available::before {
  content: "";
  display: inline-block;
  width: 7px;
  height: 7px;
  margin-right: 10px;
  border-radius: 50%;
  background: #3fae6a;
  vertical-align: 0.1em;
}

.hero__foot {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  align-items: end;
  gap: 32px clamp(32px, 6vw, 112px);
  padding-top: clamp(36px, 6vh, 72px);
}

.hero__meta, .hero__foot > * { animation: rise 1.2s var(--ease) 0.9s backwards; }
.hero__foot > :nth-child(1) { animation-delay: 1s; }
.hero__foot > :nth-child(2) { animation-delay: 1.1s; }

@keyframes rise {
  from { opacity: 0; transform: translateY(18px); }
}

.hero__title {
  max-width: 15ch;
  font-size: clamp(38px, 6vw, 112px);
  font-stretch: 104%;
  line-height: 1.02;
}

.hero__intro {
  max-width: 46ch;
  color: var(--dim);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 32px;
  margin-top: 28px;
}

@media (max-width: 1000px) {
  .hero__foot { grid-template-columns: minmax(0, 1fr); }
}
</style>
