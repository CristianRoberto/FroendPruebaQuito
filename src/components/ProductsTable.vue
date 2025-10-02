<template>
  <div class="table-container">
    <p v-if="loading" class="loading"> Cargando productos...</p>
    <p v-if="error" class="error"> {{ error }}</p>

    <table v-if="!loading && !error" class="products-table">
      <thead>
        <tr>
          <th>Imagen</th>
          <th>Título</th>
          <th>Categoría</th>
          <th>Precio</th>
          <th>Rating</th>
          <th>Stock</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="prod in products" :key="prod.id">
          <td><img :src="prod.thumbnail" width="50" /></td>
          <td>{{ prod.title }}</td>
          <td>{{ prod.category }}</td>
          <td>${{ prod.price }}</td>
          <td>{{ prod.rating }}</td>
          <td>{{ prod.stock }}</td>
          <td class="actions">
            <button class="btn view" @click="$router.push(`/products/${prod.id}`)">Ver</button>
            <button class="btn edit" @click="$router.push(`/products/${prod.id}/edit`)">Editar</button>
            <button class="btn delete" @click="onDelete(prod.id)">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>

    <div class="pagination">
      <button :disabled="page===1" @click="page--">⬅️ Anterior</button>
      <span>Página {{ page }} de {{ totalPages }}</span>
      <button :disabled="page===totalPages" @click="page++">Siguiente ➡️</button>
    </div>
  </div>
</template>

<style scoped>
.table-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

.loading,
.error {
  text-align: center;
  font-size: 16px;
  margin: 15px 0;
}

.error {
  color: #b91c1c;
}

/* Estilos de la tabla */
.products-table {
  width: 100%;
  border-collapse: collapse;
  margin: 20px 0;
  font-size: 15px;
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.products-table th,
.products-table td {
  padding: 14px 12px;
  border-bottom: 1px solid #e5e7eb;
  text-align: center;
}

.products-table th {
  background: #4c8cb4;
  color: #fff;
  font-weight: 600;
  text-transform: uppercase;
  font-size: 13px;
}

.products-table tbody tr:hover {
  background: #f8fafc;
}

/* Botones de acción */
.actions {
  display: flex;
  gap: 8px;
  justify-content: center;
}

.btn {
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
  transition: background 0.3s, transform 0.1s;
}

.btn.view {
  background: #4c8cb4;
  color: #fff;
}
.btn.view:hover {
  background: #357a9e;
}

.btn.edit {
  background: #74ab3c;
  color: #fff;
}
.btn.edit:hover {
  background: #5a872f;
}

.btn.delete {
  background: #b91c1c;
  color: #fff;
}
.btn.delete:hover {
  background: #dc2626;
}

/* Paginación */
.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: center;
  gap: 14px;
  align-items: center;
  font-weight: 500;
}

.pagination button {
  background: #4c8cb4;
  color: #fff;
  border: none;
  padding: 6px 16px;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.3s;
}

.pagination button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.pagination button:hover:not(:disabled) {
  background: #357a9e;
}
</style>










<script setup lang="ts">
import { ref, watchEffect } from "vue";
import { apiFetch } from "@/services/api";

const products = ref<any[]>([]);
const loading = ref(false);
const error = ref("");
const page = ref(1);
const limit = 10;
const totalPages = ref(1);

async function fetchProducts() {
  loading.value = true;
  try {
    const skip = (page.value - 1) * limit;
    const data = await apiFetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
    products.value = data.products;
    totalPages.value = Math.ceil(data.total / limit);
  } catch (e: any) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
}

async function onDelete(id: number) {
  if (!confirm("¿Eliminar producto?")) return;
  await apiFetch(`https://dummyjson.com/products/${id}`, { method: "DELETE" });
  fetchProducts();
}

watchEffect(fetchProducts);
</script>
