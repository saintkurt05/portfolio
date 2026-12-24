// Makes the page's interactive parts work. The words in the pop-ups are in content.js.
const ROOT = '';   // where img, files, sounds and balatro.js are; '' once this page is the front page
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const calmQ = matchMedia('(prefers-reduced-motion: reduce)'), motionOff = () => calmQ.matches;
const toast = $('toast'), say = msg => { toast.textContent = msg; toast.classList.add('on'); clearTimeout(say.t); say.t = setTimeout(() => toast.classList.remove('on'), 2200); };
const copy = async (text, ok) => { try { await navigator.clipboard.writeText(text); say(ok); } catch { say('Copy blocked: ' + text); } };

/* ---------- pop-ups ---------- */
{
  const li = a => a.map(x => `<li>${esc(x)}</li>`).join(''), chips = a => `<ul class="chips m">${li(a)}</ul>`;
  const fig = (n, t) => `<div class="fig"><b>${n}</b>${t}</div>`, tab = ' target="_blank" rel="noopener"', nt = '<span class="sr"> (opens in a new tab)</span>';
  const poster = c => c.poster ? `<a class="poster" href="${ROOT + c.poster.full}"${tab}><i class="tint"><img src="${ROOT + c.poster.thumb}" width="720" height="460" loading="lazy" alt="Top of the ${esc(c.short)} research poster"></i><span class="m">View full poster${nt}</span></a>${c.poster.note ? `<p class="note" style="margin-top:10px">${esc(c.poster.note)}</p>` : ''}` : '';
  const FACTS = {
    salttech: ['Reported results, average of 5 trials', fig('80.58%', 'Average salt recovery rate') + fig('154 s', 'Average harvest time, 7 × 4 ft pan with 1 kg of salt')],
    seatrack: ['Results reported in the paper', fig('98.33%', 'Attendance entries matching expected records, 118 of 120') + fig('95.00%', 'Mean seat-detection accuracy across 10 trials') + fig('0.6 vs 4.8 min', 'Attendance time per session, SEATRACK vs manual, over 20 sessions (87.5% less)') + fig('98.9%', 'Uptime over 30 hours of continuous operation') + fig('4.45 / 5', 'Overall user satisfaction, Likert grand mean') + '<div>One-way ANOVA found significant differences from manual attendance in correctness, time, efficiency and consistency (p &lt; .001).</div><div>Tested with a 12-seat prototype in a controlled classroom setting.</div>'],
    quercetin: ['Results reported by the study', fig('−10.1 kcal/mol', 'Docking binding energy with S100A8') + fig('−9.5 kcal/mol', 'Docking binding energy with KEAP1/NRF2') + fig('92.78%', 'Anti-inflammatory inhibition, fresh shallot skin. The study’s NSAID control reached 89.00%.') + '<div>Predicted high gastrointestinal absorption and compliance with five standard oral drug-likeness filters. The study also reported predicted antioxidant activity compared with prednisone.</div><div><b>These are research results from a school study, including computer predictions. They are not clinical evidence, and quercetin is not an approved or proven treatment for lupus.</b></div>'],
    quakescape: ['Findings', '<div>The proposal sets out research questions and a validation plan. No measured results are reported for the proposal or the app, so none are shown here.</div>']
  };
  const TRY = {salttech:['#robot','Drive the robot'], seatrack:['#chair','Try the chair'], quercetin:['#molecule','Turn the molecule','#guess','Play the shallot game'], quakescape:['#planner','Try the planner']};
  const go = id => TRY[id] ? `<p class="go2">${TRY[id].map((x, i, a) => i % 2 ? '' : `<a class="btn${i ? '' : ' pri'}" href="${x}">${a[i + 1]}</a>`).join('')}</p>` : '';
  const project = c => `<h2 id="box-title">${esc(c.short)}</h2><p class="full">${esc(c.title)}</p><p class="m meta">${esc(c.when)} · ${esc(c.where)}</p>${go(c.id)}
    <div class="cols"><div>
      ${c.question ? `<h3>Research question</h3><p>${esc(c.question)}</p>` : ''}
      <h3>${c.question ? 'Why it matters' : 'The problem'}</h3><p>${esc(c.problem)}</p>
      <h3>My role${c.myRole ? ': ' + esc(c.myRole) : ''}</h3><ul class="dots">${li(c.role)}</ul>${[c.collab, c.team].filter(Boolean).map(t => `<p class="note" style="margin-top:12px">${esc(t)}</p>`).join('')}
      <h3>Methods and tools</h3><ul class="rows">${c.methods.map(([m, d, t]) => `<li><b>${esc(m)}</b><small>${esc(d)}</small>${chips(t)}</li>`).join('')}</ul>
    </div><div>
      <p class="award"><b>${esc(c.award.place)}</b>${esc(c.award.event)}</p>${poster(c)}
      <h3>${FACTS[c.id][0]}</h3><div class="rows">${FACTS[c.id][1]}</div>
    </div></div>`;
  const link = x => { const out = x.link[0] !== '#'; return `<li><a href="${esc(x.link)}"${out ? tab : ''}><b>${esc(x.name)}</b>${out ? nt : ''}</a><small>${esc(x.meta)}</small>${esc(x.text)}</li>`; };
  const group = (t, a, none) => `<h3>${t}</h3>${a.length ? `<ul class="rows">${a.map(link).join('')}</ul>` : `<p>${none}</p>`}`;
  const code = [{name:'Balatro Assist', meta:'C · Coursework', text:'Poker-hand scorer, playable on this site.', link:GITHUB + '/Machine-Project-for-CCPROG1-BALATRO-ASSIST'}, ...repos.map(r => ({...r, meta:r.kind}))];
  const pic = i => `<a class="poster" href="${ROOT + i.src}"${tab}><img src="${ROOT + i.src}" width="${i.w}" height="${i.h}" loading="lazy" alt="${esc(i.alt)}"><span class="m">View full size${nt}</span></a>`;
  const f = featured;
  const BOX = {
    salttech: ['Robotics · Arduino prototype', () => project(salttech)], seatrack: [seatrack.area, () => project(seatrack)], quakescape: [quakescape.area, () => project(quakescape)], quercetin: [research.area, () => project(research)],
    photosynthesis: [f.kind, () => `<h2 id="box-title">${f.name}</h2><p class="full">${esc(f.text)}</p><p class="go2"><a class="btn pri" href="${f.live}"${tab}>Try the live booth${nt}</a><a class="btn" href="${f.link}"${tab}>${esc(f.label)}${nt}</a></p>
      <div class="cols"><div><h3>Credits</h3><ul class="rows"><li><b>Project lead</b><small><a href="${f.lead.link}"${tab}>${esc(f.lead.name)}${nt}</a></small></li><li><b>My role</b><small>${esc(f.role)}</small></li><li><b>Team</b><small>${esc(f.size)} · ${esc(f.built)}</small></li><li><b>Team result</b><small>${esc(f.result)}</small></li></ul></div>
      <div><h3>How it works</h3><ul class="dots">${li(f.flow)}</ul><h3>Features Sean has since added</h3>${chips(f.later)}</div></div>`],
    credentials: ['Credentials', () => `<h2 id="box-title">Scholarships and certificates</h2><div class="cols"><div>
      <h3>Scholarships</h3><ul class="rows">${scholarships.map(s => `<li><b>${esc(s.name)}</b>${s.text ? `<small>${esc(s.text)}</small>` : ''}</li>`).join('')}</ul>
      <h3>Education</h3><ul class="rows">${education.map(e => `<li><img class="seal" src="${ROOT + e.seal}" alt="" loading="lazy"><b>${esc(e.school)}</b><small>${esc(e.program)}</small><small>${esc(e.when)}. ${esc(e.note)}</small></li>`).join('')}</ul>
      <h3>Achievements</h3><ul class="rows">${recruiter.wins.map(([a, b]) => `<li><b>${esc(a)}</b><small>${esc(b)}</small></li>`).join('')}</ul></div>
      <div><h3>${esc(cert.name)}</h3><p><b style="color:#fff;font-weight:500">${esc(cert.full)}</b><br>${esc(cert.issuer)}, ${esc(cert.date)}<br>${esc(cert.venue)}</p>${pic(cert.img)}<p style="margin:14px 0">${esc(cert.note)}</p>${chips(cert.topics)}
      <p class="go2"><button class="sm" type="button" data-copy="${esc(cert.id)}">Copy credential ID ${esc(cert.id)}</button></p>
      <h3>${esc(diploma.name)}</h3><p>${esc(diploma.issuer)}</p></div></div>`],
    'all-experience': ['Experience', () => `<h2 id="box-title">All experience</h2><ul class="rows">${experience.map(e => `<li><p class="m b">${esc(e.when === KIND[e.type] ? e.when : e.when + ' · ' + KIND[e.type])}</p><b>${esc(e.org)}</b><small>${esc(e.role)}</small>${e.sub ? `<small>${esc(e.sub)}</small>` : ''}${e.points ? `<ul class="dots" style="margin-top:8px">${li(e.points)}</ul>` : ''}${e.img ? `<div style="max-width:520px">${pic(e.img)}</div>` : ''}</li>`).join('')}</ul><h3>Strengths</h3>${chips(strengths)}`],
    security: ['Cybersecurity', () => `<h2 id="box-title">My cybersecurity work so far</h2><p class="full">I’m in my first year, so this page is short on purpose. It lists only what I’ve finished, and it grows as I do.</p><div class="cols"><div>${group('Security tools', security.tools, 'None yet.')}${group('Labs and write-ups', security.labs, 'None published yet. Finished labs and write-ups will be listed here.')}</div><div>${group('Certificates and learning', security.certs, 'None yet.')}<p style="margin-top:12px"><b style="color:#fff;font-weight:500">Learning now:</b> ${developing.map(esc).join(', ')}</p>${group('GitHub repositories', code, 'None yet.')}</div></div>`]
  };
  // demos have their own addresses, and addresses from the old 3D room still lead somewhere useful
  const DEMO = {chair:'seatrack', robot:'robot', planner:'quakescape', molecule:'quercetin', guess:'shallot', models:''};
  const OLD = {room:'top', background:'experience', education:'about', strengths:'about', projects:'work', cases:'work', beyond:'stage', recruiter:'about', scholarships:'credentials', tools:'security', modeling:'stage', cybersecurity:'security', studies:'work', salt3d:'robot'};
  const ORDER = ['salttech', 'seatrack', 'quakescape', 'quercetin', 'photosynthesis'];
  const box = $('box'), body = $('box-body'); let at = '', from = null, quiet = false, arriving = false;
  const fill = id => { at = id; $('box-kind').textContent = BOX[id][0]; body.innerHTML = BOX[id][1](); const n = ORDER.includes(id); $('box-prev').hidden = $('box-next').hidden = !n; box.scrollTop = 0; };
  const open = id => { fill(id); if (!box.open) { box.showModal(); document.documentElement.classList.add('dlg-open'); } $('box-close').focus({preventScroll:true}); };
  const shut = () => { if (box.open) { quiet = true; box.close(); } };
  const jump = id => { const t = $(id); if (!t) return; t.scrollIntoView({behavior:arriving || motionOff() ? 'instant' : 'smooth', block:'start'}); };
  const demo = id => { if (DEMO[id]) document.querySelector(`[data-model=${DEMO[id]}]`).click(); jump('try'); };
  // true when this address needs more than the browser's own jump
  const route = id => {
    id = OLD[id] || id;
    if (Object.hasOwn(BOX, id)) { open(id); return true; }
    shut(); if (Object.hasOwn(DEMO, id)) { demo(id); return true; }
    if (id && (arriving || id !== location.hash.slice(1)) && $(id)) { jump(id); return true; }
    return false;
  };
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-copy]'); if (c) return copy(c.dataset.copy, 'Copied');
    const a = e.target.closest('a[href^="#"]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const id = a.hash.slice(1), special = Object.hasOwn(BOX, id) || Object.hasOwn(DEMO, id), inBox = box.contains(a); if (!special && !inBox) return;
    e.preventDefault();
    if (Object.hasOwn(BOX, id)) { if (!box.open) from = a; history[box.open ? 'replaceState' : 'pushState']({box:1}, '', '#' + id); return open(id); }
    shut(); history[inBox ? 'replaceState' : 'pushState'](null, '', '#' + id); special ? demo(id) : jump(id);
  });
  const step = d => { const id = ORDER[(ORDER.indexOf(at) + d + ORDER.length) % ORDER.length]; history.replaceState(history.state, '', '#' + id); fill(id); };
  $('box-prev').addEventListener('click', () => step(-1)); $('box-next').addEventListener('click', () => step(1));
  $('box-close').addEventListener('click', () => box.close());
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
  box.addEventListener('close', () => {
    document.documentElement.classList.remove('dlg-open'); if (quiet) { quiet = false; return; }
    if (history.state?.box) history.back(); else history.replaceState(null, '', location.pathname + location.search);
    from?.focus({preventScroll:true});
  });
  addEventListener('popstate', () => { const id = location.hash.slice(1); if (Object.hasOwn(BOX, OLD[id] || id)) open(OLD[id] || id); else if (box.open) shut(); else route(id); });
  addEventListener('load', () => { arriving = true; route(location.hash.slice(1)); arriving = false; });   // links from elsewhere land at once
}

