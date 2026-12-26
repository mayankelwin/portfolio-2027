import { ref, computed, watchEffect } from "vue";
import { translations, skills as defaultSkills } from "../data/translations";
import { phrasesStore } from "../stores/phrasesStore";

const lang = ref("PT");

watchEffect(() => {
  document.documentElement.lang = lang.value === "PT" ? "pt-BR" : "en";
});

export function useLang() {
  const t = computed(() => ({
    ...translations[lang.value],
    ...(phrasesStore.data.value?.[lang.value] ?? {}),
  }));

  const skillList = computed(() => {
    const remote = phrasesStore.data.value?.skills?.[lang.value];
    return remote?.length ? remote : defaultSkills[lang.value];
  });

  function setLang(value) {
    lang.value = value;
  }

  return { lang, t, skillList, setLang };
}
