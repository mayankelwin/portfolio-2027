<script setup>
import "../style-admin.css";
import { useAuth } from "../composables/useAuth";
import AdminLogin from "../components/admin/AdminLogin.vue";
import AdminDashboard from "../components/admin/AdminDashboard.vue";

const { user } = useAuth();
</script>

<template>
  <div class="admin-page">
    <AdminLogin v-if="user === null" />
    <AdminDashboard v-else-if="user" />
    <div v-else class="admin-loading">Carregando…</div>
  </div>
</template>