/* ---------- sound: off until the visitor turns it on ---------- */
{
  const btn = $('sound-btn'), KEY = 'kurt-sound', AC = window.AudioContext || window.webkitAudioContext;
  const FX = {click:.16, card:.2, salt:.1, lid:.2, win:.22, motor:.02}, last = {}, bank = {};
  let on = false, ctx = null, out = null, hum = null, driving = false;
  const load = async n => {
    const buf = await ctx.decodeAudioData(await (await fetch(`${ROOT}sounds/${n}.mp3`)).arrayBuffer()), d = buf.getChannelData(0);
    let peak = 1e-4, sum = 0; for (const v of d) { const a = Math.abs(v); if (a > peak) peak = a; sum += a * a; }
    let i = 0; if (n !== 'motor') while (i < d.length && Math.abs(d[i]) < peak * .1) i++;
    bank[n] = {buf, at:Math.max(0, i / buf.sampleRate - .006), gain:Math.min(12, FX[n] / (n === 'motor' ? Math.sqrt(sum / d.length) : peak))};
    if (n === 'motor') motor(driving);
  };
  const motor = v => {
    driving = v; const s = bank.motor; if (!s) return;
    if (!hum) { if (!v) return; const src = ctx.createBufferSource(); hum = ctx.createGain(); hum.gain.value = 0; src.buffer = s.buf; src.loop = true; src.connect(hum); hum.connect(out); src.start(); }
    hum.gain.cancelScheduledValues(0); hum.gain.setTargetAtTime(v ? s.gain : 0, ctx.currentTime, .07);
  };
  const play = n => {
    const s = bank[n], now = performance.now(); if (!on || !s || ctx.state !== 'running' || now - (last[n] || 0) < (n === 'salt' ? 110 : 40)) return; last[n] = now;
    const src = ctx.createBufferSource(), g = ctx.createGain(); src.buffer = s.buf; src.playbackRate.value = n === 'win' ? 1 : .94 + Math.random() * .12; g.gain.value = s.gain; src.connect(g); g.connect(out); src.start(0, s.at);
  };
  const start = () => { if (!ctx) { ctx = new AC(); out = ctx.createGain(); out.connect(ctx.destination); Object.keys(FX).forEach(n => load(n).catch(e => console.warn('Sound:', n, e))); } ctx.resume(); };
  const paint = () => { btn.setAttribute('aria-pressed', on); btn.lastElementChild.textContent = on ? 'Sound on' : 'Sound off'; };
  window.sfx = {play, motor:v => ctx ? motor(v) : driving = v};
  if (!AC) btn.hidden = true;
  btn.addEventListener('click', () => { on = !on; paint(); try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch {} if (on) start(); else ctx?.suspend(); });
  document.addEventListener('visibilitychange', () => { if (ctx && on) document.hidden ? ctx.suspend() : ctx.resume(); });
  document.addEventListener('click', e => { const b = e.target.closest?.('button,.btn'); if (b && !b.closest('#sound-btn,#salt-lid,#lab-card,.pad,.tw')) play('click'); }, true);
  let saved; try { saved = localStorage.getItem(KEY); } catch {}
  if (saved === 'on') { on = true; const wake = e => { ['pointerup', 'keydown'].forEach(n => removeEventListener(n, wake, true)); if (on && !e.target.closest?.('#sound-btn')) start(); }; ['pointerup', 'keydown'].forEach(n => addEventListener(n, wake, true)); }
  paint();
}

