<script setup>
import { computed } from "vue";
import { useLang } from "../composables/useLang";
import { contactStore } from "../stores/contactStore";

const { t } = useLang();
const year = new Date().getFullYear();
const socials = computed(() => contactStore.data.value?.socials ?? []);
</script>

<template>
  <footer class="footer page">
    <span>© {{ year }} Mayan Kelwin Bispo da Silva</span>

    <div v-if="socials.length" class="footer__socials">
      <a v-for="s in socials" :key="s.label" :href="s.href" target="_blank" rel="noopener">
        {{ s.label }}
      </a>
    </div>

    <a href="#top" class="footer__top">{{ t.top }} ↑</a>
  </footer>
</template>

<style scoped>
.footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding: 24px 0 48px;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-dim);
}

.footer__socials {
  display: flex;
  gap: 20px;
}

.footer__socials a {
  color: var(--text-muted);
}

.footer__socials a:hover {
  color: var(--text);
}

.footer__top {
  color: var(--text-muted);
}

.footer__top:hover {
  color: var(--text);
}

@media (max-width: 480px) {
  .footer {
    justify-content: center;
    text-align: center;
  }
}
</style>
