// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://arijhakkouna.com',
  output: 'static',
  trailingSlash: 'never',
  build: {
    // /services → services.html: served by Cloudflare Pages at /services, no trailing-slash redirect.
    format: 'file',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
});