/* ---------- 3D demos: three.js loads when the visitor gets near ---------- */
let file3d; const load3d = () => file3d ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'lab3d.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
const box3d = $('lab');
{
  const box = box3d, cv = $('lab-cv'), msg = $('lab-msg'); let lab = null, near = false, card = false, sit = false, model = 'seatrack', part = '';
  const LABEL = {seatrack:'3D model of the SEATRACK chair', quercetin:'3D model of the quercetin molecule', shallot:'3D model of a shallot cut open, showing its skin, flesh, roots and shoots', quakescape:'3D model of a sample school floor with ten rooms, two exits and the safest route marked. The controls beside it do the same things.'};
  const CLASS = {seatrack:'m-chair', robot:'m-robot', quakescape:'m-quake', quercetin:'m-molecule', shallot:'m-shallot'};
  const parts = () => lab?.set(Object.fromEntries(['skin', 'flesh', 'roots', 'shoots'].map(k => [k, +(k === part)])));
  const fail = () => { box.classList.add('no3d'); msg.hidden = false; msg.textContent = 'The 3D model can’t run in this browser. The controls beside it still work.'; };
  const read = () => {
    $('lr-card').textContent = card ? 'Student identified' : 'No card'; $('lr-seat').textContent = sit ? 'Occupied' : 'Empty';
    const r = $('lr-res'), ok = card && sit; r.textContent = ok ? 'Present' : card ? 'Not marked: seat is empty' : sit ? 'Not marked: no ID' : 'Waiting'; r.className = ok ? 'ok' : '';
    $('lab-card').setAttribute('aria-pressed', card); $('lab-sit').setAttribute('aria-pressed', sit);
    $('lab-card').textContent = card ? 'Remove ID card' : 'Tap ID card'; $('lab-sit').textContent = sit ? 'Leave the seat' : 'Take the seat';
    lab?.set({card:+card, sit:+sit});
  };
  $('lab-card').addEventListener('click', () => { card = !card; window.sfx.play('card'); read(); });
  $('lab-sit').addEventListener('click', () => { sit = !sit; read(); });
  const flip = e => { const on = e.currentTarget.getAttribute('aria-pressed') !== 'true'; e.currentTarget.setAttribute('aria-pressed', on); return on; };
  $('lab-oh').addEventListener('click', e => { const on = flip(e); e.currentTarget.textContent = on ? 'Stop highlighting' : 'Highlight OH groups'; if (on && $('lab-h').getAttribute('aria-pressed') === 'true') $('lab-h').click(); lab?.set({oh:+on}); });
  $('lab-h').addEventListener('click', e => { const off = flip(e); e.currentTarget.textContent = off ? 'Show hydrogens' : 'Hide hydrogens'; lab?.hydrogens(!off); });
  box.querySelectorAll('[data-turn]').forEach(b => b.addEventListener('click', () => lab?.turn(+b.dataset.turn)));
  box.querySelectorAll('[data-model]').forEach(b => b.addEventListener('click', () => {
    model = b.dataset.model; box.querySelectorAll('[data-model]').forEach(x => x.setAttribute('aria-pressed', x === b));
    for (const k in CLASS) { box.classList.toggle(CLASS[k], k === model); $('lab-' + k).hidden = k !== model; }
    msg.hidden = model === 'robot' || !!lab && !box.classList.contains('no3d');
    if (model !== 'robot') { cv.setAttribute('aria-label', LABEL[model]); lab?.model(model); }
  }));

  // shallot: guess the best part
  const art = box.querySelector('.gs-art'), best = {flesh:'Flesh reached 87.15%', roots:'Roots reached 80.10%', shoots:'Shoots reached 81.19%'};
  const guess = p => {
    part = p; box.querySelectorAll('.gs-b').forEach(b => b.setAttribute('aria-pressed', b.dataset.part === p));
    box.querySelectorAll('.gs-art [data-part],.gs-rows [data-part]').forEach(e => e.classList.toggle('on', e.dataset.part === p)); art.classList.add('has'); parts();
    $('gs-say').textContent = p === 'skin' ? 'You got it! The skin, the part people throw away, scored highest: 92.78% fresh.' : `${best[p]} at best. The skin, the part people throw away, scored highest: 92.78% fresh.`;
    $('gs-out').classList.add('on'); if (p === 'skin') window.sfx.play('win');
  };
  box.addEventListener('click', e => { const p = e.target.closest('.gs-b,.gs-art [data-part]')?.dataset.part; if (p) guess(p); });

  // QuakEscape: Dijkstra's algorithm, where smoke and crowds make a hallway cost more than its length
  const N = {}; [-4, -2, 0, 2, 4].forEach((x, i) => { N['n' + i] = [x, -1.1]; N['s' + i] = [x, 1.1]; }); N.west = [-5.7, -1.1]; N.east = [5.7, 1.1];
  const HALLS = [];   // same order as the spots in source/lab3d.src.js
  for (const r of 'ns') for (let i = 0; i < 4; i++) HALLS.push([r + i, r + (i + 1)]);
  HALLS.push(['n0', 's0'], ['n2', 's2'], ['n4', 's4'], ['n0', 'west'], ['s4', 'east']);
  const COST = [1, 6, 3], HAZ = ['', 'smoke', 'a crowd'], haz = HALLS.map(() => 0), M = 3; let from = 2;   // M: metres per unit
  const span = ([a, b]) => Math.hypot(N[a][0] - N[b][0], N[a][1] - N[b][1]) * M;
  const route = weigh => {
    const s = (from < 5 ? 'n' : 's') + from % 5, best = {[s]:0}, via = {}, open = new Set(Object.keys(N));
    while (open.size) {
      const at = [...open].reduce((a, b) => (best[b] ?? 1e9) < (best[a] ?? 1e9) ? b : a); open.delete(at);
      HALLS.forEach((h, i) => { const to = h[0] === at ? h[1] : h[1] === at ? h[0] : null; if (!to || !open.has(to)) return; const c = best[at] + span(h) * (weigh ? COST[haz[i]] : 1); if (c < (best[to] ?? 1e9) - 1e-6) { best[to] = c; via[to] = [at, i]; } });
    }
    const exit = best.west <= best.east ? 'west' : 'east', halls = [], pts = [N[exit]]; let n = exit;
    while (n !== s) { halls.unshift(via[n][1]); n = via[n][0]; pts.unshift(N[n]); }
    pts.unshift([N[s][0], from < 5 ? -2.35 : 2.35]);
    return {exit, halls, pts, m:Math.round(halls.reduce((a, i) => a + span(HALLS[i]), 1.25 * M)), bad:[...new Set(halls.map(i => haz[i]).filter(Boolean))].sort().map(h => HAZ[h]).join(' and ')};
  };
  let safe;
  const plan = (say = true) => {
    safe = route(true); const short = route(false), same = safe.halls.join() === short.halls.join() || safe.m === short.m && !short.bad;
    $('qe-room').value = from; $('qe-exit').textContent = `${safe.exit === 'west' ? 'West' : 'East'} exit, ${safe.m} m`;
    $('qe-thru').textContent = safe.bad ? safe.bad[0].toUpperCase() + safe.bad.slice(1) : 'Clear hallways'; $('qe-thru').className = safe.bad ? '' : 'ok';
    if (say) $('qe-say').textContent = same ? (safe.bad ? `This route still goes through ${safe.bad}, but every other way out costs more.` : 'This is also the shortest way out.')
      : `The shortest way is ${short.m} m but goes through ${short.bad}. ` + (safe.bad ? 'This route costs less overall.' : safe.m > short.m ? `This route is ${safe.m - short.m} m longer and avoids it.` : 'This route avoids it.');
    lab?.plan({start:from, haz:[...haz], path:safe.pts, short:same ? null : short.pts});
  };
  const tapFloor = p => { const [k, v] = p.split(':'); if (k === 'room') from = +v; else haz[v] = (haz[v] + 1) % 3; window.sfx.play('click'); plan(); };
  $('qe-room').innerHTML = Array.from({length:10}, (_, i) => `<option value="${i}">Room ${i + 1}</option>`).join('');
  $('qe-room').addEventListener('change', e => { from = +e.target.value; plan(); });
  // put it in the middle of the current route, so the route has to react
  const block = h => { const free = safe.halls.filter(i => !haz[i]); if (!free.length) { $('qe-say').textContent = 'Every hallway on this route already has something in it. Clear them to start again.'; return; } haz[free[(free.length - 1) >> 1]] = h; plan(); };
  $('qe-smoke').addEventListener('click', () => block(1)); $('qe-crowd').addEventListener('click', () => block(2));
  $('qe-clear').addEventListener('click', () => { haz.fill(0); plan(); });
  $('qe-go').addEventListener('click', () => {
    const out = () => { $('qe-say').textContent = `Everyone is out through the ${safe.exit} exit.`; };
    if (!lab || box.classList.contains('no3d')) return out();
    plan(false); $('qe-say').textContent = 'The ground is shaking: drop, cover and hold on. Then walk out along the blue arrows.'; lab.drill(out);
  });
  plan();
  read();
  const show = () => lab?.show(near && !document.hidden);
  const load = () => load3d().then(() => {
    try { lab = window.KurtLab(cv, {still:motionOff(), onPart:p => p.includes(':') ? tapFloor(p) : guess(p)}); window.kurtLab = lab; msg.hidden = true; read(); if (model !== 'robot') lab.model(model); lab.set({oh:+($('lab-oh').getAttribute('aria-pressed') === 'true')}); lab.hydrogens($('lab-h').getAttribute('aria-pressed') !== 'true'); if (part) parts(); plan(); show(); }
    catch (e) { console.warn('3D model:', e); fail(); }
  }, fail);
  new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting)) { o.disconnect(); load(); } }, {rootMargin:'700px'}).observe(box);
  new IntersectionObserver(e => { near = e[e.length - 1].isIntersecting; show(); }).observe(cv);
  document.addEventListener('visibilitychange', show); calmQ.addEventListener('change', () => lab?.still(motionOff()));
  cv.addEventListener('webglcontextlost', fail);
}

