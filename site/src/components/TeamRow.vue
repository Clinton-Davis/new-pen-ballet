<template>
  <div class="mkdf-elements-holder mkdf-three-columns mkdf-responsive-mode-1024 home-team">
    <div v-for="person in team" :key="person.name" class="mkdf-eh-item">
      <div class="mkdf-team-holder">
        <div class="mkdf-team-inner">
          <div class="mkdf-team-image" :class="{ 'is-bottom-inset': person.insetBottom }">
            <img :src="person.image" :alt="person.name" />
          </div>
          <div class="mkdf-team-info">
            <h4 class="mkdf-team-name">{{ person.name }}</h4>
            <span class="mkdf-team-position">{{ person.role }}</span>
            <p v-if="person.note" class="mkdf-team-note">{{ person.note }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { team } from "../data/content.js";
</script>
