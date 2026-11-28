<template>
  <div>
    <HeroSlider />
    <section class="home-intro">
      <div class="mkdf-row-grid-section">
        <div class="mkdf-elements-holder mkdf-two-columns mkdf-responsive-mode-1024">
          <div class="mkdf-eh-item">
            <div class="mkdf-eh-item-inner">
              <div class="mkdf-eh-item-content" style="padding: 0 20px 66px 0">
                <SectionTitle :small="intro.small" :title="intro.title" />
                <Separator />
                <p style="font-size: 20px; line-height: 30px; color: #6c6c6c">{{ intro.lead }}</p>
                <p>{{ intro.body }}</p>
                <router-link class="mkdf-btn mkdf-btn-simple mkdf-btn-underline" to="/teachers">
                  <span class="mkdf-btn-text">Our Tachers</span>
                </router-link>
              </div>
            </div>
          </div>
          <div class="mkdf-eh-item">
            <div class="mkdf-eh-item-inner">
              <div class="mkdf-eh-item-content home-intro-photo">
                <img :src="intro.image" alt="Ballet" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <PhotoBand />
    <section id="schedule" class="home-block">
      <div class="mkdf-row-grid-section">
        <SectionTitle small="calendar" title="class schedule" center />
        <Separator center />
        <Timetable />
      </div>
    </section>
    <Counters />
    <section class="home-block">
      <div class="mkdf-row-grid-section">
        <SectionTitle small="sharing the beauty of ballet" title="The people behind the passion" center />
        <Separator center />
        <TeamRow />
      </div>
    </section>
    <Quotes id="testimonials" />
    <section id="merch" class="home-block">
      <div class="mkdf-row-grid-section">
        <SectionTitle small="shop" title="our merchandise" center />
        <Separator center />
        <MerchList :items="merch" />
        <p class="merch-note">Merch can be purchased through Tracy.</p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, watch } from "vue";
import { useRoute } from "vue-router";
import HeroSlider from "../components/HeroSlider.vue";
import SectionTitle from "../components/SectionTitle.vue";
import Separator from "../components/Separator.vue";
import Timetable from "../components/Timetable.vue";
import PhotoBand from "../components/PhotoBand.vue";
import Counters from "../components/Counters.vue";
import MerchList from "../components/MerchList.vue";
import Quotes from "../components/Quotes.vue";
import TeamRow from "../components/TeamRow.vue";
import { intro, merch } from "../data/content.js";

const route = useRoute();
let timer;

function jumpToHash() {
  const id = route.hash.replace("#", "");
  if (!id) return;
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 120;
  window.scrollTo({ top, behavior: "auto" });
}

function scheduleJump() {
  jumpToHash();
  clearTimeout(timer);
  // Photos above these sections can change the page height after the first jump.
  timer = setTimeout(jumpToHash, 300);
}

watch(() => route.hash, scheduleJump);

onMounted(scheduleJump);

onUnmounted(() => clearTimeout(timer));
</script>
