<template>
  <div class="form-container">
    <h2>{{ isEdit ? " Editar Producto" : " Crear Producto" }}</h2>

    <form @submit.prevent="onSubmit" class="product-form">
      <div class="form-group">
        <label for="title">Título</label>
        <input id="title" v-model="form.title" placeholder="Ej: iPhone 15" required />
      </div>

      <div class="form-group">
        <label for="description">Descripción</label>
        <textarea
          id="description"
          v-model="form.description"
          placeholder="Breve descripción del producto"
          required
        ></textarea>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label for="price">Precio ($)</label>
          <input
            id="price"
            type="number"
            v-model.number="form.price"
            min="0"
            step="0.01"
            required
          />
        </div>

        <div class="form-group">
          <label for="stock">Stock</label>
          <input
            id="stock"
            type="number"
            v-model.number="form.stock"
            min="0"
            required
          />
        </div>
      </div>

      <div class="form-group">
        <label for="category">Categoría</label>
        <input id="category" v-model="form.category" placeholder="Ej: smartphones" required />
      </div>

      <button type="submit" :disabled="loading" class="submit-btn">
        {{ loading ? "Guardando..." : (isEdit ? "Actualizar" : "Guardar") }}
      </button>

      <p v-if="message" class="message">{{ message }}</p>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { apiFetch } from "@/services/api";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();
const isEdit = route.name === "ProductEdit";

const form = reactive({
  title: "",
  description: "",
  price: 0,
  category: "",
  stock: 0,
});
const loading = ref(false);
const message = ref("");

async function loadProduct() {
  if (isEdit) {
    const data = await apiFetch(`https://dummyjson.com/products/${route.params.id}`);
    Object.assign(form, data);
  }
}
loadProduct();

async function onSubmit() {
  loading.value = true;
  try {
    const url = isEdit
      ? `https://dummyjson.com/products/${route.params.id}`
      : "https://dummyjson.com/products/add";

    const method = isEdit ? "PUT" : "POST";
    const data = await apiFetch(url, { method, body: JSON.stringify(form) });

    message.value = `✅ Producto ${isEdit ? "actualizado" : "creado"} con éxito`;
    setTimeout(() => router.push("/products"), 1000);
  } catch (e: any) {
    message.value = "⚠️ " + e.message;
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.form-container {
  max-width: 600px;
  margin: 40px auto;
  background: #fff;
  padding: 25px 30px;
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.1);
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}

h2 {
  margin-bottom: 20px;
  color: #333;
  text-align: center;
}

/* Layout del formulario */
.product-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  margin-bottom: 6px;
  font-size: 14px;
  font-weight: 500;
  color: #444;
}

input,
textarea {
  padding: 10px 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  outline: none;
  transition: border 0.2s, box-shadow 0.2s;
}

input:focus,
textarea:focus {
  border-color: #4c8cb4;
  box-shadow: 0 0 0 3px rgba(76, 140, 180, 0.15);
}

textarea {
  min-height: 80px;
  resize: vertical;
}

.form-row {
  display: flex;
  gap: 16px;
}

/* Botón */
.submit-btn {
  padding: 12px;
  background: #4c8cb4;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.3s, transform 0.1s;
}

.submit-btn:hover:not(:disabled) {
  background: #357a9e;
  transform: translateY(-1px);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

/* Mensajes */
.message {
  margin-top: 10px;
  font-size: 14px;
  text-align: center;
  color: #065f46;
}
</style>
