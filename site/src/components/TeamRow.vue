<template>
  <div class="mkdf-elements-holder mkdf-four-columns mkdf-responsive-mode-1024">
    <div v-for="person in team" :key="person.name" class="mkdf-eh-item">
      <div class="mkdf-team-holder">
        <div class="mkdf-team-inner">
          <div class="mkdf-team-image">
            <img :src="person.image" :alt="person.name" />
          </div>
          <div class="mkdf-team-info">
            <h4 class="mkdf-team-name">{{ person.name }}</h4>
            <span class="mkdf-team-position">{{ person.role }}</span>
            <div class="mkdf-team-social-holder">
              <span v-for="icon in socials" :key="icon.icon" class="mkdf-team-icon">
                <a :class="icon.icon" :href="icon.href" target="_blank" rel="noopener" :aria-label="person.name"></a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { socials, team } from "../data/content.js";
</script>
