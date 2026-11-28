import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  assetsInclude: ["**/*.pdf"],
  server: {
    // Theme CSS lives in theme-assets, next to this folder. Vite must be allowed to read it.
    fs: { allow: [".."] },
  },
});
