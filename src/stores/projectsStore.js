import { doc, setDoc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";
import { createCollectionStore } from "./createCollectionStore";

export const projectsStore = createCollectionStore("projects");

export function saveProject(id, data) {
  return setDoc(doc(db, "projects", id), data);
}

export function deleteProject(id) {
  return deleteDoc(doc(db, "projects", id));
}
