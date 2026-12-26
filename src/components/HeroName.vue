<script setup>
import { ref, onMounted, onUnmounted } from "vue";

// O nome numa linha só, do tamanho exato da largura disponível, e parado.
// A medida vem da tinta das letras (canvas), para encostar nas duas margens.
const NAME = "MAYAN KELWIN";
const FONT = '300 100px "Archivo"';

const root = ref(null);
const text = ref(null);
let stop = () => {};

onMounted(async () => {
  let alive = true;
  stop = () => {
    alive = false;
  };

  await document.fonts.load(FONT, NAME).catch(() => {});
  if (!alive) return;

  const ctx = document.createElement("canvas").getContext("2d");
  ctx.font = FONT;
  const m = ctx.measureText(NAME);
  // Tudo em "em" (fração do tamanho da fonte).
  const ink = (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) / 100 || 7.2;
  const left = m.actualBoundingBoxLeft / 100 || 0;
  const cap = m.actualBoundingBoxAscent / 100 || 0.7;
  const ascent = m.fontBoundingBoxAscent / 100 || 0.95;
  const descent = m.fontBoundingBoxDescent / 100 || 0.25;
  // Com line-height 1, distância da linha de base até o fundo da caixa de linha.
  const base = (1 - (ascent + descent)) / 2 + descent;

  const fit = () => {
    const size = root.value.clientWidth / ink;
    root.value.style.height = `${cap * size}px`;
    Object.assign(text.value.style, {
      fontSize: `${size}px`,
      left: `${left * size}px`,
      bottom: `${-base * size}px`,
      opacity: 1,
    });
  };

  const ro = new ResizeObserver(fit);
  ro.observe(root.value);
  stop = () => {
    alive = false;
    ro.disconnect();
  };
});
onUnmounted(() => stop());
</script>

<template>
  <div ref="root" class="name" role="img" aria-label="Mayan Kelwin">
    <span ref="text" class="name__text" aria-hidden="true">{{ NAME }}</span>
  </div>
</template>

<style scoped>
.name {
  position: relative;
  height: 15vw;
}

/* Abre do meio para fora uma vez, como o letterbox dos projetos. */
.name__text {
  position: absolute;
  left: 0;
  bottom: 0;
  font-weight: 300;
  font-kerning: normal;
  line-height: 1;
  letter-spacing: 0;
  white-space: pre;
  opacity: 0;
  animation: slit 1.6s cubic-bezier(0.76, 0, 0.18, 1) 0.15s backwards;
}

@keyframes slit {
  from { clip-path: inset(50% -2%); }
  to { clip-path: inset(-10% -2%); }
}

@media (prefers-reduced-motion: reduce) {
  .name__text { animation: none; }
}
</style>
