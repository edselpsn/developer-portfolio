// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://edselpisuena.me",

  integrations: [
    sitemap({
      filter: (page) => !new URL(page).pathname.startsWith("/projects/"),
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
