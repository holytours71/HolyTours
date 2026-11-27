import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" lets the built /dist folder work on any host or sub-folder.
// css.postcss is set inline so Vite never picks up a stray postcss/tailwind
// config from a parent folder (e.g. C:\Users\<name>\postcss.config.js).
export default defineConfig({
  base: "./",
  plugins: [react()],
  css: { postcss: { plugins: [] } },
});
