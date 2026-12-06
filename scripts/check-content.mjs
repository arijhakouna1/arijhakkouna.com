// Fails the build if dist/ contains forbidden or broken-looking text.
// Run automatically after `astro build` (see package.json "build").
//   - PFE, GitLab CI, Lorem, TODO           → content rules of CLAUDE.md / leftovers
//   - undefined, NaN, [object Object]       → template bugs leaking into the page
// Pages (.html), feeds and text files are checked in full. JS bundles are checked for the content words
// only: minified code can legitimately contain "undefined" or "NaN".
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';

const DIST = new URL('../dist/', import.meta.url);
const dist = decodeURIComponent(DIST.pathname).replace(/^\/([A-Za-z]:)/, '$1');

const CONTENT_RULES = [
  { name: 'PFE', re: /\bPFE\b/ },
  { name: 'GitLab CI', re: /GitLab[\s-]?CI/i },
  { name: 'Lorem', re: /\blorem\b/i },
  { name: 'TODO', re: /\bTODO\b/ },
];
const BUG_RULES = [
  { name: 'undefined', re: /\bundefined\b/ },
  { name: 'NaN', re: /\bNaN\b/ },
  { name: '[object Object]', re: /\[object Object\]/ },
];

// Allowed exceptions: [file (relative to dist), rule name]. CLAUDE.md allows a photo TODO before Arij adds
// the photo; the photo is in place, so the list is empty.
const ALLOW = [];

const TEXT_FILES = new Set(['.html', '.xml', '.txt', '.json', '.webmanifest', '.css', '.svg']);
const SCRIPT_FILES = new Set(['.js', '.mjs']);

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

const problems = [];
let checked = 0;
for (const file of walk(dist)) {
  const ext = extname(file).toLowerCase();
  const rules = TEXT_FILES.has(ext) ? [...CONTENT_RULES, ...BUG_RULES] : SCRIPT_FILES.has(ext) ? CONTENT_RULES : null;
  if (!rules) continue;
  checked++;
  const rel = relative(dist, file).replaceAll('\\', '/');
  const lines = readFileSync(file, 'utf8').split('\n');
  for (const rule of rules) {
    if (ALLOW.some(([f, r]) => f === rel && r === rule.name)) continue;
    lines.forEach((line, i) => {
      const m = line.match(rule.re);
      if (!m) return;
      const at = m.index ?? 0;
      problems.push(`${rel}:${i + 1}  "${rule.name}"  …${line.slice(Math.max(0, at - 40), at + 40).trim()}…`);
    });
  }
}

if (problems.length) {
  console.error(`✗ content check: ${problems.length} problem(s) in dist/\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`✓ content check: ${checked} files clean (no PFE, GitLab CI, Lorem, TODO, undefined, NaN, [object Object])`);
