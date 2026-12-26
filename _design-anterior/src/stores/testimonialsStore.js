import { collection, addDoc, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";
import { createCollectionStore } from "./createCollectionStore";

export const testimonialsStore = createCollectionStore("testimonials", "order");

export function addTestimonial(data) {
  return addDoc(collection(db, "testimonials"), data);
}

export function updateTestimonial(id, data) {
  return updateDoc(doc(db, "testimonials", id), data);
}

export function removeTestimonial(id) {
  return deleteDoc(doc(db, "testimonials", id));
}
