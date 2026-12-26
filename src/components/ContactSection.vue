<script setup>
import { computed } from "vue";
import { useLang } from "../composables/useLang";
import { contactStore } from "../stores/contactStore";
import { vReveal } from "../directives/motion";

const { t } = useLang();
const email = computed(() => contactStore.data.value?.email || "mayankelwin@gmail.com");
const socials = computed(() => contactStore.data.value?.socials ?? []);
const year = new Date().getFullYear();
</script>

<template>
  <section id="contato" class="contact">
    <div class="contact__body">
      <h2 v-reveal class="contact__title">{{ t.contactTitle }}</h2>
      <p v-reveal class="contact__sub">{{ t.available }}. {{ t.contactSub }}</p>
      <a v-reveal :href="`mailto:${email}`" class="action contact__mail">{{ email }}</a>
    </div>

    <footer class="contact__foot">
      <span>© {{ year }} Mayan Kelwin</span>
      <a v-for="s in socials" :key="s.label" :href="s.href" target="_blank" rel="noopener">{{ s.label }}</a>
      <a href="#top" class="contact__top">{{ t.top }}</a>
    </footer>
  </section>
</template>

<style scoped>
.contact {
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  padding: calc(var(--nav-h) + 48px) var(--gutter) 0;
}

.contact__body {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
}

.contact__title {
  max-width: 15ch;
  font-size: clamp(40px, 7vw, 128px);
  letter-spacing: -0.04em;
}

.contact__sub {
  margin: clamp(24px, 4vh, 40px) 0 clamp(20px, 4vh, 40px);
  max-width: 48ch;
  color: var(--dim);
}

.contact__mail { font-size: clamp(20px, 2.4vw, 36px); }

.contact__foot {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 32px;
  padding: 32px 0;
  font-size: 15px;
  color: var(--dim);
}

.contact__foot a:hover { color: var(--fg); }
.contact__top { margin-left: auto; }
</style>
