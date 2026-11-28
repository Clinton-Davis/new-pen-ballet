<template>
  <section class="home-hero" @mouseenter="paused = true" @mouseleave="paused = false">
    <div
      v-for="(slide, index) in slides"
      :key="slide.title"
      class="home-hero-slide"
      :class="{ 'is-active': index === current }"
    >
      <img :src="slide.image" :alt="slide.title" />
    </div>
    <div class="home-hero-copy">
      <div class="mkdf-section-title-holder mkdf-st-reverse-order">
        <div class="mkdf-st-inner">
          <span class="mkdf-st-text">{{ slides[current].small }}</span>
          <h1 class="mkdf-st-title">{{ slides[current].title }}</h1>
        </div>
      </div>
      <p>{{ slides[current].text }}</p>
      <router-link class="mkdf-btn mkdf-btn-outline" :to="slides[current].to">
        <span class="mkdf-btn-text">discover</span>
      </router-link>
    </div>
    <button class="home-hero-nav prev" type="button" aria-label="Previous slide" @click="prev">‹</button>
    <button class="home-hero-nav next" type="button" aria-label="Next slide" @click="next">›</button>
    <div class="home-hero-dots">
      <button
        v-for="(slide, index) in slides"
        :key="slide.title"
        type="button"
        :class="{ 'is-active': index === current }"
        :aria-label="'Slide ' + (index + 1)"
        @click="current = index"
      ></button>
    </div>
  </section>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import { slides } from "../data/content.js";

const current = ref(0);
const paused = ref(false);
let timer;

function next() {
  current.value = (current.value + 1) % slides.length;
}

function prev() {
  current.value = (current.value - 1 + slides.length) % slides.length;
}

onMounted(() => {
  timer = setInterval(() => {
    if (!paused.value) next();
  }, 4000);
});

onUnmounted(() => clearInterval(timer));
</script>
