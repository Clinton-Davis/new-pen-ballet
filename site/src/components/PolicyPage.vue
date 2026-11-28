<template>
  <div class="terms-page">
    <header
      class="terms-hero"
      :style="{ backgroundImage: `url(${image})`, backgroundPosition: position }"
    >
      <div class="terms-hero-copy">
        <p class="terms-hero-script">{{ page.script }}</p>
        <h1>{{ page.title }}</h1>
        <span class="terms-ornament" aria-hidden="true"></span>
        <p class="terms-hero-sub">{{ page.subtitle }}</p>
      </div>
    </header>

    <div class="terms-body">
      <div v-if="page.lead" class="terms-lead">
        <p v-for="(paragraph, index) in page.lead" :key="index" class="terms-text" v-html="paragraph"></p>
      </div>

      <article v-for="section in page.sections" :key="section.number" class="terms-section">
        <div class="terms-section-head">
          <span class="terms-number">{{ section.number }}</span>
          <h2>{{ section.title }}</h2>
        </div>
        <p v-for="(paragraph, index) in before(section)" :key="'before-' + index" class="terms-text" v-html="paragraph"></p>
        <ul v-if="section.items" class="terms-list">
          <li v-for="(item, index) in section.items" :key="index">
            <template v-if="typeof item === 'string'">
              <span v-html="item"></span>
            </template>
            <template v-else>
              <span v-html="item.text"></span>
              <ul>
                <li v-for="child in item.children" :key="child" v-html="child"></li>
              </ul>
            </template>
          </li>
        </ul>
        <p v-for="(paragraph, index) in after(section)" :key="'after-' + index" class="terms-text" v-html="paragraph"></p>
      </article>
    </div>
  </div>
</template>

<script setup>
defineProps({
  page: { type: Object, required: true },
  image: { type: String, required: true },
  position: { type: String, default: "center" },
});

function before(section) {
  if (Array.isArray(section.paragraphs)) return section.paragraphs;
  return section.text ? [section.text] : [];
}

function after(section) {
  if (Array.isArray(section.closing)) return section.closing;
  return section.closing ? [section.closing] : [];
}
</script>
