// Link check of dist/ (run after a build):
//   internal: every href / src / srcset resolves to a file in dist/, and every #fragment to an id on that page
//   external: every http(s) link answers (GET, redirects followed). Sites that block robots (LinkedIn answers
//             999, some answer 403/429) are reported as warnings, not failures.
// Usage: node scripts/check-links.mjs [--internal-only]
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const SITE = process.env.SITE_URL || 'https://arijhakkouna.com';
const dist = decodeURIComponent(new URL('../dist/', import.meta.url).pathname).replace(/^\/([A-Za-z]:)/, '$1');
const internalOnly = process.argv.includes('--internal-only');

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

const pages = walk(dist).filter((f) => f.endsWith('.html'));
const pagePath = (file) => '/' + relative(dist, file).replaceAll('\\', '/');

/** "/services" → dist/services.html, "/" → dist/index.html, "/_astro/x.css" → that file */
const fileFor = (pathname) => {
  const clean = decodeURIComponent(pathname);
  const candidates = clean.endsWith('/')
    ? [join(dist, clean, 'index.html')]
    : [join(dist, clean), join(dist, `${clean}.html`), join(dist, clean, 'index.html')];
  return candidates.find((c) => existsSync(c) && statSync(c).isFile()) ?? null;
};

const idsCache = new Map();
const idsOf = (file) => {
  if (!idsCache.has(file)) {
    const html = readFileSync(file, 'utf8');
    idsCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idsCache.get(file);
};

const decode = (s) => s.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'");

const errors = [];
const warnings = [];
const external = new Map(); // url → [pages]
let internalCount = 0;

for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  const from = pagePath(file);
  // Template content (story dialogs) is part of the page too: plain regex over the whole file covers it.
  const refs = [
    ...[...html.matchAll(/\s(?:href|src)="([^"]*)"/g)].map((m) => decode(m[1])),
    ...[...html.matchAll(/\ssrcset="([^"]*)"/g)].flatMap((m) =>
      decode(m[1])
        .split(',')
        .map((part) => part.trim().split(/\s+/)[0]),
    ),
    // Social / canonical URLs in <meta content="https://…">
    ...[...html.matchAll(/<meta[^>]+content="(https?:\/\/[^"]+)"/g)].map((m) => decode(m[1])),
  ].filter(Boolean);

  for (const ref of refs) {
    if (ref.startsWith('mailto:')) {
      if (!/^mailto:[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(ref)) errors.push(`${from}: bad mailto "${ref}"`);
      continue;
    }
    if (ref.startsWith('data:') || ref.startsWith('tel:')) continue;

    const url = new URL(ref, `${SITE}${from.replace(/\.html$/, '')}`);
    if (url.origin !== SITE) {
      if (/^https?:$/.test(url.protocol)) {
        const key = url.href;
        external.set(key, [...(external.get(key) ?? []), from]);
      } else {
        errors.push(`${from}: unsupported link "${ref}"`);
      }
      continue;
    }

    internalCount++;
    const target = url.pathname === from.replace(/\.html$/, '') || ref.startsWith('#') ? file : fileFor(url.pathname);
    if (!target) {
      errors.push(`${from}: broken internal link "${ref}"`);
      continue;
    }
    if (url.hash && url.hash !== '#') {
      const id = decodeURIComponent(url.hash.slice(1));
      if (target.endsWith('.html') && !idsOf(target).has(id)) errors.push(`${from}: missing anchor "${ref}"`);
    }
  }
}

console.log(`internal: ${internalCount} references in ${pages.length} pages checked`);

if (!internalOnly) {
  const BOT_BLOCKED = new Set([401, 403, 429, 999]);
  const check = async (url) => {
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const res = await fetch(url, {
          redirect: 'follow',
          signal: AbortSignal.timeout(15_000),
          headers: { 'user-agent': 'Mozilla/5.0 (link-check)', accept: 'text/html,*/*' },
        });
        await res.body?.cancel();
        return res.status;
      } catch (e) {
        if (attempt === 2) return `network error: ${e.cause?.code ?? e.name}`;
      }
    }
  };
  const results = await Promise.all([...external.keys()].map(async (url) => [url, await check(url)]));
  for (const [url, status] of results) {
    const where = [...new Set(external.get(url))].slice(0, 3).join(', ');
    if (typeof status === 'number' && status < 400) console.log(`  ${status}  ${url}`);
    else if (BOT_BLOCKED.has(status)) warnings.push(`${status} (blocks robots, check by hand) ${url}  ← ${where}`);
    else errors.push(`external ${status}: ${url}  ← ${where}`);
  }
  console.log(`external: ${external.size} unique URLs checked`);
}

for (const w of warnings) console.warn(`⚠ ${w}`);
if (errors.length) {
  console.error(`✗ link check: ${errors.length} problem(s)\n  ${[...new Set(errors)].join('\n  ')}`);
  process.exit(1);
}
console.log('✓ link check: no broken link');
