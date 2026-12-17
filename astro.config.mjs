// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages project site: https://rxwhizz.github.io/perovowl-site/
export default defineConfig({
  site: 'https://rxwhizz.github.io',
  base: '/perovowl-site',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
