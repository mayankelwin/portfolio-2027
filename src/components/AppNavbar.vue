<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useLang } from "../composables/useLang";

const { lang, t, setLang } = useLang();
const scrolled = ref(false);
const onScroll = () => (scrolled.value = window.scrollY > window.innerHeight * 0.6);

onMounted(() => {
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
});
onUnmounted(() => window.removeEventListener("scroll", onScroll));
</script>

<template>
  <header class="nav" :class="{ 'nav--solid': scrolled }">
    <a href="#top" class="nav__logo">Mayan Kelwin</a>

    <nav class="nav__links">
      <a href="#projetos">{{ t.navProjects }}</a>
      <a href="#experiencia">{{ t.navExp }}</a>
      <a href="#contato" class="nav__cta">{{ t.cta }}</a>
    </nav>

    <div class="nav__lang">
      <button
        v-for="l in ['PT', 'EN']"
        :key="l"
        type="button"
        :aria-pressed="lang === l"
        @click="setLang(l)"
      >
        {{ l }}
      </button>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  inset: 0 0 auto;
  z-index: 20;
  height: var(--nav-h);
  padding: 0 var(--gutter);
  display: flex;
  align-items: center;
  gap: clamp(16px, 3vw, 40px);
  font-size: 15px;
}

.nav::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--bg);
  opacity: 0;
  transition: opacity 0.5s ease;
}

.nav--solid::before { opacity: 1; }

.nav__logo {
  font-weight: 600;
  font-stretch: 112%;
  letter-spacing: -0.01em;
  margin-right: auto;
  white-space: nowrap;
}

/* Na abertura o nome já ocupa a tela; o logo aparece quando ela sai. */
.nav__logo {
  transition: opacity 0.5s ease, visibility 0.5s;
}

.nav:not(.nav--solid) .nav__logo {
  opacity: 0;
  visibility: hidden;
}

.nav__links {
  display: flex;
  gap: clamp(14px, 2.4vw, 36px);
}

.nav__links a {
  padding: 10px 0;
  color: var(--dim);
  white-space: nowrap;
}

.nav__links a:hover { color: var(--fg); }

.nav__lang { display: flex; }

.nav__lang button {
  padding: 10px 6px;
  color: var(--dim);
}

.nav__lang button[aria-pressed="true"] {
  color: var(--fg);
  font-weight: 600;
}

@media (max-width: 760px) {
  .nav { font-size: 14px; gap: 12px; }
  .nav__cta { display: none; }
}

@media (max-width: 400px) {
  .nav { font-size: 13px; }
}
</style>
