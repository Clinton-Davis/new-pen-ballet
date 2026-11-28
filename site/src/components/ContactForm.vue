<template>
  <section class="home-contact">
    <div class="mkdf-row-grid-section">
      <SectionTitle small="contact us" title="We like to hear you" center />
      <Separator center />
      <form @submit.prevent="sent = true">
        <div class="form-row">
          <p>
            <input v-model="name" type="text" name="name" placeholder="Full name" required />
          </p>
          <p>
            <input v-model="email" type="email" name="email" placeholder="E-mail" required />
          </p>
        </div>
        <p>
          <textarea v-model="message" name="message" rows="8" placeholder="Message" required></textarea>
        </p>
        <p style="text-align: center">
          <button class="mkdf-btn mkdf-btn-medium mkdf-btn-solid" type="submit">
            <span class="mkdf-btn-text">SUBMIT</span>
          </button>
        </p>
        <p v-if="sent" class="form-note">This demo form does not send yet.</p>
      </form>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";
import SectionTitle from "./SectionTitle.vue";
import Separator from "./Separator.vue";

const name = ref("");
const email = ref("");
const message = ref("");
const sent = ref(false);
</script>
