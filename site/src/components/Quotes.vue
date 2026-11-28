<template>
  <section class="home-quotes" :style="{ backgroundImage: 'url(/demo/h1-parallax-2.jpg)' }">
    <div class="mkdf-testimonials-holder mkdf-testimonials-standard">
      <div class="quote-slide">
        <h4 class="mkdf-testimonial-text">{{ quotes[current].text }}</h4>
        <span class="mkdf-testimonial-author">
          <span class="mkdf-testimonials-author-name">{{ quotes[current].author }}</span>
        </span>
        <div class="quote-nav">
          <button
            v-for="(quote, index) in quotes"
            :key="quote.author"
            type="button"
            :class="{ 'is-active': index === current }"
            :aria-label="'Quote ' + (index + 1)"
            @click="current = index"
          ></button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import { quotes } from "../data/content.js";

const current = ref(0);
let timer;

onMounted(() => {
  timer = setInterval(() => {
    current.value = (current.value + 1) % quotes.length;
  }, 5000);
});

onUnmounted(() => clearInterval(timer));
</script>