/* ---------- SaltTech: the drivable robot ---------- */
{
  const box = box3d, cv = $('salt-cv'), lines = $('salt-lines'), tags = [...box.querySelectorAll('.salt-lbls span')];
  let bot = null, near = false, drive = false, salt = 0; const held = new Map();
  const steer = () => { let f = 0, t = 0; held.forEach(([a, b]) => { f += a; t += b; }); bot?.go(Math.sign(f), Math.sign(t)); window.sfx.motor(!!(f || t)); };
  const free = () => { held.clear(); box.querySelectorAll('.held').forEach(b => b.classList.remove('held')); steer(); };
  const flat = () => box.classList.add('no-robot');
  const start = () => {
    bot = window.KurtSalt(cv, {still:motionOff(),
      onAnchors: pts => { lines.innerHTML = pts.map(([x, y], i) => { const s = tags[i]; if (s.hidden) return ''; const l = s.offsetLeft, r = l + s.offsetWidth, tp = s.offsetTop, b = tp + s.offsetHeight; const ex = Math.max(l, Math.min(r, x)), ey = y < tp ? tp : y > b ? b : (tp + b) / 2; return `<path d="M${ex.toFixed(1)} ${ey.toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#60a5fa"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.500" fill="#60a5fa"/>`; }).join(''); },
      onSalt: p => { if (p > salt) window.sfx.play(p === 1 ? 'win' : 'salt'); salt = p; $('salt-pct').textContent = Math.floor(p * 100) + '%'; if (p === 1) $('salt-say').textContent = 'All the salt is collected.'; }});
    window.saltBot = bot; lid(false); show();
  };
  const show = () => { bot?.show(near && !document.hidden); if (!near) free(); };
  // closed: label the cover; open: label the boards under it
  const lid = o => { tags[2].hidden = tags[3].hidden = !o; tags[5].hidden = o; $('salt-lid').setAttribute('aria-pressed', o); $('salt-lid').textContent = o ? 'Close the cover' : 'Open the cover'; bot?.cover(o); };
  lid(false);
  $('salt-lid').addEventListener('click', e => { window.sfx.play('lid'); lid(e.currentTarget.getAttribute('aria-pressed') !== 'true'); });
  $('salt-mode').addEventListener('click', e => {
    if (!bot) return; drive = !drive; free(); bot.mode(drive); box.classList.toggle('driving', drive); $('salt-drive').hidden = !drive; $('salt-lid').hidden = drive; lid(false);
    e.currentTarget.setAttribute('aria-pressed', drive); e.currentTarget.textContent = drive ? 'See the parts' : 'Drive the robot';
  });
  $('salt-refill').addEventListener('click', () => { bot.refill(); $('salt-say').textContent = 'The pan is full of salt again.'; });
  box.querySelectorAll('[data-go]').forEach(b => {
    const dir = b.dataset.go.split(',').map(Number), on = () => { held.set(b, dir); b.classList.add('held'); steer(); }, off = () => { if (held.delete(b)) { b.classList.remove('held'); steer(); } };
    b.addEventListener('pointerdown', e => { if (e.button) return; try { b.setPointerCapture(e.pointerId); } catch {} on(); });
    ['pointerup', 'pointercancel', 'lostpointercapture', 'blur'].forEach(n => b.addEventListener(n, off));
    b.addEventListener('contextmenu', e => e.preventDefault());
    b.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); on(); } });
    b.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') off(); });
    b.addEventListener('click', e => { if (e.detail === 0) { on(); setTimeout(off, 500); } });   // screen readers send a plain click: drive for a moment
  });
  // arrow keys drive only while the visitor is using these controls, so the page still scrolls normally elsewhere
  const KEYS = {ArrowUp:[1,0], ArrowDown:[-1,0], ArrowLeft:[0,1], ArrowRight:[0,-1]};
  $('lab-robot').addEventListener('keydown', e => { if (!drive || !KEYS[e.key]) return; e.preventDefault(); held.set(e.key, KEYS[e.key]); steer(); });
  addEventListener('keyup', e => { if (held.delete(e.key)) steer(); }); addEventListener('blur', free);
  let asked = false;
  new IntersectionObserver(e => { near = e[e.length - 1].isIntersecting; if (near && !asked) { asked = true; load3d().then(start).catch(err => { console.warn('3D robot:', err); flat(); }); } show(); }).observe(cv);
  document.addEventListener('visibilitychange', show); calmQ.addEventListener('change', () => bot?.still(motionOff()));
  cv.addEventListener('webglcontextlost', () => { bot?.show(false); bot = null; flat(); });
}

