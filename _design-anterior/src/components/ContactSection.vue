<script setup>
import { computed } from "vue";
import { useLang } from "../composables/useLang";
import { contactStore } from "../stores/contactStore";

const { t } = useLang();
const email = computed(() => contactStore.data.value?.email || "mayankelwin@gmail.com");
</script>

<template>
  <section id="contato" class="contact">
    <div class="contact__box">
      <div class="contact__circle"></div>
      <h2 class="contact__title">{{ t.contactTitle }}</h2>
      <p class="contact__sub">{{ t.contactSub }}</p>
      <div class="contact__actions">
        <a :href="`mailto:${email}`" class="btn-hard btn-hard--dark">{{ email }}</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  padding: 0 0 64px;
}

.contact__box {
  position: relative;
  background: var(--accent);
  color: var(--ink);
  border: var(--border-w) solid var(--ink);
  border-radius: var(--radius-2xl);
  box-shadow: 10px 10px 0 var(--cream);
  padding: clamp(40px, 6vw, 88px) clamp(24px, 5vw, 72px);
  display: flex;
  flex-direction: column;
  gap: 28px;
  overflow: hidden;
}

.contact__circle {
  position: absolute;
  right: -70px;
  bottom: -70px;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  background: var(--accent-dark);
  border: var(--border-w) solid var(--ink);
}

.contact__title {
  position: relative;
  font-weight: 400;
  font-size: clamp(36px, 5vw, 64px);
  line-height: 1.05;
  margin: 0;
  max-width: 15ch;
}

.contact__sub {
  position: relative;
  font-size: 18px;
  line-height: 1.6;
  margin: 0;
  max-width: 46ch;
  font-weight: 500;
}

.contact__actions {
  position: relative;
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.contact__actions .btn-hard--dark {
  box-shadow: 4px 4px 0 var(--cream);
}

.contact__actions .btn-hard--dark:hover {
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 var(--cream);
}

.contact__actions .btn-hard--dark:active {
  box-shadow: 1px 1px 0 var(--cream);
}
</style>
