#!/usr/bin/env node
// Read-only checks for the portfolio. Stands in for lint and build, which this project doesn't have.
// Usage, from the project root: node .claude/skills/portfolio-upgrade/scripts/check.mjs [--live]
// Exits 1 when something is broken. Warnings don't fail the run. Never reads .env.
import { readFileSync, existsSync, statSync, readdirSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { gzipSync } from 'node:zlib';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const SITE = 'https://kurt-encarnacion.pages.dev';
const ROOT = resolve(fileURLToPath(new URL('../../../../', import.meta.url)));
const BIG_IMAGE_KB = 300;   // larger than this is slow on mobile data
const MIN_CONTRAST = 4.5;   // WCAG AA, normal text
const errors = [], warnings = [], info = [];
const at = p => join(ROOT, p);
const kb = n => Math.round(n / 1024) + ' KB';

const html = readFileSync(at('index.html'), 'utf8');
const lineOf = i => html.slice(0, i).split('\n').length;

// 1. JavaScript parses
const tmp = mkdtempSync(join(tmpdir(), 'portfolio-check-'));
try {
  const parse = (file, label) => {
    try { execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' }); }
    catch (e) { errors.push(`JavaScript syntax error in ${label}: ${String(e.stderr).split('\n').find(l => /Error/.test(l)) || 'see node --check'}`); }
  };
  let n = 0;
  for (const m of html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)) {
    const line = lineOf(m.index);
    if (/application\/(ld\+)?json/.test(m[1])) {
      try { JSON.parse(m[2]); } catch { errors.push(`index.html:${line} invalid JSON in script`); }
      continue;
    }
    const f = join(tmp, `inline-${++n}.js`); writeFileSync(f, m[2]); parse(f, `the script at index.html:${line}`);
  }
  for (const f of ['balatro.js', 'lab3d.js']) existsSync(at(f)) ? parse(at(f), f) : errors.push(`${f} is missing`);
  info.push(`${n} inline scripts parsed`);
} finally { rmSync(tmp, { recursive: true, force: true }); }

// 2. Static markup: ids, links, images, headings
const markup = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, m => m.replace(/[^\n]/g, ' '));
const ids = new Map();
for (const m of markup.matchAll(/\sid="([^"]+)"/g)) ids.has(m[1]) ? errors.push(`index.html:${lineOf(m.index)} duplicate id "${m[1]}"`) : ids.set(m[1], 1);
for (const m of markup.matchAll(/href="#([^"]+)"/g))
  if (!ids.has(m[1]) && !html.includes(`id:'${m[1]}'`)) warnings.push(`index.html:${lineOf(m.index)} link to #${m[1]}, which isn't in the static page`);
for (const m of markup.matchAll(/<img\b[^>]*>/g)) {
  if (!/\salt=/.test(m[0])) errors.push(`index.html:${lineOf(m.index)} image without alt`);
  if (!/\swidth=/.test(m[0])) warnings.push(`index.html:${lineOf(m.index)} image without width and height`);
}
const h1 = (markup.match(/<h1\b/g) || []).length;
if (h1 !== 1) errors.push(`expected one h1, found ${h1}`);

