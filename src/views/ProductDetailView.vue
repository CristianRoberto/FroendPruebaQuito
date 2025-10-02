<template>
  <div class="product-detail">
    <!-- Loader -->
    <p v-if="loading" class="loading">⏳ Cargando...</p>
    <p v-if="error" class="error">⚠️ {{ error }}</p>

    <!-- Contenido -->
    <div v-if="product" class="card">
      <h2>{{ product.title }}</h2>

      <!-- Imagen principal -->
      <div class="main-image">
        <img :src="product.thumbnail" :alt="product.title" />
      </div>

      <!-- Galería -->
      <div class="gallery">
        <img
          v-for="(img, i) in product.images"
          :key="i"
          :src="img"
          :alt="`imagen-${i}`"
        />
      </div>

      <!-- Descripción -->
      <p class="description">{{ product.description }}</p>

      <!-- Info -->
      <div class="info">
        <p><strong>💲 Precio:</strong> ${{ product.price }}</p>
        <p><strong>⭐ Rating:</strong> {{ product.rating }}</p>
        <p><strong>📦 Stock:</strong> {{ product.stock }}</p>
      </div>

      <!-- Botón volver -->
      <button @click="$router.push('/products')" class="back-btn">⬅️ Volver</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { apiFetch } from "@/services/api";

const route = useRoute();
const product = ref<any>(null);
const loading = ref(false);
const error = ref("");

onMounted(async () => {
  loading.value = true;
  try {
    product.value = await apiFetch(
      `https://dummyjson.com/products/${route.params.id}`
    );
  } catch (e: any) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.product-detail {
  max-width: 800px;
  margin: 40px auto;
  padding: 20px;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}

.loading {
  text-align: center;
  font-size: 18px;
}

.error {
  color: #b91c1c;
  text-align: center;
  font-weight: 500;
}

/* Card */
.card {
  background: #fff;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  text-align: center;
  animation: fadeIn 0.6s ease-in-out;
}

/* Imagen principal */
.main-image img {
  width: 250px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  margin-bottom: 20px;
}

/* Galería */
.gallery {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.gallery img {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 6px;
  border: 2px solid transparent;
  cursor: pointer;
  transition: border 0.3s;
}

.gallery img:hover {
  border: 2px solid #4c8cb4;
}

/* Descripción */
.description {
  font-size: 15px;
  color: #444;
  margin: 15px 0;
}

/* Info */
.info {
  text-align: left;
  margin: 20px 0;
  font-size: 16px;
  line-height: 1.6;
}

/* Botón volver */
.back-btn {
  background: #4c8cb4;
  color: #fff;
  border: none;
  padding: 10px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.3s, transform 0.1s;
}

.back-btn:hover {
  background: #357a9e;
  transform: translateY(-1px);
}

/* Animación */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
