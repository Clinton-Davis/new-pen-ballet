<template>
  <section class="home-counters" :style="{ backgroundImage: 'url(/demo/h1-parallax-1.jpg)' }" ref="root">
    <div class="mkdf-row-grid-section">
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
let observer;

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
});

onUnmounted(() => observer && observer.disconnect());
</script>