// 3. Local files the page uses
const used = new Set([...html.matchAll(/["'`(]((?:img|files|sounds)\/[\w./-]+\.\w+)/g)].map(m => m[1]));
for (const f of used) if (!existsSync(at(f))) errors.push(`missing file: ${f}`);
info.push(`${used.size} local files referenced`);

// 4. Head tags
for (const [label, re] of [['meta description', /<meta name="description"/], ['canonical link', /rel="canonical"/], ['og:title', /property="og:title"/], ['og:image', /property="og:image"/], ['twitter:card', /name="twitter:card"/], ['JSON-LD', /application\/ld\+json/], ['theme-color', /name="theme-color"/]])
  if (!re.test(html)) warnings.push(`head: no ${label}`);

// 5. Theme contrast, from the --tN color variables
const vars = re => Object.fromEntries([...(html.match(re)?.[1] || '').matchAll(/--(t\d+):(#[0-9a-f]{6})/g)].map(m => [m[1], m[2]]));
const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
for (const [theme, v] of [['dark', vars(/:root\{(--t1:[^}]*)\}/)], ['light', vars(/:root\[data-theme=light\]\{(--t1:[^}]*)\}/)]]) {
  if (!v.t1) { warnings.push(`contrast: couldn't read the ${theme} theme colors`); continue; }
  for (const [fg, fn] of [['t4', 'text'], ['t5', 'muted text'], ['t7', 'brand']]) for (const [bg, bn] of [['t1', 'page'], ['t2', 'alt band'], ['t3', 'panel']])
    if (v[fg] && v[bg]) { const r = ratio(v[fg], v[bg]); if (r < MIN_CONTRAST) errors.push(`contrast ${theme}: ${fn} on ${bn} is ${r.toFixed(2)}:1`); }
}
info.push('theme text colors checked against page, band and panel; colors set elsewhere are not');

// 6. Sizes and private data, in the files that get uploaded
const walk = d => readdirSync(at(d), { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]);
const uploaded = ['index.html', 'balatro.js', 'lab3d.js', ...['img', 'files', 'sounds'].filter(d => existsSync(at(d))).flatMap(walk)].filter(f => existsSync(at(f)) && !f.endsWith('.DS_Store'));
for (const f of uploaded) {
  const size = statSync(at(f)).size;
  if (/\.(jpe?g|png|webp|avif)$/.test(f) && size > BIG_IMAGE_KB * 1024) warnings.push(`large image: ${f}, ${kb(size)}`);
  if (/\.(html|js|css|txt|xml|json)$/.test(f)) {
    const text = readFileSync(at(f), 'utf8');
    if (/\bsk_[A-Za-z0-9]{20,}|\bAKIA[A-Z0-9]{16}\b|-----BEGIN [A-Z ]*PRIVATE KEY/.test(text)) errors.push(`possible secret in ${f}`);
    if (f !== 'lab3d.js' && f !== 'balatro.js' && /(?<!\d)(?:\+63[ -]?9\d{2}|09\d{2})[ -]?\d{3}[ -]?\d{4}(?!\d)/.test(text)) errors.push(`possible mobile number in ${f}`);
  }
}
for (const f of ['index.html', 'lab3d.js', 'balatro.js']) { const b = readFileSync(at(f)); info.push(`${f}: ${kb(b.length)}, ${kb(gzipSync(b).length)} gzipped`); }
info.push(`upload total: ${kb(uploaded.reduce((n, f) => n + statSync(at(f)).size, 0))} in ${uploaded.length} files`);

// 7. The live site
if (process.argv.includes('--live')) {
  const get = async p => { const r = await fetch(SITE + p, { signal: AbortSignal.timeout(15000) }); return { r, text: await r.text() }; };
  try {
    const [home, robots, sitemap, wrong, image] = await Promise.all(['/?check=' + Date.now(), '/robots.txt', '/sitemap.xml', '/check-not-a-page', '/lab3d.js'].map(get));
    if (home.r.status !== 200) errors.push(`live: home returned ${home.r.status}`);
    info.push(`live page ${home.text === html ? 'matches' : 'DIFFERS from'} the local index.html`);
    for (const [name, res] of [['robots.txt', robots], ['sitemap.xml', sitemap]]) if (res.r.status !== 200 || /text\/html/.test(res.r.headers.get('content-type') || '')) warnings.push(`live: no real ${name}`);
    if (wrong.r.status !== 404) warnings.push(`live: a wrong address returns ${wrong.r.status}, not 404`);
    for (const h of ['content-security-policy', 'permissions-policy', 'x-frame-options', 'strict-transport-security']) if (!home.r.headers.get(h)) warnings.push(`live: no ${h} header`);
    info.push(`live cache-control for lab3d.js: ${image.r.headers.get('cache-control')}`);
  } catch (e) { warnings.push(`live checks didn't finish: ${e.message}`); }
}

const print = (title, list) => { console.log(`\n${title} (${list.length})`); list.forEach(x => console.log('  ' + x)); };
print('ERRORS', errors); print('WARNINGS', warnings); print('INFO', info);
console.log(errors.length ? '\nFAILED' : '\nPASSED');
process.exitCode = errors.length ? 1 : 0;
