<template>
  <section class="home-band" ref="root" aria-label="Young ballerina in the studio">
    <div
      class="home-band-photo"
      :style="{ backgroundImage: `url(${image})`, transform: `translate3d(0, ${shift}px, 0)` }"
    ></div>
  </section>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import image from "../images/Young_Ballerina_in_Studio.webp";

const root = ref(null);
const shift = ref(0);
let frame = 0;

function updateShift() {
  frame = 0;
  const el = root.value;
  if (!el) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    shift.value = 0;
    return;
  }
  const rect = el.getBoundingClientRect();
  const delta = rect.top + rect.height / 2 - window.innerHeight / 2;
  // Same half-speed lag as the other photo bands.
  const limit = rect.height * 0.65;
  const next = delta * -0.5;
  shift.value = Math.round(Math.max(-limit, Math.min(limit, next)));
}

function onScroll() {
  if (frame) return;
  frame = requestAnimationFrame(updateShift);
}

onMounted(() => {
  updateShift();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", updateShift);
});

onUnmounted(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", updateShift);
  if (frame) cancelAnimationFrame(frame);
});
</script>
