<template>
  <footer class="mkdf-page-footer">
    <div class="mkdf-footer-top-holder">
      <div class="mkdf-footer-top-inner mkdf-grid">
        <div class="mkdf-grid-row mkdf-footer-top-alignment-center">
          <div class="mkdf-column-content mkdf-grid-col-4">
            <div class="widget footer-contact">
              <div class="mkdf-widget-title-holder">
                <h4 class="mkdf-widget-title">Contact &amp; follow us</h4>
              </div>
              <p class="footer-email">
                <span class="ion-ios-email-outline" aria-hidden="true"></span>
                <a href="mailto:tracychaston@gmail.com">tracychaston@gmail.com</a>
              </p>
              <p class="footer-studio">Studio</p>
              <p class="footer-address">
                Fish Hoek<br />
                St Kiaran's Presbyterian Church<br />
                7th Ave &amp; Recreation Rd
              </p>
              <p class="footer-icons">
                <a :href="mapsUrl" target="_blank" rel="noopener" aria-label="Studio on Google Maps">
                  <span class="ion-ios-location" aria-hidden="true"></span>
                </a>
                <a href="https://www.facebook.com/ThePeninsulaBalletSchool" target="_blank" rel="noopener" aria-label="Facebook">
                  <span class="ion-social-facebook" aria-hidden="true"></span>
                </a>
                <a href="https://www.instagram.com/peninsula_ballet_studio" target="_blank" rel="noopener" aria-label="Instagram">
                  <span class="ion-social-instagram" aria-hidden="true"></span>
                </a>
              </p>
            </div>
          </div>
          <div class="mkdf-column-content mkdf-grid-col-4">
            <div class="widget footer-rad">
              <img :src="radLogo" alt="Royal Academy of Dance registered teacher" />
            </div>
          </div>
          <div class="mkdf-column-content mkdf-grid-col-4">
            <div class="widget">
              <div class="mkdf-widget-title-holder">
                <h4 class="mkdf-widget-title">Visit</h4>
              </div>
              <p v-for="item in footerMenu" :key="item.to">
                <router-link :to="item.to">{{ item.label }}</router-link>
              </p>
              <p><router-link to="/terms">Terms &amp; Conditions</router-link></p>
              <p><router-link to="/privacy">Privacy policy</router-link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="mkdf-footer-bottom-holder">
      <div class="mkdf-footer-bottom-inner mkdf-grid">
        <div class="widget">
          <p>© {{ year }} Peninsula Ballet, All Rights Reserved</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { footerMenu } from "../data/content.js";
import radLogo from "../images/RAD_logo_black_small_mb.jpg";

const year = new Date().getFullYear();
const mapsUrl =
  "https://www.google.ie/maps/place/St+Kiaran's+Presbyterian+Church./@-34.1358679,18.4257539,17z/data=!3m1!4b1!4m6!3m5!1s0x1dcc6aa73b7cee95:0x4b829ee6d5f1e62a!8m2!3d-34.1358679!4d18.4257539!16s%2Fg%2F12lt6px3g?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D";
</script>
