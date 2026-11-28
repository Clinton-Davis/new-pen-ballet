<template>
  <div>
    <header class="mkdf-page-header">
      <div class="mkdf-fixed-wrapper" :class="{ fixed: stuck }">
        <div class="mkdf-menu-area mkdf-menu-right">
          <div class="mkdf-vertical-align-containers">
            <div class="mkdf-position-left">
              <div class="mkdf-position-left-inner">
                <Logo />
              </div>
            </div>
            <div class="mkdf-position-right">
              <div class="mkdf-position-right-inner">
                <DesktopMenu />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>

    <div class="mkdf-sticky-header" :class="{ 'header-appear': stuck }">
      <div class="mkdf-sticky-holder">
        <div class="mkdf-vertical-align-containers">
          <div class="mkdf-position-left">
            <div class="mkdf-position-left-inner">
              <Logo />
            </div>
          </div>
          <div class="mkdf-position-right">
            <div class="mkdf-position-right-inner">
              <DesktopMenu />
            </div>
          </div>
        </div>
      </div>
    </div>

    <header class="mkdf-mobile-header">
      <div class="mkdf-mobile-header-inner">
        <div class="mkdf-mobile-header-holder">
          <div class="mkdf-grid">
            <div class="mkdf-vertical-align-containers">
              <div class="mkdf-position-center">
                <div class="mkdf-position-center-inner">
                  <div class="mkdf-mobile-logo-wrapper">
                    <Logo />
                  </div>
                </div>
              </div>
              <div class="mkdf-mobile-menu-opener mkdf-mobile-menu-opener-svg-path">
                <a href="#" aria-label="Open menu" @click.prevent="open = !open">
                  <span class="mkdf-mobile-menu-icon">
                    <svg width="29" height="19" viewBox="0 0 29 19" aria-hidden="true">
                      <rect x="2" y="2" width="25" height="1" />
                      <rect x="7" y="9" width="20" height="1" />
                      <rect x="12" y="16" width="15" height="1" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <nav class="mkdf-mobile-nav" :class="{ 'is-open': open }" aria-label="Mobile Menu">
          <div class="mkdf-grid">
            <ul>
              <li v-for="item in menu" :key="item.label">
                <router-link v-if="item.to" :to="item.to" @click="open = false">
                  <span>{{ item.label }}</span>
                </router-link>
                <a v-else href="#" @click.prevent>{{ item.label }}</a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </header>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import { menu } from "../data/content.js";
import Logo from "./Logo.vue";
import DesktopMenu from "./DesktopMenu.vue";

const stuck = ref(false);
const open = ref(false);

function onScroll() {
  stuck.value = window.scrollY > 120;
}

onMounted(() => window.addEventListener("scroll", onScroll, { passive: true }));
onUnmounted(() => window.removeEventListener("scroll", onScroll));
</script>