/* ---------- password strength ---------- */
{
const pw = document.getElementById('pw');
const pwChecks = [
  ['Length 12 or more', v => v.length >= 12],
  ['Lowercase letters', v => /[a-z]/.test(v)],
  ['Uppercase letters', v => /[A-Z]/.test(v)],
  ['Numbers', v => /\d/.test(v)],
  ['Symbols', v => /[^A-Za-z0-9]/.test(v)],
  ['No long repeats (aaa)', v => v.length > 0 && !/(.)\1\1/.test(v)]
];
const COMMON = ['password','123456','qwerty','letmein','admin','welcome','iloveyou','abc123','111111','monkey','dragon','manila','imus','football','princess','sunshine','superman','philippines'];
// undo look-alike swaps, so p@ssw0rd is read as password ("1" and "!" can stand for i or l)
const SWAP = {'@':'a','4':'a','0':'o','3':'e','$':'s','5':'s','7':'t'};
const unswap = (v, one) => [...v].map(c => c === '1' || c === '!' ? one : SWAP[c] || c).join('');
const commonPart = v => { const l = v.toLowerCase(), forms = [l, unswap(l,'i'), unswap(l,'l')]; return COMMON.filter(w => forms.some(f => f.includes(w))).sort((a,b) => b.length - a.length)[0] || ''; };
const checksEl = document.getElementById('pw-checks');
const fmtTime = s => {
  if (s < 1) return 'instantly';
  if (s > 31557600*1e9) return 'longer than the age of the universe';
  for (const [n,v] of [['years',31557600],['days',86400],['hours',3600],['minutes',60],['seconds',1]]) if (s >= v) { const x = s/v; return (x >= 1e6 ? x.toExponential(1) : Math.round(x).toLocaleString()) + ' ' + n; }
};
function grade() {
  const v = pw.value;
  checksEl.innerHTML = pwChecks.map(([t,f]) => `<li class="${f(v)?'ok':''}">${t}</li>`).join('');
  let pool = 0;
  if (/[a-z]/.test(v)) pool += 26; if (/[A-Z]/.test(v)) pool += 26; if (/\d/.test(v)) pool += 10; if (/[^A-Za-z0-9]/.test(v)) pool += 33;
  const common = commonPart(v);
  // a common word is one guess from a short list (about 10 bits), however it is spelled
  let bits = !v.length || !pool ? 0 : common ? Math.min(10, v.length * Math.log2(pool)) + (v.length - common.length) * Math.log2(pool) : v.length * Math.log2(pool);
  if (/(.)\1\1/.test(v)) bits *= 0.7;
  const secs = Math.pow(2, bits) / 2 / 1e10;
  const lv = !v ? ['Start typing','#3f3f46'] : common && bits < 60 ? ['Weak: built on a common password','#a1a1aa'] : bits < 40 ? ['Weak','#a1a1aa'] : bits < 60 ? ['Fair','#1d4ed8'] : bits < 80 ? ['Strong','#3b82f6'] : ['Very strong','#93c5fd'];
  document.getElementById('pw-label').textContent = lv[0];
  document.getElementById('pw-bits').textContent = Math.round(bits) + ' bits of entropy';
  document.getElementById('pw-time').textContent = 'Estimated crack time: ' + (v ? fmtTime(secs) : '—');
  const bar = document.getElementById('pw-bar'); bar.style.width = Math.min(100, bits) + '%'; bar.style.background = lv[1];
}
pw.addEventListener('input', grade); grade();
const show = document.getElementById('pw-show');
show.addEventListener('click', () => { const on = pw.type === 'password'; pw.type = on ? 'text' : 'password'; show.textContent = on ? 'Hide' : 'Show'; show.setAttribute('aria-pressed', on); });
}

