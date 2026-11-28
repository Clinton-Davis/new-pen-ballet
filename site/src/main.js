import { createApp, nextTick } from "vue";
import { createRouter, createWebHistory } from "vue-router";
import App from "./App.vue";
import HomeView from "./views/HomeView.vue";
import AboutView from "./views/AboutView.vue";
import GalleryView from "./views/GalleryView.vue";
import EventsView from "./views/EventsView.vue";
import ContactView from "./views/ContactView.vue";
import TeachersView from "./views/TeachersView.vue";
import TermsView from "./views/TermsView.vue";
import PrivacyView from "./views/PrivacyView.vue";

import "../../ballet-dance-studio-theme/arabesque/assets/css/modules.css";
import "../../ballet-dance-studio-theme/arabesque/assets/css/modules-responsive.css";
import "../../ballet-dance-studio-theme/arabesque/framework/lib/icons-pack/ion-icons/css/ionicons.css";
import "./styles/site.css";

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(to) {
    if (to.hash) {
      // Wait until the home page has drawn, then line the schedule up under the menu.
      return nextTick().then(() => ({ el: to.hash, top: 120 }));
    }
    return { top: 0 };
  },
  routes: [
    { path: "/", name: "home", component: HomeView },
    { path: "/about", name: "about", component: AboutView },
    { path: "/teachers", name: "teachers", component: TeachersView },
    { path: "/terms", name: "terms", component: TermsView },
    { path: "/privacy", name: "privacy", component: PrivacyView },
    { path: "/gallery", name: "gallery", component: GalleryView },
    { path: "/events", name: "events", component: EventsView },
    { path: "/contact", name: "contact", component: ContactView },
  ],
});

createApp(App).use(router).mount("#app");
