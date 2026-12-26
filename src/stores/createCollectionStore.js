import { ref } from "vue";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../firebase";

export function createCollectionStore(name, orderByField) {
  const items = ref([]);
  const loading = ref(true);
  const error = ref("");

  const colRef = collection(db, name);
  const q = orderByField ? query(colRef, orderBy(orderByField)) : colRef;

  onSnapshot(
    q,
    (snap) => {
      items.value = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      loading.value = false;
    },
    (err) => {
      error.value = err.message;
      loading.value = false;
    }
  );

  return { items, loading, error };
}
