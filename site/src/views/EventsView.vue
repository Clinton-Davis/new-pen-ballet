<template>
  <div class="page-wrap events-page">
    <section class="home-block">
      <div class="mkdf-row-grid-section">
        <SectionTitle small="monthly" title="public events" center />
        <Separator center />
        <EventsList :events="moreEvents" />
      </div>
    </section>
  </div>
</template>

<script setup>
import SectionTitle from "../components/SectionTitle.vue";
import Separator from "../components/Separator.vue";
import EventsList from "../components/EventsList.vue";
import { moreEvents } from "../data/content.js";
</script>
