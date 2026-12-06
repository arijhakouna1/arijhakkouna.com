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
    // CSP (public/_headers) has style-src 'self': never inline component CSS into <style> tags.
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      // CSP has script-src 'self': never inline processed <script>s or assets as data: / inline code.
      assetsInlineLimit: 0,
      // One shared stylesheet (≈ 13 KB gzipped) instead of 5–8 small render-blocking files per page:
      // fewer round trips on mobile, cached once for every page.
      cssCodeSplit: false,
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
});
