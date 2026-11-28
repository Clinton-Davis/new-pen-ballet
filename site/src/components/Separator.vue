<template>
  <div class="mkdf-separator-holder clearfix mkdf-separator-normal" :class="center ? 'mkdf-separator-center' : 'mkdf-separator-left'">
    <div
      class="mkdf-separator"
      :style="{
        borderColor: '#000',
        borderStyle: 'solid',
        width: '140px',
        borderBottomWidth: '1px',
        marginLeft: center ? 'auto' : '0',
        marginRight: center ? 'auto' : '0',
      }"
    ></div>
  </div>
</template>

<script setup>
defineProps({ center: Boolean });
</script>