/* ---------- caesar cipher ---------- */
{
const ctIn = document.getElementById('ct-in'), ctShift = document.getElementById('ct-shift'), ctVal = document.getElementById('ct-val'), ctOut = document.getElementById('ct-out'), ctAll = document.getElementById('ct-all');
let mode = 'enc';
const caesar = (t, k) => t.replace(/[a-z]/gi, ch => { const b = ch <= 'Z' ? 65 : 97; return String.fromCharCode((ch.charCodeAt(0) - b + k + 26) % 26 + b); });
const cipher = () => { const k = +ctShift.value; ctVal.textContent = k; ctOut.textContent = caesar(ctIn.value, mode === 'enc' ? k : -k) || ' '; };
const brute = () => { ctAll.hidden = false; ctAll.innerHTML = Array.from({length:25}, (_, i) => `<div><b>shift ${String(i+1).padStart(2,' ')}</b>  ${esc(caesar(ctIn.value, -(i+1)))}</div>`).join(''); };
ctIn.addEventListener('input', () => { cipher(); if (!ctAll.hidden) brute(); });
ctShift.addEventListener('input', cipher);
document.querySelectorAll('.seg button').forEach(b => b.addEventListener('click', () => {
  mode = b.dataset.mode; document.querySelectorAll('.seg button').forEach(x => x.setAttribute('aria-pressed', x === b));
  ctIn.value = ctOut.textContent.trim() || ctIn.value; cipher();
}));
document.getElementById('ct-brute').addEventListener('click', brute);
document.getElementById('ct-copy').addEventListener('click', () => copy(ctOut.textContent, 'Cipher text copied'));
cipher();
}

