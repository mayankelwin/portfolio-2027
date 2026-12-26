import { ref } from "vue";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { db } from "../firebase";

const data = ref(null);
const loading = ref(true);
const error = ref("");

onSnapshot(
  doc(db, "settings", "phrases"),
  (snap) => {
    data.value = snap.exists() ? snap.data() : null;
    loading.value = false;
  },
  (err) => {
    error.value = err.message;
    loading.value = false;
  }
);

export const phrasesStore = { data, loading, error };

export function savePhrases(payload) {
  return setDoc(doc(db, "settings", "phrases"), payload);
}
