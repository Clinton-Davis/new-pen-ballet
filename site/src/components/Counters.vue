<template>
  <section class="home-counters" ref="root">
    <div class="home-counters-photo" :style="{ transform: `translate3d(0, ${shift}px, 0)` }"></div>
    <div class="mkdf-row-grid-section home-counters-content">
      <div class="mkdf-elements-holder mkdf-four-columns mkdf-responsive-mode-768">
        <div v-for="item in counters" :key="item.title" class="mkdf-eh-item">
          <div class="mkdf-counter-holder">
            <div class="mkdf-counter-inner">
              <span class="mkdf-counter mkdf-zero-counter">{{ shown[item.title] }}</span>
              <div class="mkdf-counter-title">
                <h5>{{ item.title }}</h5>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, onUnmounted, reactive, ref } from "vue";
import { counters } from "../data/content.js";

const root = ref(null);
const shown = reactive(Object.fromEntries(counters.map((item) => [item.title, 0])));
const shift = ref(0);
let observer;
let frame = 0;

function run() {
  const start = performance.now();
  function frame(now) {
    const progress = Math.min(1, (now - start) / 1200);
    counters.forEach((item) => {
      shown[item.title] = Math.round(item.digit * progress);
    });
    if (progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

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
  // Same half-speed lag as the testimonials photo.
  const limit = rect.height * 0.65;
  const next = delta * -0.5;
  shift.value = Math.round(Math.max(-limit, Math.min(limit, next)));
}

function onScroll() {
  if (frame) return;
  frame = requestAnimationFrame(updateShift);
}

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        run();
        observer.disconnect();
      }
    },
    { threshold: 0.4 }
  );
  observer.observe(root.value);
  updateShift();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", updateShift);
});

onUnmounted(() => {
  observer && observer.disconnect();
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", updateShift);
  if (frame) cancelAnimationFrame(frame);
});
</script>
