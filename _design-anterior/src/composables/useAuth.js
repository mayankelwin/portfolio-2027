import { ref } from "vue";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "../firebase";

// undefined = auth state not resolved yet, null = signed out, object = signed in
const user = ref(undefined);

onAuthStateChanged(auth, (u) => {
  user.value = u;
});

function mapError(code) {
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "E-mail ou senha inválidos.";
    case "auth/too-many-requests":
      return "Muitas tentativas. Tente novamente em alguns minutos.";
    case "auth/invalid-email":
      return "E-mail inválido.";
    default:
      return "Não foi possível entrar. Tente novamente.";
  }
}

export function useAuth() {
  const error = ref("");
  const loading = ref(false);

  async function login(email, password) {
    error.value = "";
    loading.value = true;
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (e) {
      error.value = mapError(e.code);
      throw e;
    } finally {
      loading.value = false;
    }
  }

  async function logout() {
    await signOut(auth);
  }

  return { user, error, loading, login, logout };
}
