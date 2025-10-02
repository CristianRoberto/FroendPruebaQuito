<template>
  <section class="login-container">
    <div class="login-card">
      <h2>Iniciar sesión</h2>

      <form @submit.prevent="onSubmit" class="login-form">
        <div class="input-group">
          <label for="username">Usuario</label>
          <input
            id="username"
            v-model="username"
            placeholder="Usuario"
            autocomplete="username"
          />
        </div>

        <div class="input-group">
          <label for="password">Contraseña</label>
          <input
            id="password"
            v-model="password"
            type="password"
            placeholder="Contraseña"
          />
        </div>

        <button type="submit" :disabled="auth.state.loading">
          {{ auth.state.loading ? "Ingresando..." : "Ingresar" }}
        </button>

        <p v-if="auth.state.error" class="error"> {{ auth.state.error }}</p>
      </form>

      <p v-if="auth.state.user" class="welcome">
        Bienvenido,
        <strong>{{ auth.state.user.firstName }} {{ auth.state.user.lastName }}</strong>
        🎉
        <br>Refrescar Pantalla
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useAuth } from "@/composables/useAuth";

const auth = useAuth();

const username = ref("kminchelle");
const password = ref("0lelplR");

async function onSubmit() {
  try {
    await auth.login(username.value, password.value);
    // El router guard se encarga de redirigir
  } catch (e) {
    console.error("Error al iniciar sesión", e);
  }
}
</script>

<style scoped>
/* Fondo */
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}

/* Tarjeta */
.login-card {
  background: #fff;
  padding: 40px 30px;
  border-radius: 5px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  width: 100%;
  max-width: 380px;
  text-align: center;
  animation: fadeIn 0.8s ease-in-out;
}

/* Título */
.login-card h2 {
  margin-bottom: 20px;
  color: #333;
}

/* Inputs */
.login-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.input-group {
  display: flex;
  flex-direction: column;
  text-align: left;
}

.input-group label {
  font-size: 14px;
  color: #444;
  margin-bottom: 4px;
}

input {
  padding: 10px 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  outline: none;
  transition: border 0.2s, box-shadow 0.2s;
}

input:focus {
  border-color: #4c8cb4;
  box-shadow: 0 0 0 3px rgba(76, 140, 180, 0.2);
}

/* Botón */
button {
  padding: 12px;
  background: #4c8cb4;
  color: #fff;
  font-size: 15px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.3s, transform 0.1s;
}

button:hover:not(:disabled) {
  background: #3a6e91;
  transform: translateY(-1px);
}

button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

/* Mensajes */
.error {
  margin-top: 8px;
  color: #b91c1c;
  font-size: 14px;
}

.welcome {
  margin-top: 20px;
  font-size: 15px;
  color: #065f46;
}

/* Animación */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
