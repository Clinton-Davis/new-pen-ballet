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
                <router-link class="mkdf-btn mkdf-btn-simple mkdf-btn-underline" to="/about">
                  <span class="mkdf-btn-text">read more</span>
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
    <DanceGallery :items="danceItems.slice(0, 6)" />
    <section class="home-block">
      <div class="mkdf-row-grid-section">
        <SectionTitle small="callendar" title="Ballerina school monthly" center />
        <Separator center />
      </div>
    </section>
    <Timetable />
    <Counters />
    <section class="home-block">
      <div class="mkdf-row-grid-section">
        <SectionTitle small="callendar" title="Ballerina school monthly" center />
        <Separator center />
        <EventsList :events="homeEvents" />
      </div>
    </section>
    <Quotes />
    <section class="home-block">
      <div class="mkdf-row-grid-section">
        <SectionTitle small="staff" title="Meet our team" center />
        <Separator center />
        <TeamRow />
      </div>
    </section>
    <VideoBand />
    <ContactForm />
  </div>
</template>

<script setup>
import HeroSlider from "../components/HeroSlider.vue";
import SectionTitle from "../components/SectionTitle.vue";
import Separator from "../components/Separator.vue";
import DanceGallery from "../components/DanceGallery.vue";
import Timetable from "../components/Timetable.vue";
import Counters from "../components/Counters.vue";
import EventsList from "../components/EventsList.vue";
import Quotes from "../components/Quotes.vue";
import TeamRow from "../components/TeamRow.vue";
import VideoBand from "../components/VideoBand.vue";
import ContactForm from "../components/ContactForm.vue";
import { danceItems, homeEvents, intro } from "../data/content.js";
</script>
