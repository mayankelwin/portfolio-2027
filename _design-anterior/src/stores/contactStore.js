import { ref } from "vue";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { db } from "../firebase";

const data = ref(null);
const loading = ref(true);
const error = ref("");

onSnapshot(
  doc(db, "settings", "contact"),
  (snap) => {
    data.value = snap.exists() ? snap.data() : null;
    loading.value = false;
  },
  (err) => {
    error.value = err.message;
    loading.value = false;
  }
);

export const contactStore = { data, loading, error };

export function saveContact(payload) {
  return setDoc(doc(db, "settings", "contact"), payload);
}
