import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/postcss";
import { defineConfig } from "vite";

/**
 * The site is served from a sub-path on GitHub Pages (/<repository-name>/).
 * CI sets BASE_PATH from the repository name; local development uses "/".
 */
const base = process.env.BASE_PATH ?? "/";

export default defineConfig({
  base,
  plugins: [react()],
  css: { postcss: { plugins: [tailwindcss()] } },
  build: {
    rolldownOptions: {
      input: {
        main: fileURLToPath(new URL("./index.html", import.meta.url)),
        labs: fileURLToPath(new URL("./labs/index.html", import.meta.url)),
      },
    },
  },
});
