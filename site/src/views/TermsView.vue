<template>
  <PolicyPage :page="termsPage" :image="pointe" position="12% center" />
</template>

<script setup>
import pointe from "../images/point.webp";
import PolicyPage from "../components/PolicyPage.vue";
import { termsPage } from "../data/content.js";
</script>
