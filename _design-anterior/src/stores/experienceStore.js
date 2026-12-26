import { collection, addDoc, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";
import { createCollectionStore } from "./createCollectionStore";

export const experienceStore = createCollectionStore("experience", "order");

export function addExperience(data) {
  return addDoc(collection(db, "experience"), data);
}

export function updateExperience(id, data) {
  return updateDoc(doc(db, "experience", id), data);
}

export function removeExperience(id) {
  return deleteDoc(doc(db, "experience", id));
}
