import { createRouter, createWebHistory } from "vue-router";
import LoginView from "@/views/LoginView.vue";
import ProductsView from "@/views/ProductsView.vue";
import ProductDetailView from "@/views/ProductDetailView.vue";
import ProductAddView from "@/views/ProductAddView.vue";
import ProductEditView from "@/views/ProductEditView.vue";
import { useAuth } from "@/composables/useAuth";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", redirect: "/login" },
    { path: "/login", component: LoginView },
    { path: "/products", component: ProductsView },
    { path: "/products/add", component: ProductAddView },
    { path: "/products/:id", component: ProductDetailView, name: "ProductDetail" },
    { path: "/products/:id/edit", component: ProductEditView, name: "ProductEdit" },
  ],
});

// 🔒 Guard global de navegación
router.beforeEach((to, from, next) => {
  const auth = useAuth();

  if (to.path.startsWith("/products") && !auth.isAuthenticated.value) {
    // si no está logueado, manda a login
    return next("/login");
  }

  if (to.path === "/login" && auth.isAuthenticated.value) {
    // si ya está logueado y va a login, redirige a productos
    return next("/products");
  }

  return next();
});

export default router;
