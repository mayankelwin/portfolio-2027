import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", name: "portfolio", component: () => import("./views/PortfolioView.vue") },
    { path: "/admin", name: "admin", component: () => import("./views/AdminView.vue") },
  ],
});

export default router;