/* ---------- small effects: scrambled headings, blue spotlight, magnetic buttons, hero depth, laptop tilt ---------- */
{
  const GLYPHS = '01#/_<>', mouse = matchMedia('(pointer: fine)').matches, all = s => document.querySelectorAll(s);
  // turns text into noise that settles from left to right; spaces and line breaks stay put
  const scramble = (text, ms, put, end) => {
    const t0 = performance.now(); let last = 0;
    const step = t => {
      const p = (t - t0) / ms; if (p >= 1) return end();
      if (t - last > 40) { last = t; const done = p * text.length; put([...text].map((c, i) => i < done || /\s/.test(c) ? c : GLYPHS[Math.random() * GLYPHS.length | 0]).join('')); }
      requestAnimationFrame(step);
    }; requestAnimationFrame(step);
  };
  // a heading's words, with a line break wherever the browser wrapped them
  const lines = el => {
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), range = document.createRange(); let out = '', y = null;
    for (let n; n = walk.nextNode();) for (const m of n.data.matchAll(/\S+/g)) {
      range.setStart(n, m.index); range.setEnd(n, m.index + m[0].length); const top = range.getClientRects()[0]?.top; if (top === undefined) continue;
      out += (y === null ? '' : Math.abs(top - y) > 4 ? '\n' : ' ') + m[0]; y = top;
    }
    return out;
  };
  document.addEventListener('reveal', e => {
    if (motionOff()) return; const h = e.target.matches('h2') ? e.target : e.target.querySelector('h2'); if (!h || h.dataset.x) return;
    const text = lines(h); if (text) { h.dataset.x = text.replace(/\S/g, '_'); scramble(text, 420, x => h.dataset.x = x, () => delete h.dataset.x); }
  });

  if (mouse) {
    // these labels use a fixed-width font, so swapped characters take the same space
    all('.cta,.avail').forEach(el => {
      const node = [...el.childNodes].find(n => n.nodeType === 3 && n.data.trim()), text = node?.data; let busy = false;
      if (node) el.addEventListener('pointerenter', () => { if (busy || motionOff()) return; busy = true; scramble(text, 320, x => node.data = x, () => { node.data = text; busy = false; }); });
    });

    all('.work article,.ms-row,.tool').forEach(card => {
      const spot = document.createElement('i'); spot.className = 'spot'; spot.setAttribute('aria-hidden', 'true'); card.append(spot); let ev = null;
      const paint = () => { const r = spot.getBoundingClientRect(); spot.style.setProperty('--mx', ev.clientX - r.left + 'px'); spot.style.setProperty('--my', ev.clientY - r.top + 'px'); ev = null; };
      card.addEventListener('pointermove', e => { if (!ev) requestAnimationFrame(paint); ev = e; card.classList.add('lit'); }, {passive:true});
      card.addEventListener('pointerleave', () => card.classList.remove('lit'));
    });

    // follows the mouse inside an area with a soft lag; x and y run from -1 to 1. Runs only while something is moving
    const follow = (area, apply, leave) => {
      let x = 0, y = 0, tx = 0, ty = 0, on = false;
      const tick = () => { x += (tx - x) * .14; y += (ty - y) * .14; if (Math.abs(tx - x) + Math.abs(ty - y) < .004) { x = tx; y = ty; on = false; } if (motionOff()) x = y = tx = ty = 0; apply(x, y); if (on) requestAnimationFrame(tick); };
      const go = () => { if (!on) { on = true; requestAnimationFrame(tick); } }, clamp = v => Math.max(-1, Math.min(1, v));
      area.addEventListener('pointermove', e => { if (motionOff() || e.pointerType === 'touch') return; const r = area.getBoundingClientRect(); tx = clamp((e.clientX - r.left) / r.width * 2 - 1); ty = clamp((e.clientY - r.top) / r.height * 2 - 1); go(); }, {passive:true});
      area.addEventListener('pointerleave', () => { if (leave) { const from = [x, y]; x = y = tx = ty = 0; on = false; leave(...from); } else { tx = ty = 0; go(); } });
    };

    // magnetic buttons: up to 7px toward the mouse, then a springy return
    const pull = (el, area = el) => {
      const at = (x, y) => `${(x * 7).toFixed(2)}px ${(y * 5).toFixed(2)}px`;
      follow(area, (x, y) => { el.style.translate = x || y ? at(x, y) : ''; }, (x, y) => { el.style.translate = ''; if ((x || y) && !motionOff()) el.animate([{translate:at(x, y)}, {translate:'0px 0px'}], {duration:480, easing:'cubic-bezier(.3,1.7,.5,1)'}); });
    };
    all('.cta,.avail,.go').forEach(el => pull(el)); all('.ways a').forEach(a => pull(a.querySelector('.ring'), a));

    const hero = $('top'), word = hero.querySelector('.word'), me = hero.querySelector('.me');
    follow(hero, (x, y) => { word.style.translate = x || y ? `${(x * -6).toFixed(2)}px ${(y * -4).toFixed(2)}px` : ''; me.style.translate = x || y ? `${(x * 9).toFixed(2)}px ${(y * 5).toFixed(2)}px` : ''; });

    const lap = document.querySelector('.lap'), lid = lap.querySelector('.lid');
    follow(lap, (x, y) => { lid.style.transform = x || y ? `rotateX(${(y * -4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg)` : ''; });
  }
}
