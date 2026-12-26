const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
const clamp = (n) => Math.min(1, Math.max(0, n));
const easeOut = (n) => 1 - Math.pow(1 - n, 3);

// v-reveal: o elemento entra quando aparece na tela.
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    }
  },
  { rootMargin: "0px 0px -8% 0px" }
);

export const vReveal = {
  mounted(el) {
    if (reduced.matches) return;
    el.classList.add("reveal");
    io.observe(el);
  },
  unmounted: (el) => io.unobserve(el),
};

// v-scene: publica o progresso da rolagem do bloco fixo.
// --p vai de 0 a 1 na cena inteira; --o é a abertura do quadro.
const scenes = new Set();
let queued = false;

function update() {
  queued = false;
  const vh = window.innerHeight;
  for (const el of scenes) {
    const r = el.getBoundingClientRect();
    if (r.bottom < -vh || r.top > vh * 2) continue;
    const p = clamp(-r.top / Math.max(1, r.height - vh));
    // A abertura começa antes de a cena fixar, para não haver tela parada.
    const o = easeOut(clamp((vh * 0.55 - r.top) / (vh * 1.05)));
    el.style.setProperty("--p", p.toFixed(4));
    el.style.setProperty("--o", o.toFixed(4));
  }
}

function queue() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(update);
}

export const vScene = {
  mounted(el) {
    if (reduced.matches) return;
    if (!scenes.size) {
      window.addEventListener("scroll", queue, { passive: true });
      window.addEventListener("resize", queue);
    }
    scenes.add(el);
    queue();
  },
  unmounted(el) {
    scenes.delete(el);
    if (!scenes.size) {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    }
  },
};
