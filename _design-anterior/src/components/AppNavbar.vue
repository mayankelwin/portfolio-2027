<script setup>
import { useLang } from "../composables/useLang";

const { lang, t, setLang } = useLang();
</script>

<template>
  <div class="nav-wrap">
    <nav class="nav-pill">
      <a href="#top" class="nav-logo">Mayan<span class="nav-logo__dot">.</span></a>

      <a href="#projetos" class="nav-link">{{ t.navProjects }}</a>
      <a href="#experiencia" class="nav-link">{{ t.navExp }}</a>

      <div class="nav-lang">
        <button
          type="button"
          class="nav-lang__btn"
          :class="{ 'is-active': lang === 'PT' }"
          @click="setLang('PT')"
        >
          PT
        </button>
        <button
          type="button"
          class="nav-lang__btn"
          :class="{ 'is-active': lang === 'EN' }"
          @click="setLang('EN')"
        >
          EN
        </button>
      </div>

      <a href="#contato" class="nav-cta">{{ t.cta }}</a>
    </nav>
  </div>
</template>

<style scoped>
.nav-wrap {
  position: sticky;
  top: 16px;
  z-index: 20;
  max-width: var(--container);
  margin: 16px auto 0;
  padding: 0 clamp(16px, 4vw, 56px);
}

.nav-pill {
  display: flex;
  align-items: center;
  gap: clamp(12px, 2.5vw, 28px);
  flex-wrap: wrap;
  padding: 10px 10px 10px 24px;
  background: var(--cream);
  color: var(--ink);
  border: var(--border-w) solid var(--ink);
  border-radius: 999px;
  box-shadow: 4px 4px 0 var(--accent);
}

.nav-logo {
  font-family: var(--font-heading);
  font-size: 20px;
  color: var(--ink);
  margin-right: auto;
  white-space: nowrap;
}

.nav-logo__dot {
  color: var(--accent-dark);
}

.nav-link {
  white-space: nowrap;
  font-weight: 700;
  color: var(--ink);
  transition: color 0.2s var(--ease);
}

.nav-link:hover {
  color: var(--accent-dark);
}

.nav-lang {
  display: flex;
  gap: 2px;
  padding: 3px;
  border-radius: 999px;
  border: 2px solid var(--ink);
}

.nav-lang__btn {
  font-size: 13px;
  font-weight: 700;
  padding: 5px 11px;
  border-radius: 999px;
  background: transparent;
  color: var(--ink);
  transition: background 0.2s var(--ease), color 0.2s var(--ease);
}

.nav-lang__btn.is-active {
  background: var(--ink);
  color: var(--cream);
}

.nav-cta {
  white-space: nowrap;
  font-weight: 700;
  font-size: 15px;
  padding: 10px 20px;
  border-radius: 999px;
  background: var(--ink);
  color: var(--cream);
  border: var(--border-w) solid var(--ink);
  transition: background 0.2s var(--ease);
}

.nav-cta:hover {
  background: var(--surface-2);
  color: var(--cream);
}

@media (max-width: 640px) {
  .nav-pill {
    justify-content: center;
    padding: 14px 18px;
  }

  .nav-logo {
    margin-right: 0;
    flex: 1 0 100%;
    text-align: center;
  }
}
</style>
