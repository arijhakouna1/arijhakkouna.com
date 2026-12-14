// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Public address of the site (canonical URLs, sitemap, robots.txt, social image).
// Default: the final domain. The production deploy can override it with the SITE_URL variable
// (GitHub Environment "production"), e.g. https://arijhakkouna.pages.dev until the domain is bought.
const SITE_URL = process.env.SITE_URL || 'https://arijhakkouna.com';
if (!/^https:\/\/[a-z0-9.-]+$/.test(SITE_URL)) {
  throw new Error(`SITE_URL must look like https://example.com (no path, no trailing slash), got "${SITE_URL}"`);
}

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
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
