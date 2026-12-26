<script setup>
import { computed } from "vue";
import { projectImage } from "../utils/projectImage";

const props = defineProps({ project: { type: Object, required: true } });

const src = computed(() => projectImage(props.project));
// Tamanho proporcional ao nome, para ele ocupar a largura do quadro.
const size = computed(() => Math.min(30, 122 / Math.max(3, props.project.title.length)));
</script>

<template>
  <div class="frame">
    <img v-if="src" :src="src" :alt="project.title" loading="lazy" decoding="async" />
    <div v-else class="plate" aria-hidden="true">
      <span :style="{ '--size': size }">{{ project.title }}</span>
    </div>
  </div>
</template>

<style scoped>
.frame {
  container-type: size;
  overflow: hidden;
  background: #191918;
}

img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% calc(var(--p, 0) * 100%);
}

/* Cartão de título: um facho atravessa o quadro e revela o nome. */
.plate {
  --x: calc(18% + var(--p, 0.5) * 64%);
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  background:
    radial-gradient(42% 90% at var(--x) 42%, #45433f 0%, transparent 100%),
    linear-gradient(180deg, #232221, #141413);
}

.plate span {
  width: 100%;
  padding: 0.12em 0;
  text-align: center;
  font-size: min(calc(var(--size) * 1cqw), 64cqh);
  font-weight: 600;
  font-stretch: 125%;
  line-height: 1;
  letter-spacing: -0.045em;
  white-space: nowrap;
  color: transparent;
  background: radial-gradient(48% 140% at var(--x) 40%, #f3f1ec 0%, #a5a29c 38%, #3b3a37 100%);
  background-clip: text;
  -webkit-background-clip: text;
}
</style>
