<template>
  <div class="mkdf-wrapper">
    <div class="mkdf-wrapper-inner">
      <SiteHeader />
      <div class="mkdf-content">
        <div class="mkdf-content-inner">
          <router-view />
        </div>
      </div>
      <SiteFooter />
    </div>
  </div>
</template>

<script setup>
import SiteHeader from "./components/SiteHeader.vue";
import SiteFooter from "./components/SiteFooter.vue";
</script>
