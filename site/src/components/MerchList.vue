<template>
  <div class="mkdf-events-list mkdf-has-box-shadow mkdf-huge-space home-merch">
    <div class="mkdf-events-list-wrapper mkdf-outer-space clearfix">
      <article v-for="item in items" :key="item.title" class="mkdf-events-list-item mkdf-item-space">
        <div class="mkdf-events-list-item-holder">
          <div class="mkdf-events-list-item-image-holder">
            <div class="mkdf-merch-photo">
              <div class="mkdf-moving-image-holder">
                <div class="mkdf-moving-image">
                  <img :src="item.image" :alt="item.title" :style="item.focus ? { objectPosition: item.focus } : null" />
                </div>
              </div>
            </div>
          </div>
          <div class="mkdf-events-list-item-content">
            <div class="mkdf-events-list-item-title-holder merch-heading">
              <h4 class="mkdf-events-list-item-title">{{ item.title }}</h4>
              <span v-if="item.price" class="merch-price">{{ item.price }}</span>
            </div>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup>
defineProps({
  items: { type: Array, required: true },
});
</script>
