<template>
  <section class="home-quotes" ref="root">
    <div class="home-quotes-photo" :style="{ transform: `translate3d(0, ${shift}px, 0)` }"></div>
    <div class="home-quotes-card">
      <button type="button" class="home-quotes-arrow is-prev" aria-label="Previous testimonial" @click="go(-1)">
        <span class="ion-ios-arrow-thin-left" aria-hidden="true"></span>
      </button>
      <div class="home-quotes-copy">
        <span class="home-quotes-heading">Testimonials</span>
        <p class="home-quotes-text">{{ quoteText }}</p>
        <span class="home-quotes-author">{{ quotes[current].author }}</span>
        <span class="home-quotes-role">{{ quotes[current].role }}</span>
        <span class="home-quotes-dashes" aria-hidden="true">— — —</span>
      </div>
      <button type="button" class="home-quotes-arrow is-next" aria-label="Next testimonial" @click="go(1)">
        <span class="ion-ios-arrow-thin-right" aria-hidden="true"></span>
      </button>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from "vue";
import { quotes } from "../data/content.js";

const root = ref(null);
const current = ref(0);
const shift = ref(0);
let timer;
let frame = 0;

const quoteText = computed(() => {
  const clean = quotes[current.value].text.replace(/^[“"‘']+|[”"’']+$/g, "").trim();
  return `“${clean}”`;
});

function go(step) {
  current.value = (current.value + step + quotes.length) % quotes.length;
  restart();
}

function restart() {
  clearInterval(timer);
  timer = setInterval(() => {
    current.value = (current.value + 1) % quotes.length;
  }, 5000);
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
  // Half speed: the card scrolls with the page, and the photo only moves half as far.
  const limit = rect.height * 0.65;
  const next = delta * -0.5;
  shift.value = Math.round(Math.max(-limit, Math.min(limit, next)));
}

function onScroll() {
  if (frame) return;
  frame = requestAnimationFrame(updateShift);
}

onMounted(() => {
  restart();
  updateShift();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", updateShift);
});

onUnmounted(() => {
  clearInterval(timer);
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", updateShift);
  if (frame) cancelAnimationFrame(frame);
});
</script>
