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
    <div class="home-hero-copy" :class="{ 'is-light': slides[current].light }">
      <div class="mkdf-section-title-holder mkdf-st-reverse-order">
        <div class="mkdf-st-inner">
          <span class="mkdf-st-text">{{ slides[current].small }}</span>
          <h1 class="mkdf-st-title">{{ slides[current].title }}</h1>
        </div>
      </div>
      <p>{{ slides[current].text }}</p>
      <a
        class="mkdf-btn mkdf-btn-outline"
        :href="enrolmentForm"
        download="Peninsula_Ballet_Enrolment_form.pdf"
      >
        <span class="mkdf-btn-text">{{ slides[current].button || "discover" }}</span>
      </a>
    </div>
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
import enrolmentForm from "../pdfs/Peninsula_Ballet_Enrolment_form.pdf";

const current = ref(0);
const paused = ref(false);
let timer;

function next() {
  current.value = (current.value + 1) % slides.length;
}

onMounted(() => {
  timer = setInterval(() => {
    if (!paused.value) next();
  }, 4000);
});

onUnmounted(() => clearInterval(timer));
</script>
