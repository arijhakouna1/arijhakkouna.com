// Generates the static brand images in public/ from HTML, with the self-hosted fonts and the logo mark:
//   public/og.png               1200×630  Open Graph / social card (no photo)
//   public/favicon-32.png       32×32     PNG favicon
//   public/apple-touch-icon.png 180×180   iOS home screen icon
// Run once after a brand change:  npm run brand:assets   (uses the Playwright Chromium already installed)
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = new URL('..', import.meta.url);
const path = (p) => fileURLToPath(new URL(p, root));
const font = (p) => `data:font/woff2;base64,${readFileSync(path(`node_modules/${p}`)).toString('base64')}`;
const logo = readFileSync(path('public/favicon.svg'), 'utf8');

const fonts = `
@font-face { font-family: 'Bricolage'; font-weight: 800; src: url(${font('@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-800-normal.woff2')}) format('woff2'); }
@font-face { font-family: 'Inter'; font-weight: 600; src: url(${font('@fontsource/inter/files/inter-latin-600-normal.woff2')}) format('woff2'); }
`;

// Texts: name, role line and slogan, as requested for the social card (CONTENT.md slogan band).
const og = `<!doctype html><html><head><style>${fonts}
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; background: #FFF5F8; font-family: 'Inter'; color: #1E3B28; display: flex; flex-direction: column; }
  .top { flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 26px; padding: 0 88px; border-top: 14px solid #D9748A; }
  .brand { display: flex; align-items: center; gap: 26px; }
  .brand svg { width: 130px; height: 100px; }
  h1 { font-family: 'Bricolage'; font-weight: 800; font-size: 92px; letter-spacing: -3px; line-height: 1; }
  .role { font-weight: 600; font-size: 40px; color: #4B5A50; }
  .chips { display: flex; gap: 14px; }
  .chips span { width: 64px; height: 14px; border-radius: 999px; }
  .band { height: 170px; background: #1E3B28; display: flex; align-items: center; padding: 0 88px; gap: 22px;
          font-family: 'Bricolage'; font-weight: 800; font-size: 64px; letter-spacing: -1.5px; }
  .pink { color: #F3A9BD; } .green { color: #C9E7B3; }
</style></head><body>
  <div class="top">
    <div class="chips"><span style="background:#FFD3E6"></span><span style="background:#C9E7B3"></span><span style="background:#E4DAFF"></span><span style="background:#F2DFD0"></span></div>
    <div class="brand">${logo}<h1>Arij Hakkouna</h1></div>
    <p class="role">DevOps Engineer · Tunis</p>
  </div>
  <div class="band"><span class="pink">Pink outside,</span><span class="green">Production inside</span></div>
</body></html>`;

const icon = (size, pad, bg) => `<!doctype html><html><head><style>
  * { margin: 0; } body { width: ${size}px; height: ${size}px; background: ${bg}; display: flex; align-items: center; justify-content: center; }
  svg { width: ${size - pad * 2}px; height: auto; }
</style></head><body>${logo}</body></html>`;

const browser = await chromium.launch();
const shoot = async (html, width, height, out, transparent = false) => {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path(out), omitBackground: transparent });
  await page.close();
  console.log('wrote', out);
};

await shoot(og, 1200, 630, 'public/og.png');
await shoot(icon(32, 2, 'transparent'), 32, 32, 'public/favicon-32.png', true);
await shoot(icon(180, 26, '#FFF5F8'), 180, 180, 'public/apple-touch-icon.png'); // iOS needs an opaque icon
await browser.close();
