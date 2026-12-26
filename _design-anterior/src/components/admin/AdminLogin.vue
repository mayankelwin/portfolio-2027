<script setup>
import { ref } from "vue";
import { useAuth } from "../../composables/useAuth";

const { error, loading, login } = useAuth();
const email = ref("");
const password = ref("");

async function onSubmit() {
  try {
    await login(email.value, password.value);
  } catch {
    // error already set by useAuth
  }
}
</script>

<template>
  <div class="login-wrap">
    <form class="login-card" @submit.prevent="onSubmit">
      <span class="login-logo">Mayan<span class="login-logo__dot">.</span></span>
      <h1 class="login-title">Painel administrativo</h1>
      <p class="login-sub">Entre com sua conta para gerenciar o conteúdo do site.</p>

      <label class="admin-field">
        <span class="admin-label">E-mail</span>
        <input v-model="email" type="email" class="admin-input" required autocomplete="username" />
      </label>

      <label class="admin-field">
        <span class="admin-label">Senha</span>
        <input
          v-model="password"
          type="password"
          class="admin-input"
          required
          autocomplete="current-password"
        />
      </label>

      <p v-if="error" class="admin-error">{{ error }}</p>

      <button type="submit" class="admin-btn login-submit" :disabled="loading">
        {{ loading ? "Entrando…" : "Entrar" }}
      </button>

      <a href="/" class="login-back">← Voltar ao site</a>
    </form>
  </div>
</template>

<style scoped>
.login-wrap {
  flex: 1;
  display: grid;
  place-items: center;
  padding: 24px;
}

.login-card {
  width: 100%;
  max-width: 380px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  background: var(--cream);
  color: var(--ink);
  border: var(--border-w) solid var(--ink);
  border-radius: var(--radius-xl);
  box-shadow: 10px 10px 0 var(--accent);
  padding: 40px 32px;
}

.login-logo {
  font-family: var(--font-heading);
  font-size: 22px;
}

.login-logo__dot {
  color: var(--accent-dark);
}

.login-title {
  font-family: var(--font-heading);
  font-weight: 400;
  font-size: 26px;
  margin: 0;
}

.login-sub {
  font-size: 14.5px;
  color: #33373c;
  margin: -8px 0 4px;
}

.login-submit {
  width: 100%;
  margin-top: 4px;
}

.login-back {
  align-self: center;
  font-size: 13.5px;
  font-weight: 600;
  color: #4f555c;
}
</style>
