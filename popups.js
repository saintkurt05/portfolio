// The pop-ups: eight case studies, all with the same nine sections, plus credentials, all experience and cybersecurity. Also the page's #addresses and its copy buttons.
// The words are in content.js, the styles in popups.css. Uses $, esc, copy, toast, ROOT and motionOff from site.js.
{
  const li = a => a.map(x => `<li>${esc(x)}</li>`).join(''), chips = a => `<ul class="chips m">${li(a)}</ul>`;
  const tab = ' target="_blank" rel="noopener"', nt = '<span class="sr"> (opens in a new tab)</span>';
  const url = h => esc(/^(#|\w+:)/.test(h) ? h : ROOT + h), arrow = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>';
  const title = t => `<h2 id="box-title" tabindex="-1">${esc(t)}</h2>`;
  // cls 'btn pri', 'btn' or 'tl' (a text link)
  const act = ([label, href, out], cls) => `<a class="${cls}" href="${url(href)}"${out ? tab : ''}>${esc(label)}${cls === 'btn pri' ? arrow : ''}${out ? nt : ''}</a>`;

  /* ---------- case studies ---------- */
  const PROJECT = {salttech, seatrack, quakescape, quercetin:research}, ORDER = cases.map(c => c.id);
  const STATION = {'#robot':'robot', '#chair':'chair', '#planner':'planner', '#molecule':'molecule', '#guess':'shallot', '#balatro':'balatro'};
  const outside = h => !/^#/.test(h), demos = c => (c.demo || []).map(([label, href]) => [label, href, outside(href)]);
  const photos = c => `<div class="cs-photos" tabindex="0" role="group" aria-label="Photos">${c.photos.map(([s, w, h, a, t]) => `<figure style="--r:${(w / h).toFixed(3)}"><img src="${url(s)}" width="${w}" height="${h}" alt="${esc(a)}"><figcaption>${esc(t)}</figcaption></figure>`).join('')}</div>`;
  const picture = c => c.photos ? photos(c) : `<img src="${url(c.cover)}" width="1200" height="750" alt="${esc(c.coverAlt)}">`;
  // the unit after a figure is set smaller: 154 s
  const figure = ([n, t]) => { const [, a, b] = n.match(/^(.*\d) ([a-z].*)$/i) || [0, n, '']; return `<li><b>${esc(a)}${b ? `<small> ${esc(b)}</small>` : ''}</b><span>${esc(t)}</span></li>`; };
  // an award shows the place first; the project's own wording says who entered it
  const fact = (c, [k, v]) => { const a = k === 'Award' && PROJECT[c.id]?.award; return `<div><dt class="m">${esc(k)}</dt><dd>${esc(a ? a.place : v)}${a ? `<small>${esc(a.event)}</small>` : ''}</dd></div>`; };
  const poster = c => { const p = PROJECT[c.id]?.poster; return p ? `<div class="cs-poster"><a class="bx-poster" href="${url(p.full)}"${tab}><i class="bx-img"><img src="${url(p.thumb)}" width="720" height="460" loading="lazy" alt="Top of the ${esc(c.name)} research poster"></i><span class="m">View full poster${nt}</span></a>${p.note ? `<p class="bx-note">${esc(p.note)}</p>` : ''}</div>` : ''; };
  const results = c => {
    const a = PROJECT[c.id]?.award, p = poster(c), figs = c.results.length ? `<ul class="cs-figs">${c.results.map(figure).join('')}</ul>` : '';
    if (!figs && !c.resultsNote) return '';
    const text = (c.resultsNote ? `<p class="cs-warn">${esc(c.resultsNote)}</p>` : '') + (a ? `<p class="cs-award"><b>${esc(a.place)}</b>${esc(a.event)}</p>` : '');
    return figs + (text || p ? `<div class="cs-proof${p ? ' cs-two' : ''}"><div>${text}</div>${p}</div>` : '');
  };
  const demo = c => {
    const d = demos(c); if (!d.length) return '';
    const lines = d.map(([, h]) => siteCopy?.lab?.stations?.[STATION[h]]?.line).filter(Boolean).join(' ') || c.demoLine || (outside(d[0][1]) ? featured.flow.join('. ') + '.' : '');
    return `<div class="cs-demo"><div class="cs-thumb"><img src="${url(c.cover)}" width="1200" height="750" loading="lazy" alt=""></div><div class="cs-try"><p>${esc(lines)}</p><p class="go2">${d.map((x, i) => act(x, i ? 'btn' : 'btn pri')).join('')}</p></div></div>`;
  };
  // [name, content]. Every project shows all nine; one with nothing confirmed yet says TBD
  const sections = c => [
    ['Overview', c.overview && `<p class="cs-lead">${esc(c.overview)}</p>`],
    ['Problem', c.problem && `<p>${esc(c.problem)}</p>`],
    ['My contribution', c.contribution.length && `<ul class="cs-mine">${li(c.contribution)}</ul>`],
    ['Team involvement', c.team && `<p>${esc(c.team)}</p>`],
    ['Design process', c.process.length && `<ol class="cs-steps">${c.process.map(([a, b], i) => `<li><i aria-hidden="true">${i + 1}</i><div><b>${esc(a)}</b><p>${esc(b)}</p></div></li>`).join('')}</ol>`],
    ['Technologies', c.tech.length && `<ul class="cs-techs">${c.tech.map(([k, a]) => `<li><span>${esc(k)}</span>${chips(a)}</li>`).join('')}</ul>`],
    ['Results', results(c)],
    ['Lessons learned', c.lessons.length && `<ul class="bx-dots">${li(c.lessons)}</ul>`],
    ['Interactive demo', demo(c)]
  ].map(([n, html]) => [n, html || '<p>TBD</p>']);
  const study = c => {
    const list = sections(c), index = `<ul>${list.map(([n], i) => `<li><button type="button" data-to="${i}">${esc(n)}</button></li>`).join('')}</ul>`;
    const d = demos(c), own = new Set(d.map(x => x[1])), links = c.links.filter(x => !own.has(x[1])), formal = PROJECT[c.id]?.title || c.tagline, next = cases[(cases.indexOf(c) + 1) % cases.length];
    return `<div class="cs-cover">${picture(c)}</div>
      <header class="cs-head">${title(c.name)}<p class="bx-full">${esc(formal)}</p>${c.when ? `<p class="m bx-meta">${esc(c.when)} · ${esc(c.where)}</p>` : ''}${c.tags ? chips(c.tags) : ''}
        <p class="go2">${d.map((x, i) => act(x, i ? 'btn' : 'btn pri')).join('')}${links.map((x, i) => act(x, i ? 'tl' : 'btn')).join('')}</p>
        <dl class="cs-facts">${c.facts.filter(f => f[1]).map(f => fact(c, f)).join('')}</dl></header>
      <div class="cs-main"><nav class="cs-index" aria-label="On this page">${index}</nav><details class="cs-toc"><summary>On this page</summary>${index}</details>
        <div class="cs-text">${list.map(([n, html], i) => `<section data-s="${i}"><h3 tabindex="-1">${esc(n)}</h3>${html}</section>`).join('')}</div></div>
      <a class="cs-next" href="#${next.id}"><span class="m">Next project</span><b>${esc(next.name)}</b>${arrow}</a>`;
  };

  /* ---------- the other pop-ups ---------- */
  const link = x => { const out = outside(x.link); return `<li><a class="tl" href="${url(x.link)}"${out ? tab : ''}>${esc(x.name)}${out ? nt : ''}</a><small>${esc(x.meta)}</small>${esc(x.text)}</li>`; };
  const group = (t, a, none) => `<h3>${t}</h3>${a.length ? `<ul class="bx-rows">${a.map(link).join('')}</ul>` : `<p>${none}</p>`}`;
  const code = [{name:'Balatro Assist', meta:'C · Coursework', text:'Poker-hand scorer, playable on this site.', link:GITHUB + '/Machine-Project-for-CCPROG1-BALATRO-ASSIST'}, ...repos.map(r => ({...r, meta:r.kind}))];
  const pic = i => `<a class="bx-poster" href="${url(i.src)}"${tab}><img src="${url(i.src)}" width="${i.w}" height="${i.h}" loading="lazy" alt="${esc(i.alt)}"><span class="m">View full size${nt}</span></a>`;
  const BOX = {
    ...Object.fromEntries(cases.map(c => [c.id, [c.kind, () => study(c)]])),
    credentials: ['Credentials', () => `${title('Scholarships and certificates')}<div class="bx-cols"><div>
      <h3>Scholarships</h3><ul class="bx-rows">${scholarships.map(s => `<li><b>${esc(s.name)}</b>${s.text ? `<small>${esc(s.text)}</small>` : ''}</li>`).join('')}</ul>
      <h3>Education</h3><ul class="bx-rows">${education.map(e => `<li><img class="bx-seal" src="${url(e.seal)}" width="58" height="58" alt="" loading="lazy"><b>${esc(e.school)}</b><small>${esc(e.program)}</small><small>${esc(e.when)}. ${esc(e.note)}</small></li>`).join('')}</ul>
      <h3>Achievements</h3><ul class="bx-rows">${recruiter.wins.map(([a, b]) => `<li><b>${esc(a)}</b><small>${esc(b)}</small></li>`).join('')}</ul></div>
      <div><h3>${esc(cert.name)}</h3><p><strong>${esc(cert.full)}</strong><br>${esc(cert.issuer)}, ${esc(cert.date)}<br>${esc(cert.venue)}</p>${pic(cert.img)}<p class="bx-gap">${esc(cert.note)}</p>${chips(cert.topics)}
      <p class="go2"><button class="sm" type="button" data-copy="${esc(cert.id)}">Copy credential ID ${esc(cert.id)}</button></p>
      <h3>${esc(diploma.name)}</h3><p>${esc(diploma.issuer)}</p></div></div>`],
    'all-experience': ['Experience', () => `${title('All experience')}<ul class="bx-rows bx-jobs">${experience.map(e => `<li><p class="m">${esc(e.when === KIND[e.type] ? e.when : e.when + ' · ' + KIND[e.type])}</p><div><b>${esc(e.org)}</b><small>${esc(e.role)}</small>${e.sub ? `<small class="bx-dim">${esc(e.sub)}</small>` : ''}${e.points ? `<ul class="bx-dots">${li(e.points)}</ul>` : ''}${e.img ? pic(e.img) : ''}</div></li>`).join('')}</ul><h3>Strengths</h3>${chips(strengths)}`],
    security: ['Cybersecurity', () => `${title('My cybersecurity work so far')}<p class="bx-full">I’m in my first year, so this page is short on purpose. It lists only what I’ve finished, and it grows as I do.</p><div class="bx-cols"><div>${group('Security tools', security.tools, 'None yet.')}${group('Labs and write-ups', security.labs, 'None published yet. Finished labs and write-ups will be listed here.')}</div><div>${group('Certificates and learning', security.certs, 'None yet.')}<p class="bx-gap"><strong>Learning now:</strong> ${developing.map(esc).join(', ')}</p>${group('GitHub repositories', code, 'None yet.')}</div></div>`]
  };

  /* ---------- addresses ---------- */
  // demos have their own addresses, and addresses from the old 3D room still lead somewhere useful
  const DEMO = {robot:'robot', chair:'chair', planner:'planner', molecule:'molecule', guess:'shallot', balatro:'balatro', playground:'password', cipher:'cipher', models:''};
  const OLD = {room:'top', background:'experience', education:'about', strengths:'about', projects:'work', cases:'work', beyond:'stage', recruiter:'about', scholarships:'credentials', tools:'security', modeling:'stage', cybersecurity:'security', studies:'work', salt3d:'robot'};
  const has = Object.hasOwn, html = document.documentElement, box = $('box'), body = $('box-body'), prev = $('box-prev'), next = $('box-next'), kind = $('box-kind');
  let at = '', from = null, quiet = false, arriving = false, back = false, opening = false;
  prev.setAttribute('aria-label', 'Previous project'); next.setAttribute('aria-label', 'Next project');
  const heard = document.createElement('p'); heard.className = 'sr'; heard.setAttribute('role', 'status'); kind.after(heard);   // says the new title after Previous or Next

  const fill = id => {
    held = ''; at = id; const isCase = ORDER.includes(id); kind.textContent = BOX[id][0]; body.innerHTML = BOX[id][1]();
    body.classList.toggle('cs', isCase); prev.hidden = next.hidden = !isCase; box.scrollTop = 0; mark(); window.motionScan?.(body);
  };
  const open = (id, still) => {
    fill(id); if (!box.open) { box.classList.toggle('still', !!still); box.append(toast); box.showModal(); html.classList.add('dlg-open'); }   // the "Copied" message must sit inside the open dialog to be seen
    $('box-title').focus({preventScroll:true});
  };
  const shut = () => { if (box.open) { quiet = true; box.close(); html.classList.remove('dlg-open'); } };
  const jump = id => {
    const t = $(id); if (!t) return; t.scrollIntoView({behavior:arriving || motionOff() ? 'instant' : 'smooth', block:'start'});
    const h = t.querySelector('h1,h2') || t; if (!h.hasAttribute('tabindex')) h.tabIndex = -1; h.focus({preventScroll:true});   // Tab goes on from here
  };
  const PLACE = {balatro:'balatro', playground:'playground', cipher:'cipher'};   // these have their own sections; the rest are in the demo box
  const demoAt = id => { if (DEMO[id]) window.labPick?.(DEMO[id]); jump(PLACE[id] || 'try'); };
  // the project's picture on the page grows into the cover, and shrinks back on closing
  const card = id => [...document.querySelectorAll(`a[href="#${id}"]`)].filter(a => !box.contains(a)).map(a => a.closest('.pic') || a.closest('article,li,.row')?.querySelector('.pic')).find(Boolean);
  const swap = (update, id) => { const p = ORDER.includes(id) && card(id); return p && window.motionSwap ? window.motionSwap(update, p) : update(); };
  const leave = () => { if (box.open) swap(() => box.close(), at); };
  // true when this address needs more than the browser's own jump
  const route = id => {
    id = has(OLD, id) ? OLD[id] : id;
    if (has(BOX, id)) { open(id); return true; }
    shut(); if (has(DEMO, id)) { demoAt(id); return true; }
    if (id && (arriving || id !== location.hash.slice(1)) && $(id)) { jump(id); return true; }
    return false;
  };
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-copy]'); if (c) return copy(c.dataset.copy, 'Copied');
    const a = e.target.closest('a[href^="#"]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const id = a.hash.slice(1), inBox = box.contains(a); if (!has(BOX, id) && !has(DEMO, id) && !inBox) return;
    e.preventDefault();
    if (has(BOX, id)) {
      // a transition may run this a moment later, so skip it if the visitor has already gone back
      const show = still => { opening = false; if (location.hash === '#' + id) open(id, still); };
      if (box.open) { history.replaceState(history.state, '', '#' + id); return swapStep(() => show()); }
      history[opening ? 'replaceState' : 'pushState']({box:1}, '', '#' + id); from = a; opening = true;   // a double click adds one step, not two
      return swap(() => show(ORDER.includes(id) && !!card(id)), id);
    }
    shut(); history[inBox ? 'replaceState' : 'pushState'](null, '', '#' + id); has(DEMO, id) ? demoAt(id) : jump(id);
  });
  // one case study to the next: the covers cross-fade
  const swapStep = update => window.motionSwap && ORDER.includes(at) ? window.motionSwap(update) : update();
  const step = d => swapStep(() => { if (!box.open) return; const id = ORDER[(ORDER.indexOf(at) + d + ORDER.length) % ORDER.length]; history.replaceState(history.state, '', '#' + id); fill(id); heard.textContent = $('box-title').textContent; });
  prev.addEventListener('click', () => step(-1)); next.addEventListener('click', () => step(1));
  $('box-close').addEventListener('click', leave);
  box.addEventListener('cancel', e => { if (e.target === box && e.cancelable) { e.preventDefault(); leave(); } });
  box.addEventListener('click', e => { if (e.target === box) leave(); });
  box.addEventListener('close', () => {
    if (box.open) return; document.body.append(toast); html.classList.remove('dlg-open'); if (quiet) { quiet = false; return; }
    if (history.state?.box) { back = true; history.back(); } else history.replaceState(null, '', location.pathname + location.search);
    from?.focus({preventScroll:true});
  });
  addEventListener('popstate', () => {
    opening = false;
    if (back) { back = false; return; }   // our own step back after closing: the page is already in the right place
    const id = location.hash.slice(1), to = has(OLD, id) ? OLD[id] : id;
    if (has(BOX, to)) open(to); else if (box.open) { shut(); from?.focus({preventScroll:true}); } else route(id);
  });
  addEventListener('load', () => { arriving = true; route(location.hash.slice(1)); arriving = false; });   // links from elsewhere land at once

  /* ---------- section index: scrolls inside the dialog and leaves the address alone ---------- */
  const bar = () => box.querySelector('.box-bar').offsetHeight, topOf = el => el.getBoundingClientRect().top - box.getBoundingClientRect().top;
  let held = '';   // the index item just pressed stays marked until the visitor scrolls
  ['wheel', 'touchmove', 'keydown'].forEach(n => box.addEventListener(n, () => { held = ''; }, {passive:true}));
  const mark = () => {
    const all = [...body.querySelectorAll('section[data-s]')]; if (!all.length) return; const end = box.scrollTop > 0 && box.scrollTop + box.clientHeight >= box.scrollHeight - 4;
    const now = all.find(s => s.dataset.s === held) || (end ? all.at(-1) : all.filter(s => topOf(s) <= bar() + 90).at(-1) || all[0]);
    body.querySelectorAll('[data-to]').forEach(b => { if (b.dataset.to === now.dataset.s) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
  };
  let raf = 0; box.addEventListener('scroll', () => { raf ||= requestAnimationFrame(() => { raf = 0; mark(); }); }, {passive:true});
  body.addEventListener('click', e => {
    const b = e.target.closest('[data-to]'); if (!b) return; held = b.dataset.to; mark(); b.closest('details')?.removeAttribute('open');
    const s = body.querySelector(`section[data-s="${b.dataset.to}"]`); s.querySelector('h3').focus({preventScroll:true});
    box.scrollTo({top:box.scrollTop + topOf(s) - bar() - 28, behavior:motionOff() ? 'instant' : 'smooth'});
  });
}
