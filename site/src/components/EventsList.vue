<template>
  <div class="mkdf-events-list mkdf-has-box-shadow mkdf-huge-space">
    <div class="mkdf-events-list-wrapper mkdf-outer-space clearfix">
      <article v-for="event in events" :key="event.title + event.day" class="mkdf-events-list-item mkdf-item-space">
        <div class="mkdf-events-list-item-holder">
          <div class="mkdf-events-list-item-image-holder">
            <router-link to="/events">
              <div class="mkdf-moving-image-holder">
                <div class="mkdf-moving-image">
                  <img :src="event.image" :alt="event.title" />
                  <div class="mkdf-events-list-item-date-holder">
                    <div class="mkdf-events-list-item-date-inner">
                      <span class="mkdf-events-list-item-date-day">{{ event.day }}</span>
                      <span class="mkdf-events-list-item-date-month">{{ event.month }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </router-link>
          </div>
          <div class="mkdf-events-list-item-content">
            <div class="mkdf-events-list-item-title-holder">
              <h4 class="mkdf-events-list-item-title">
                <router-link to="/events">{{ event.title }}</router-link>
              </h4>
            </div>
            <div class="mkdf-events-list-item-info">
              <div class="mkdf-events-list-item-date">
                <span class="mkdf-events-item-info-icon ion-ios-clock-outline"></span>
                {{ event.when }}
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup>
defineProps({
  events: { type: Array, required: true },
});
</script>
