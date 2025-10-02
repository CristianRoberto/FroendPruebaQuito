<template>
  <div class="products-page">
    <!-- Encabezado -->
    <header class="header">
      <div class="welcome">
        Hola Bienvenido,
        <strong>{{ auth.state.user?.firstName }} {{ auth.state.user?.lastName }}</strong>
      </div>
      <button @click="onLogout" class="logout-btn">Cerrar sesión</button>
    </header>

    <!-- Título + Crear producto -->
    <div class="products-header">
      <h2> Productos</h2>
      <router-link to="/products/add" class="add-btn"> Crear Producto</router-link>
    </div>

    <!-- Tabla -->
    <ProductsTable />
  </div>
</template>

<script setup lang="ts">
import { useAuth } from "@/composables/useAuth";
import { useRouter } from "vue-router";
import ProductsTable from "@/components/ProductsTable.vue";

const auth = useAuth();
const router = useRouter();

function onLogout() {
  auth.logout();
  router.push("/login");
}
</script>

<style scoped>
/* Layout principal */
.products-page {
  max-width: 1200px;
  margin: 40px auto;
  padding: 20px;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}

/* Encabezado */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #4c8cb4;
  color: #fff;
  padding: 12px 20px;
  border-radius: 8px;
  margin-bottom: 25px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
}

.welcome {
  font-size: 16px;
}

.logout-btn {
  background: #b91c1c;
  color: #fff;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.3s, transform 0.1s;
}
.logout-btn:hover {
  background: #dc2626;
  transform: translateY(-1px);
}

/* Encabezado de productos */
.products-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.products-header h2 {
  margin: 0;
  color: #333;
}

/* Botón de agregar */
.add-btn {
  background: #74ab3c;
  color: #fff;
  padding: 8px 14px;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 500;
  transition: background 0.3s, transform 0.1s;
}
.add-btn:hover {
  background: #5a872f;
  transform: translateY(-1px);
}
</style>
