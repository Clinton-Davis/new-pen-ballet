<template>
  <div class="mkdf-section-title-holder mkdf-st-reverse-order" :style="alignStyle">
    <div class="mkdf-st-inner">
      <span class="mkdf-st-text">{{ small }}</span>
      <component :is="tag" class="mkdf-st-title">{{ title }}</component>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  small: String,
  title: String,
  center: Boolean,
  tag: { type: String, default: "h2" },
});

const alignStyle = computed(() => (props.center ? { textAlign: "center" } : null));
</script>
