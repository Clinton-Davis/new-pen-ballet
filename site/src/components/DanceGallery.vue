<template>
  <div class="mkdf-portfolio-list-holder mkdf-pl-masonry mkdf-pl-four-columns mkdf-tiny-space mkdf-masonry-images-fixed">
    <div class="mkdf-pl-inner mkdf-outer-space clearfix">
      <article v-for="item in items" :key="item.title" class="mkdf-pl-item mkdf-item-space">
        <div class="mkdf-pl-item-inner">
          <div class="mkdf-pli-image">
            <div class="mkdf-moving-image-holder">
              <div class="mkdf-moving-image">
                <img :src="item.image" :alt="item.title" />
              </div>
            </div>
          </div>
          <div class="mkdf-pli-text-holder">
            <div class="mkdf-pli-text-wrapper">
              <div class="mkdf-pli-text">
                <h5 class="mkdf-pli-title entry-title">
                  <router-link class="mkdf-pli-title-link" to="/gallery">{{ item.title }}</router-link>
                </h5>
                <div class="mkdf-pli-category-holder">
                  <router-link class="mkdf-pli-category" to="/gallery">dancing</router-link>
                </div>
              </div>
            </div>
          </div>
          <router-link class="mkdf-pli-link" to="/gallery" :aria-label="item.title"></router-link>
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
