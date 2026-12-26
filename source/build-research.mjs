// Turns manuscripts.js into the research pages and the research section of the main page.
//   node source/build-research.mjs                 builds here, drafts included, for previewing
//   node source/build-research.mjs --out DIR       fills in a copy that is about to be uploaded, no drafts
//   node source/build-research.mjs --subdomain DIR makes a separate small site for research.yourdomain.com
import { readFileSync, writeFileSync, mkdirSync, rmSync, statSync, cpSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import papers from '../manuscripts.js';
const root = fileURLToPath(new URL('..', import.meta.url)), HOME = 'https://kurt-encarnacion.pages.dev/';
const [mode, given] = process.argv.slice(2), sub = mode === '--subdomain', live = sub || mode === '--out';
if (live && !given) { console.error('Which folder?'); process.exit(1); }
const out = live ? given : root, dir = sub ? out : join(out, 'research');
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const list = (a, c = '') => `<ul${c}>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
const go = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12h20m-6-6 6 6-6 6"/></svg>', back = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12H2m6 6-6-6 6-6"/></svg>', down = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v13m-6-6 6 6 6-6M4 21h16"/></svg>';

const seen = new Set();
for (const p of papers) {
  for (const k of ['slug', 'name', 'title', 'year', 'pdf', 'summary', 'role']) if (!p[k]) { console.error(`manuscripts.js: "${p.name || p.slug}" has no ${k}`); process.exit(1); }
  if (!/^[a-z0-9-]+$/.test(p.slug) || seen.has(p.slug)) { console.error(`manuscripts.js: "${p.slug}" must be unique, with small letters, numbers and dashes only`); process.exit(1); }
  seen.add(p.slug);
  if (!existsSync(join(root, p.pdf))) { console.error(`${p.pdf} is missing`); process.exit(1); }
  if (statSync(join(root, p.pdf)).size > 25e6) { console.error(`${p.pdf} is over Cloudflare’s 25 MB limit`); process.exit(1); }
}
const ready = p => p.contributions.length && !p.hold, shown = papers.filter(p => !live || ready(p)), held = papers.filter(p => !ready(p));
const role = p => `<p class="ms-role${p.badge ? ' tag' : ''}">${esc(p.role)}</p>`;
const mine = p => p.contributions.length ? list(p.contributions) + (p.hold ? '<p class="ms-todo">On hold: only you can see this paper. It won’t be uploaded until you remove its hold line in manuscripts.js.</p>' : '') : '<p class="ms-todo">Draft: add your contributions in manuscripts.js. This paper won’t be uploaded until you do.</p>';

// one paper in a list; up is the way back to the main folder, here is the way to the research folder
const row = (p, up, here, h) => `<article class="ms-row r" data-spot>
      <div class="ms-stat"><b>${esc(p.stat[0])}</b><span>${esc(p.stat[1])}</span></div>
      <div class="ms-main"><p class="m">${esc(p.year)} <i aria-hidden="true">/</i> ${esc(p.field)} <i aria-hidden="true">/</i> ${esc(p.type)}</p><${h}><a href="${here}${p.slug}/">${esc(p.name)}</a></${h}><p class="ms-full">${esc(p.title)}</p><p class="ms-sum">${esc(p.summary)}</p>${p.note ? `<p class="ms-note">${esc(p.note)}</p>` : ''}</div>
      <div class="ms-mine"><p class="m">My role</p>${role(p)}${mine(p)}<div class="ms-act"><a class="ms-btn pri" href="${here}${p.slug}/">Read manuscript<span class="sr">: ${esc(p.name)}</span>${go}</a><a class="ms-btn" href="${up}${p.pdf}" download>Download PDF<span class="sr">: ${esc(p.name)}</span></a></div></div>
    </article>`;

// the front page keeps each paper to one short row; the details are on the research pages
const brief = p => `<article class="ms-row ms-brief r" data-spot>
      <div class="ms-stat"><b>${esc(p.stat[0])}</b><span>${esc(p.stat[1])}</span></div>
      <div class="ms-main"><h3><a href="research/${p.slug}/">${esc(p.name)}</a></h3><p class="m">${esc(p.year)} <i aria-hidden="true">/</i> ${esc(p.field)} <i aria-hidden="true">/</i> ${esc(p.type)}</p>${p.note ? `<p class="ms-sum">${esc(p.note)}</p>` : ''}</div>
      <div class="ms-mine"><p class="ms-role"><span class="sr">My role: </span>${esc(p.role)}</p><div class="ms-act"><a class="ms-btn pri" href="research/${p.slug}/">Read<span class="sr"> the manuscript: ${esc(p.name)}</span>${go}</a><a class="ms-btn" href="${p.pdf}" download>PDF<span class="sr">: download ${esc(p.name)}</span></a></div></div>
    </article>`;

const page = ({title, desc, path, up, theme, body, script}) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | Kurt Encarnacion</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#f4f6fb">
<meta name="color-scheme" content="light">
<link rel="canonical" href="${HOME}research/${path}">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${HOME}research/${path}">
<meta property="og:image" content="${HOME}img/share-portfolio.jpg">
<meta name="twitter:card" content="summary_large_image">
${icon}
<link rel="preload" href="${up}fonts/newsreader-300.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${theme}">
<link rel="stylesheet" href="${up}research.css">
<link rel="stylesheet" href="${up}motion.css">
${script ? `<script type="module" src="${up}research.js"></script>\n` : ''}</head>
<body class="paper">
<a class="skip" href="#main">Skip to content</a>
${body}
<footer class="m"><span>© 2026 Kurt Alvin G. Encarnacion</span><span>Information Security student</span></footer>
</body>
</html>
`;

// colors and fonts come straight from the main page, so the two always match
const main = readFileSync(join(root, 'index.html'), 'utf8');
const icon = main.match(/<link rel="icon"[^>]*>/)[0];
const theme = main.slice(main.indexOf('/* fonts'), main.indexOf('}', main.indexOf(':root{')) + 1);
if (!theme.includes('--blue')) { console.error('Couldn’t find the theme in index.html'); process.exit(1); }

if (!sub) rmSync(dir, {recursive: true, force: true});
mkdirSync(dir, {recursive: true});
const toRoot = sub ? './' : '../', home = up => sub ? HOME + '#research' : up + '#research';
writeFileSync(join(dir, 'theme.css'), `/* made by source/build-research.mjs from index.html */\n${theme.replaceAll('url(fonts/', `url(${toRoot}fonts/`)}\n`);
writeFileSync(join(dir, 'index.html'), page({
  title: 'Research & manuscripts', desc: 'Student research papers by Kurt Encarnacion and teammates, with Kurt’s role in each.', path: '', up: toRoot, theme: 'theme.css',
  body: `<header class="ms-bar"><a class="ms-back" href="${home(toRoot)}">${back}<span>Back to portfolio</span></a></header>
<main id="main" class="ms-index"><div class="ms-head"><p class="m">${shown.length} papers</p><h1>Research &amp; manuscripts</h1><p>Student research I worked on with my teammates in senior high school. Each page starts with what I did.</p></div>
    ${shown.map(p => row(p, toRoot, '', 'h2')).join('\n    ')}
</main>`}));

shown.forEach((p, n) => {
  const up = toRoot === './' ? '../' : '../../', next = shown[(n + 1) % shown.length], pdf = up + p.pdf;
  mkdirSync(join(dir, p.slug), {recursive: true});
  writeFileSync(join(dir, p.slug, 'index.html'), page({title: p.name, desc: p.summary, path: p.slug + '/', up, theme: '../theme.css', script: true, body: `<header class="ms-bar"><a class="ms-back" href="${home(up)}">${back}<span>Back to portfolio</span></a><p class="ms-t">${esc(p.name)}</p><a class="ms-btn pri" href="${pdf}" download>${down}Download PDF</a><i class="ms-prog" id="prog" aria-hidden="true"></i></header>
<main id="main">
<div class="ms-head"><p class="m">${esc(p.date)} <i aria-hidden="true">/</i> ${esc(p.field)} <i aria-hidden="true">/</i> ${esc(p.type)}</p><h1>${esc(p.name)}</h1><p class="ms-full">${esc(p.title)}</p></div>
<div class="ms-grid">
<aside class="ms-side" aria-labelledby="mine">
  <section class="ms-box"><h2 id="mine">My contributions</h2>${role(p)}${mine(p)}</section>
  <section><h3>Outcome</h3><p class="ms-big"><b>${esc(p.stat[0])}</b> ${esc(p.stat[1])}</p>${p.finding ? `<p class="ms-find">${esc(p.finding)}</p>` : ''}${list(p.outcomes)}${p.note ? `<p class="ms-note">${esc(p.note)}</p>` : ''}</section>
  <section><h3>How the team did it</h3>${list(p.method)}</section>
  <section><h3>Tools the team used</h3>${list(p.tools, ' class="ms-chips"')}</section>
  <section><h3>Authors</h3><p>${p.authors.map(a => a.startsWith('Kurt') ? `<strong>${esc(a)}</strong>` : esc(a)).join(', ')}</p><p>Research adviser: ${esc(p.adviser)}</p></section>
</aside>
<div class="ms-read">
  <section class="ms-abs"><h2>Summary</h2><p>${esc(p.summary)}</p></section>
  <section class="ms-view" id="view" data-pdf="${pdf}" aria-label="${esc(p.name)} manuscript">
    <div class="ms-tools"><p class="m" id="where">${p.pages} pages</p><div><button type="button" data-step="-1" aria-label="Previous page" disabled><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 15 6-6 6 6"/></svg></button><button type="button" data-step="1" aria-label="Next page" disabled><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><button type="button" data-zoom="-1" aria-label="Zoom out" disabled><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg></button><button type="button" data-zoom="1" aria-label="Zoom in" disabled><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg></button><button type="button" id="dark" aria-pressed="false" class="wide" disabled>Dark pages</button><a class="wide" href="${pdf}" target="_blank" rel="noopener">Open PDF<span class="sr"> (opens in a new tab)</span></a></div></div>
    <div class="ms-pages" id="pages" tabindex="0" role="region" aria-label="Manuscript pages"><p class="ms-msg" id="msg">Loading the manuscript. If it doesn’t appear, <a href="${pdf}">open the PDF</a> instead.</p></div>
  </section>
  <p class="ms-note">${p.complete ? 'This is the full paper.' : 'This website copy leaves out the appendices, which hold forms and personal details.'}</p>
</div>
</div>
${shown.length > 1 ? `<a class="ms-next" href="../${next.slug}/"><span class="m">Next paper</span><b>${esc(next.name)}</b>${go}</a>` : ''}
</main>`}));
});

if (sub) {
  for (const f of ['fonts', 'manuscripts', 'pdfjs', 'research.css', 'motion.css', 'research.js']) cpSync(join(root, f), join(out, f), {recursive: true, filter: s => !s.endsWith('.DS_Store')});
  writeFileSync(join(out, '_headers'), `/*\n  Content-Security-Policy: default-src 'none'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob:; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'\n  X-Frame-Options: DENY\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n\n/manuscripts/*\n  ! Content-Security-Policy\n`);
} else {
  const file = join(out, 'index.html'), a = '<!-- research:start -->', b = '<!-- research:end -->', h = readFileSync(file, 'utf8');
  if (!h.includes(a) || !h.includes(b)) { console.error('index.html has lost its research markers'); process.exit(1); }
  writeFileSync(file, h.slice(0, h.indexOf(a) + a.length) + '\n    ' + shown.map(brief).join('\n    ') + '\n    ' + h.slice(h.indexOf(b)));
  if (live) for (const p of held) rmSync(join(out, p.pdf), {force: true});
  writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', 'research/', ...papers.filter(ready).map(p => `research/${p.slug}/`)].map(u => `  <url><loc>${HOME}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
}
if (sub) for (const p of held) rmSync(join(out, p.pdf), {force: true});
console.log(`${shown.length} research pages built`); for (const p of held) console.log(live ? `Left out: ${p.name} (${p.hold ? 'on hold' : 'no contributions added yet'})` : `Not live: ${p.name} ${p.hold ? 'is on hold' : 'needs your contributions'}`);
