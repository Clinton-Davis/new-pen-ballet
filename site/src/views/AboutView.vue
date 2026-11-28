<template>
  <div class="page-wrap">
    <section class="home-block">
      <div class="mkdf-row-grid-section">
        <SectionTitle small="about me" title="Stories we dance" center />
        <Separator center />
        <div class="about-grid">
          <article v-for="item in aboutItems" :key="item.title" class="about-card">
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import SectionTitle from "../components/SectionTitle.vue";
import Separator from "../components/Separator.vue";
import { aboutItems } from "../data/content.js";
</script>
