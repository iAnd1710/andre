<script setup lang="ts">
// Gerador com semente fixa: o servidor e o navegador desenham o mesmo céu.
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeStars(seed: number, count: number, min: number, max: number) {
  const random = seeded(seed);
  return Array.from({ length: count }, () => {
    const size = (min + random() * (max - min)).toFixed(2);
    return {
      left: `${(random() * 100).toFixed(2)}%`,
      top: `${(random() * 100).toFixed(2)}%`,
      width: `${size}px`,
      height: `${size}px`,
      animationDuration: `${(2.5 + random() * 4.5).toFixed(2)}s`,
      animationDelay: `-${(random() * 7).toFixed(2)}s`,
    };
  });
}

const layers = [
  { name: 'far', stars: makeStars(7, 70, 0.8, 1.4) },
  { name: 'mid', stars: makeStars(19, 32, 1.4, 2.1) },
  { name: 'near', stars: makeStars(41, 10, 2.2, 3) },
];
</script>

<template>
  <div class="sky" aria-hidden="true">
    <span class="sky-nebula sky-nebula-gold"></span>
    <span class="sky-nebula sky-nebula-blue"></span>

    <div
      v-for="layer in layers"
      :key="layer.name"
      class="sky-layer"
      :class="`sky-${layer.name}`"
    >
      <div class="sky-drift">
        <i
          v-for="(star, index) in layer.stars"
          :key="index"
          class="sky-star"
          :style="star"
        ></i>
      </div>
    </div>

    <span class="sky-meteor sky-meteor-1"></span>
    <span class="sky-meteor sky-meteor-2"></span>
    <span class="sky-meteor sky-meteor-3"></span>
  </div>
</template>

<style scoped>
.sky {
  position: fixed;
  z-index: -1;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}
.sky-layer,
.sky-drift {
  position: absolute;
  inset: -8% 0;
}
.sky-drift {
  inset: 0;
  animation: sky-drift 40s ease-in-out infinite alternate;
}
.sky-mid .sky-drift {
  animation-duration: 28s;
}
.sky-near .sky-drift {
  animation-duration: 19s;
}
.sky-star {
  position: absolute;
  border-radius: 50%;
  background: #dfe8f5;
  opacity: 0.55;
  animation: sky-twinkle ease-in-out infinite;
}
.sky-mid .sky-star {
  box-shadow: 0 0 6px rgba(190, 212, 255, 0.7);
}
.sky-near .sky-star {
  background: #ffe9bd;
  box-shadow:
    0 0 8px 1px rgba(231, 191, 113, 0.75),
    0 0 18px 3px rgba(231, 191, 113, 0.25);
}
.sky-nebula {
  position: absolute;
  border-radius: 50%;
  animation: sky-breathe 16s ease-in-out infinite alternate;
}
.sky-nebula-gold {
  top: -18%;
  right: -12%;
  width: 62vmax;
  height: 62vmax;
  background: radial-gradient(
    closest-side,
    rgba(217, 180, 109, 0.13),
    transparent
  );
}
.sky-nebula-blue {
  bottom: -28%;
  left: -18%;
  width: 72vmax;
  height: 72vmax;
  background: radial-gradient(
    closest-side,
    rgba(74, 112, 196, 0.17),
    transparent
  );
  animation-delay: -8s;
}
.sky-meteor {
  position: absolute;
  width: 140px;
  height: 1.5px;
  border-radius: 2px;
  background: linear-gradient(90deg, transparent, #fff1cf);
  opacity: 0;
  animation: sky-meteor 11s ease-in infinite;
}
.sky-meteor::after {
  content: '';
  position: absolute;
  top: -1px;
  right: 0;
  width: 3.5px;
  height: 3.5px;
  border-radius: 50%;
  background: #fff7e2;
  box-shadow: 0 0 10px 2px rgba(255, 233, 189, 0.8);
}
.sky-meteor-1 {
  top: 8%;
  left: 58%;
  animation-delay: 1.5s;
}
.sky-meteor-2 {
  top: 28%;
  left: 12%;
  animation-duration: 17s;
  animation-delay: 6s;
}
.sky-meteor-3 {
  top: 4%;
  left: 30%;
  animation-duration: 23s;
  animation-delay: 12s;
}

/* Estrelas em profundidades diferentes durante a rolagem. */
@supports (animation-timeline: scroll()) {
  .sky-far {
    animation: sky-parallax-far linear both;
    animation-timeline: scroll(root);
  }
  .sky-mid {
    animation: sky-parallax-mid linear both;
    animation-timeline: scroll(root);
  }
  .sky-near {
    animation: sky-parallax-near linear both;
    animation-timeline: scroll(root);
  }
}

@keyframes sky-twinkle {
  0%,
  100% {
    opacity: 0.2;
    transform: scale(0.8);
  }
  50% {
    opacity: 0.95;
    transform: scale(1.15);
  }
}
@keyframes sky-drift {
  from {
    transform: translate3d(-10px, 0, 0);
  }
  to {
    transform: translate3d(14px, -18px, 0);
  }
}
@keyframes sky-breathe {
  from {
    opacity: 0.55;
    transform: scale(0.92);
  }
  to {
    opacity: 1;
    transform: scale(1.08);
  }
}
/* O meteoro cruza o céu no começo de cada ciclo e depois fica invisível. */
@keyframes sky-meteor {
  0% {
    opacity: 0;
    transform: rotate(28deg) translateX(0);
  }
  2% {
    opacity: 1;
  }
  11% {
    opacity: 0;
    transform: rotate(28deg) translateX(420px);
  }
  100% {
    opacity: 0;
    transform: rotate(28deg) translateX(420px);
  }
}
@keyframes sky-parallax-far {
  to {
    transform: translateY(-2%);
  }
}
@keyframes sky-parallax-mid {
  to {
    transform: translateY(-4.5%);
  }
}
@keyframes sky-parallax-near {
  to {
    transform: translateY(-7.5%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .sky * {
    animation: none !important;
  }
  .sky-meteor {
    display: none;
  }
}
</style>
