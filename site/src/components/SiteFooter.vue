<template>
  <footer class="mkdf-page-footer">
    <div class="mkdf-footer-top-holder">
      <div class="mkdf-footer-top-inner mkdf-grid">
        <div class="mkdf-grid-row mkdf-footer-top-alignment-center">
          <div class="mkdf-column-content mkdf-grid-col-4">
            <div class="widget">
              <div class="mkdf-widget-title-holder">
                <h4 class="mkdf-widget-title">Contact &amp; follow us</h4>
              </div>
              <p><span class="ion-ios-telephone-outline"></span> 1-677-124-44227</p>
              <p><span class="ion-ios-location-outline"></span> 184 Main Collins Street, Chicago</p>
              <p><span class="ion-ios-clock-outline"></span> Mon - Sat 8.00 - 18.00</p>
              <p>
                <a class="ion-social-facebook" href="https://www.facebook.com/QodeInteractive/" target="_blank" rel="noopener" aria-label="Facebook"></a>
                <a class="ion-social-instagram-outline" href="https://www.instagram.com/qodeinteractive/" target="_blank" rel="noopener" aria-label="Instagram"></a>
              </p>
            </div>
          </div>
          <div class="mkdf-column-content mkdf-grid-col-4">
            <div class="widget">
              <div class="mkdf-widget-title-holder">
                <h4 class="mkdf-widget-title">Latest news</h4>
              </div>
              <ul class="mkdf-blog-list">
                <li v-for="item in news" :key="item.title" class="mkdf-bl-item">
                  <p class="mkdf-post-title">{{ item.title }}</p>
                  <div class="mkdf-post-info-date">{{ item.date }}</div>
                </li>
              </ul>
            </div>
          </div>
          <div class="mkdf-column-content mkdf-grid-col-4">
            <div class="widget">
              <div class="mkdf-widget-title-holder">
                <h4 class="mkdf-widget-title">Visit</h4>
              </div>
              <p><router-link to="/about">About</router-link></p>
              <p><router-link to="/gallery">Gallery</router-link></p>
              <p><router-link to="/events">Events</router-link></p>
              <p><router-link to="/contact">Contact</router-link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="mkdf-footer-bottom-holder">
      <div class="mkdf-footer-bottom-inner mkdf-grid">
        <div class="widget">
          <p>© 2019 Qode Interactive, All Rights Reserved</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { news } from "../data/content.js";
</script>
