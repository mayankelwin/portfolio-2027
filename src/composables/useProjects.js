import { ref, computed } from "vue";
import { useLang } from "./useLang";
import { projectsStore } from "../stores/projectsStore";
import { PROJECTS as STATIC_PROJECTS, CATEGORIES } from "../data/projects";

const filter = ref("all");
const openId = ref(null);

export function useProjects() {
  const { lang } = useLang();

  const PROJECTS = computed(() =>
    projectsStore.items.value.length ? projectsStore.items.value : STATIC_PROJECTS
  );

  const filteredList = computed(() => {
    const list = PROJECTS.value;
    return filter.value === "all" ? list : list.filter((p) => p.cat === filter.value);
  });

  // Cenas de tela cheia. Sem nenhum marcado, usa os primeiros da lista.
  const featured = computed(() => {
    const marked = PROJECTS.value.filter((p) => p.featured);
    return marked.length ? marked : PROJECTS.value.slice(0, 4);
  });

  const current = computed(() => PROJECTS.value.find((p) => p.id === openId.value) || null);

  function categoryLabel(cat) {
    return CATEGORIES[cat]?.[lang.value] ?? cat;
  }

  function setFilter(value) {
    filter.value = value;
  }

  function open(id) {
    openId.value = id;
  }

  function close() {
    openId.value = null;
  }

  function step(delta) {
    const inFilter = filteredList.value.some((p) => p.id === openId.value);
    const list = inFilter ? filteredList.value : PROJECTS.value;
    const i = list.findIndex((p) => p.id === openId.value);
    if (i < 0) return;
    openId.value = list[(i + delta + list.length) % list.length].id;
  }

  return {
    PROJECTS,
    CATEGORIES,
    filter,
    setFilter,
    filteredList,
    featured,
    openId,
    current,
    open,
    close,
    step,
    categoryLabel,
  };
}
