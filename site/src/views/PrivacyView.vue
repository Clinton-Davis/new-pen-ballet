<template>
  <PolicyPage :page="privacyPage" :image="studio" position="right center" />
</template>

<script setup>
import studio from "../images/Young_Ballerina_in_Studio.webp";
import PolicyPage from "../components/PolicyPage.vue";
import { privacyPage } from "../data/content.js";
</script>
