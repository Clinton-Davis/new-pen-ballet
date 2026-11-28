<template>
  <div class="mkdf-logo-wrapper">
    <router-link class="site-brand" to="/">
      <img class="site-mark" :src="mark" alt="" />
      <span>The Peninsula Ballet</span>
    </router-link>
  </div>
</template>

<script setup>
import mark from "../images/logo-nav.png";
</script>
