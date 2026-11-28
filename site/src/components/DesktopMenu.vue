<template>
  <nav class="mkdf-main-menu mkdf-drop-down mkdf-default-nav" aria-label="Main Menu">
    <ul class="clearfix">
      <li v-for="item in menu" :key="item.label">
        <router-link v-if="item.to" :to="item.to" custom v-slot="{ href, navigate }">
          <a :href="href" :class="{ 'router-link-exact-active': isCurrent(item.to) }" @click="navigate">
            <span class="item_outer"><span class="item_text">{{ item.label }}</span></span>
          </a>
        </router-link>
        <a v-else href="#" @click.prevent>
          <span class="item_outer"><span class="item_text">{{ item.label }}</span></span>
        </a>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import { useRoute } from "vue-router";
import { menu } from "../data/content.js";

const route = useRoute();

function isCurrent(to) {
  if (to.startsWith("/#")) return route.path === "/" && route.hash === to.slice(1);
  if (to === "/") return route.path === "/" && !route.hash;
  return route.path === to;
}
</script>
