import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // The one main address. Canonical addresses, the sitemap and share images use it.
  site: 'https://pegahheidari.com',
  trailingSlash: 'always',
  // Keeps the spaces between words and links exactly as they are written in the files.
  compressHTML: true,
  // Some hosts ignore folders that start with an underscore, and Astro's own name for this folder does.
  build: { assets: 'assets' },
  integrations: [sitemap()],
  vite: {
    build: {
      // Older phones too: keeps "max-width" in the phone and tablet rules, which older browsers need.
      cssTarget: ['chrome99', 'edge99', 'firefox100', 'safari15'],
    },
  },
});
