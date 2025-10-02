import { reactive, computed } from "vue";

type User = {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  token: string;
};

type AuthState = {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
};

const state = reactive<AuthState>({
  user: JSON.parse(localStorage.getItem("user") || "null"),
  token: localStorage.getItem("token"),
  loading: false,
  error: null,
});

export function useAuth() {
  const isAuthenticated = computed(() => !!state.token);

async function login(username: string, password: string) {
  state.loading = true;
  state.error = null;
  try {
    const res = await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    if (!res.ok) throw new Error("Credenciales incorrectas");

    const data = await res.json();
    state.user = data;
    state.token = data.token;

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data));

    return data; // ✅ devolvemos el usuario
  } catch (e: any) {
    state.error = e.message;
    throw e;
  } finally {
    state.loading = false;
  }
}



  function logout() {
    state.user = null;
    state.token = null;
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  }

  return { state, isAuthenticated, login, logout };
}
