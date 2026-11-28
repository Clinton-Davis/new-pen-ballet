<template>
  <div class="page-wrap">
    <section class="home-block">
      <div class="mkdf-row-grid-section">
        <SectionTitle small="beautiful" title="ballerina gallery" center />
        <Separator center />
      </div>
      <DanceGallery :items="danceItems" />
    </section>
  </div>
</template>

<script setup>
import SectionTitle from "../components/SectionTitle.vue";
import Separator from "../components/Separator.vue";
import DanceGallery from "../components/DanceGallery.vue";
import { danceItems } from "../data/content.js";
</script>
