import { PROJECTS as STATIC_PROJECTS } from "../data/projects";

const fileName = (path) => path.split("/").pop().replace(/\.\w+$/, "");

// Capa: src/assets/projects/<id>.<ext>, ligada ao projeto pelo nome.
const covers = import.meta.glob("../assets/projects/*.{png,jpg,jpeg,webp,avif}", {
  eager: true,
  query: "?url",
  import: "default",
});
const byId = Object.fromEntries(Object.entries(covers).map(([path, url]) => [fileName(path), url]));

// Galeria: src/assets/projects/<id>/<nome>.<ext>, em ordem alfabética (use 01-, 02-…).
const shots = import.meta.glob("../assets/projects/*/*.{png,jpg,jpeg,webp,avif}", {
  eager: true,
  query: "?url",
  import: "default",
});
const galleryById = {};
for (const path of Object.keys(shots).sort()) {
  const id = path.split("/").at(-2);
  (galleryById[id] ??= []).push({ name: fileName(path), url: shots[path] });
}

export function projectImage(project) {
  return byId[project.id] || project.src || "";
}

// As legendas vêm de `gallery` no projeto; se o projeto veio do /admin, usa as de projects.js.
export function projectGallery(project) {
  const notes = project.gallery ?? STATIC_PROJECTS.find((p) => p.id === project.id)?.gallery ?? [];
  return (galleryById[project.id] ?? []).map((f) => ({
    ...f,
    caption: notes.find((n) => n.img === f.name)?.caption,
  }));
}
