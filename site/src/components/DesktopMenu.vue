<template>
  <nav class="mkdf-main-menu mkdf-drop-down mkdf-default-nav" aria-label="Main Menu">
    <ul class="clearfix">
      <li v-for="item in menu" :key="item.label">
        <router-link v-if="item.to" :to="item.to">
          <span class="item_outer"><span class="item_text">{{ item.label }}</span></span>
        </router-link>
        <a v-else href="#" @click.prevent>
          <span class="item_outer"><span class="item_text">{{ item.label }}</span></span>
        </a>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import { menu } from "../data/content.js";
</script>
