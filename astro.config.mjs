import { defineConfig } from 'astro/config';

import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://tintin-blog.netlify.app",

  vite: {
    plugins: [tailwindcss()],
  },
});