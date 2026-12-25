// Packet Mode ("Follow the Packet"): a second way through the portfolio, as twelve stops on a 3D network. It opens over the page.
// Each stop has a window that holds the real section from the page. The section moves in when Packet Mode opens and back when it closes, so nothing is copied and nothing a visitor typed or started is lost.
// Addresses: #packet and #packet/hop-1 to #packet/hop-12. Styles are in packet.css; the drawing is in packet3d.js, loaded on first use.
// On phones, for less motion, and where 3D can't run, the same twelve stops are a timeline.
{
  const html = document.documentElement, el = id => document.getElementById(id), one = q => document.querySelector(q);
  // [name on the network, window title, address on the main page, what moves into the window]
  const HOPS = [
    ['Login handshake', 'Kurt Encarnacion', 'top', ['#top', '.nums']],
    ['Project nodes', 'Selected projects', 'work', ['#work']],
    ['Research archive', 'Research and manuscripts', 'research', ['#research']],
    ['Packet inspector', 'What’s inside', 'inside', ['#inside']],
    ['IoT devices', 'Interactive 3D demos', 'try', ['#try']],
    ['Encrypted tunnel', 'Password and cipher tools', 'playground', ['#playground']],
    ['Server node', 'Balatro Assist terminal', 'balatro', ['#balatro']],
    ['Redirect', 'About me', 'about', ['#about>.pro']],
    ['Build process', 'Education, skills and process', 'edu', ['#edu']],
    ['Organization nodes', 'Experience', 'experience', ['#experience>div:first-child']],
    ['Spotlight node', 'Pageantry and modeling', 'stage', ['#experience>div:last-child']],
    ['Final server', 'Contact', 'contact', ['#contact']]
  ], TOTAL = HOPS.length, LAB = 5, HEAVY = [4, 5, 7];   // on these stops the network stops drawing, so the demo has the graphics card to itself
  // every address on the page, and the stop that has it; the demos also say which demo to pick
  const STOP = {...Object.fromEntries(HOPS.map((h, i) => [h[2], i + 1])), robot:5, chair:5, planner:5, molecule:5, guess:5, cipher:6}, PICK = {robot:'robot', chair:'chair', planner:'planner', molecule:'molecule', guess:'shallot'};
  const two = n => String(n).padStart(2, '0'), svg = d => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`, box = document.createElement('dialog');
  box.className = 'pk'; box.id = 'packet-mode'; box.setAttribute('aria-labelledby', 'pk-name');
  let made = false, net = null, hop = 1, turn = 0, file = null, landing = 0, landTimer = 0, opener = null, homes = [], y0 = 0, tab = -1e4;
  const on = () => html.classList.contains('packet-on'), flat = () => box.classList.contains('flat'), hops = () => [...box.querySelectorAll('.pk-hop')], win = n => el('pk-' + n)?.querySelector('.pk-win'), nudge = () => dispatchEvent(new Event('resize'));

  /* ---------- the windows ---------- */
  const make = () => {
    made = true;
    box.innerHTML = `<div class="pk-sky" aria-hidden="true"></div>
      <header class="pk-bar"><p class="m"><b id="pk-name">Packet Mode</b><span id="pk-read"></span></p><p class="m pk-wait" id="pk-wait" role="status"></p>
        <button class="btn pk-step" type="button" data-pk-by="-1" aria-label="Previous hop">${svg('m6 15 6-6 6 6')}</button><button class="btn pk-step" type="button" data-pk-by="1" aria-label="Next hop">${svg('m6 9 6 6 6-6')}</button>
        <button class="btn" type="button" id="pk-exit">Grid View<kbd class="m" aria-hidden="true">Esc</kbd></button></header>
      <nav class="pk-rail m" aria-label="Hops">${HOPS.map(([n, t], i) => `<a href="#packet/hop-${i + 1}" aria-label="Hop ${i + 1}: ${esc(t)}"><b>${two(i + 1)}</b><span>${esc(t)}</span></a>`).join('')}</nav>
      <div class="pk-route">${HOPS.map(([n, t, at], i) => `<section class="pk-hop" id="pk-${i + 1}" aria-labelledby="pk-h${i + 1}"><svg class="pk-line" aria-hidden="true"><line x1="50%" y1="0" x2="50%" y2="100%"/><circle cx="50%" cy="24" r="11"/><circle cx="50%" cy="24" r="4"/></svg>
        <div class="pk-hold1"><div class="pk-win"><div class="pk-top m"><span class="pk-badge">Hop ${two(i + 1)} / ${TOTAL}</span><h2 id="pk-h${i + 1}" tabindex="-1" aria-label="${esc(n)}: ${esc(t)}">${esc(n)}</h2><a class="pk-grid" href="#${at}" data-pk-out aria-label="Leave Packet Mode and open ${esc(t)} on the main page">#${at}</a><button class="pk-max" type="button" aria-expanded="false" aria-controls="pk-b${i + 1}"></button></div><div class="pk-body" id="pk-b${i + 1}"></div></div></div></section>`).join('')}</div>`;
    document.body.append(box); size();
    el('pk-exit').addEventListener('click', exit);
    box.addEventListener('cancel', e => { if (e.target === box) { e.preventDefault(); esc1(); } });
    // the browser may close the panel by itself on Escape; tidy up the same way
    box.addEventListener('close', () => { if (on()) exit(); });
    box.addEventListener('scroll', () => { turn ||= requestAnimationFrame(follow); }, {passive:true});
    // Escape belongs to the Balatro game while it is being played, so this runs last and only if nothing used the key
    box.addEventListener('keydown', e => { if (e.key === 'Tab') tab = e.timeStamp; if (e.key === 'Escape' && !e.defaultPrevented) { e.preventDefault(); esc1(); } });
    // tabbing into another stop brings it into view, and opens a shortened window
    box.addEventListener('focusin', e => { if (e.timeStamp - tab > 300) return; const i = hops().indexOf(e.target.closest('.pk-hop')) + 1; if (!i) return; if (i !== hop && !landing) to(i, true, false); if (flat() && e.target.closest('.pk-body') && win(i).classList.contains('cut')) grow(i, true); });
    box.addEventListener('click', e => {
      const by = e.target.closest('[data-pk-by]'), max = e.target.closest('.pk-max'); if (by) return to(hop + +by.dataset.pkBy); if (max) return grow(+max.closest('.pk-hop').id.slice(3));
      const a = e.target.closest('a[href^="#"]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; const id = a.hash.slice(1), n = id.startsWith('packet') ? +(id.split('hop-')[1] || 1) : STOP[id];
      if ('pkOut' in a.dataset) { e.preventDefault(); e.stopPropagation(); shut(); history.pushState(null, '', a.hash); return land(id); }
      if (!n) return;   // a case study or another pop-up: popups.js opens it on top of this
      e.preventDefault(); e.stopPropagation(); visit(id, n);
    });
    // a pop-up is open on top and one of its links leads to a stop: close it, then go there
    $('box').addEventListener('click', e => {
      const a = on() && e.target.closest('a[href^="#"]'), id = a && a.hash.slice(1); if (!a || !STOP[id] && id !== 'models') return; e.preventDefault(); e.stopPropagation();
      addEventListener('popstate', () => visit(id, STOP[id] || LAB), {once:true}); $('box-close').click();
    });
    // some browsers close both panels on one Escape, so the top one is closed here
    $('box').addEventListener('keydown', e => { if (on() && e.key === 'Escape' && !e.defaultPrevented) { e.preventDefault(); $('box-close').click(); } });
    $('box').addEventListener('close', () => { if (on()) box.append(toast); });   // messages must sit inside the open panel to be seen
    addEventListener('resize', () => { if (on()) { style(); follow(); } });
  };
  const visit = (id, n) => { if (PICK[id]) window.labPick?.(PICK[id]); if (win(hop).classList.contains('max')) grow(hop, false); to(n); if (id === 'cipher' && !flat()) setTimeout(() => el('cipher').scrollIntoView({block:'nearest'}), 900); };
  const land = id => { const t = el(id); if (!t) return; t.scrollIntoView({behavior:'instant', block:'start'}); const h = t.querySelector('h1,h2') || t; if (!h.hasAttribute('tabindex')) h.tabIndex = -1; h.focus({preventScroll:true}); };

  // the real sections move in, leaving an empty box of the same height so the page underneath keeps its place
  const shift = (node, parent, before) => { try { parent.moveBefore(node, before); } catch { parent.insertBefore(node, before); } };   // moveBefore keeps focus and scroll where the browser has it
  const mount = () => {
    y0 = scrollY; const all = HOPS.flatMap((h, i) => h[3].map(q => [one(q), i + 1])).filter(x => x[0]), tall = all.map(([n]) => n.offsetHeight);
    homes = all.map(([node, n], i) => { const gap = document.createElement('div'); gap.className = 'pk-gap'; gap.style.height = tall[i] + 'px'; node.before(gap); shift(node, el('pk-b' + n), null); return [node, gap]; });
  };
  const unmount = () => { homes.forEach(([node, gap]) => { shift(node, gap.parentNode, gap); gap.remove(); }); homes = []; scrollTo({top:y0, behavior:'instant'}); nudge(); };

  /* ---------- full size, or the whole of a shortened window on the timeline ---------- */
  const size = () => hops().forEach((h, i) => {
    const w = win(i + 1), b = w.querySelector('.pk-max'), f = flat(), big = w.classList.contains(f ? 'open' : 'max'); w.classList.toggle('cut', f && !w.classList.contains('open') && el('pk-b' + (i + 1)).scrollHeight > el('pk-b' + (i + 1)).clientHeight + 8);
    b.hidden = f && !big && !w.classList.contains('cut'); const text = f ? (big ? 'Show less' : 'Show all') : big ? 'Restore' : 'Maximize'; if (b.dataset.t !== text) { b.dataset.t = text; b.innerHTML = `${esc(text)}<span class="sr"> ${esc(HOPS[i][1])}</span>`; } b.setAttribute('aria-expanded', big);
  });
  const grow = (n, big) => {
    const w = win(n), c = flat() ? 'open' : 'max'; w.classList.toggle(c, big); const now = w.classList.contains(c); if (c === 'max') { box.classList.toggle('has-max', now); if (n !== hop) to(n, false, false); }
    size(); nudge(); if (c === 'open' && !now) to(n, false, false);
  };
  const esc1 = () => { const m = !flat() && box.querySelector('.pk-win.max'); if (m) { grow(hop, false); m.querySelector('.pk-max').focus({preventScroll:true}); } else exit(); };

  /* ---------- 3D or timeline ---------- */
  const small = matchMedia('(max-width:820px),(pointer:coarse)'); let broken = false;
  const load = () => file ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'packet3d.js'; s.onload = ok; s.onerror = () => { file = null; no(new Error('packet3d.js did not load')); }; document.head.append(s); });
  const wait = t => { el('pk-wait').textContent = t; };
  // the demos on the page draw only on their own stop, once the network has stopped
  const rest = v => { if (html.classList.contains('packet-rest') === v) return; html.classList.toggle('packet-rest', v); document.dispatchEvent(new Event('packet')); };
  const share = () => { if (!net) return rest(false); const h = HEAVY.includes(hop); if (hop !== LAB || !h) rest(true); net.hold(h); };
  const drop = () => { if (net) { net.dispose(); net = null; } box.classList.remove('live'); rest(false); };
  const give = err => { console.warn('Packet Mode 3D:', err); broken = true; drop(); wait(''); if (on()) { style(); to(hop, false, false); } };
  const style = () => {
    const f = broken || small.matches || motionOff(), was = flat(); box.classList.toggle('flat', f); if (f !== was) { box.querySelectorAll('.pk-win').forEach(w => w.classList.remove('max', 'open')); box.classList.remove('has-max'); } size();
    if (f) { drop(); wait(''); if (!was) to(hop, false, false); return; }
    if (was) to(hop, false, false); if (net || box.dataset.load) return; box.dataset.load = '1'; wait('Loading the network…'); rest(true);
    load().then(() => {
      if (!on() || flat()) return; net = window.KurtPacket(box.querySelector('.pk-sky'), {onLost:() => give('graphics lost'), onRest:() => { if (hop === LAB) rest(false); }});
      net.go(progress(), true); net.show(!document.hidden); tune(); share(); box.classList.add('live'); wait('');
    }).catch(give).finally(() => { delete box.dataset.load; });
  };
  // the tunnel's rings line up when the cipher is set to decrypt
  const tune = () => net?.unlock(one('[data-mode=dec]').getAttribute('aria-pressed') === 'true');
  document.querySelectorAll('.seg button').forEach(b => b.addEventListener('click', () => setTimeout(tune)));
  document.addEventListener('visibilitychange', () => net?.show(on() && !document.hidden));
  [small, calmQ].forEach(q => q.addEventListener('change', () => { if (on()) style(); }));

  /* ---------- position ---------- */
  const tops = () => { const y = box.querySelector('.pk-route').offsetTop; return hops().map(h => y + h.offsetTop); }, bar = () => flat() ? box.querySelector('.pk-bar').offsetHeight + box.querySelector('.pk-rail').offsetHeight + 12 : 0;
  // 0 to 1 along the stops, whatever their heights are
  const progress = () => { const t = tops(), y = box.scrollTop; let i = 0; while (i < TOTAL - 2 && y >= t[i + 1]) i++; return Math.max(0, Math.min(1, (i + (y - t[i]) / (t[i + 1] - t[i])) / (TOTAL - 1))); };
  const mark = n => {
    if (n !== hop && location.hash.startsWith('#packet')) history.replaceState(history.state, '', '#packet/hop-' + n);
    hop = n; el('pk-read').textContent = `Hop ${two(n)} / ${TOTAL}`; box.querySelectorAll('.pk-rail a').forEach((a, i) => i + 1 === n ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current')); hops().forEach((h, i) => { h.classList.toggle('at', i + 1 === n); h.classList.toggle('past', i + 1 < n); });
    box.querySelectorAll('[data-pk-by]').forEach(b => { b.disabled = n + +b.dataset.pkBy < 1 || n + +b.dataset.pkBy > TOTAL; }); share();
  };
  const TUNNEL = 6, LINE = HOPS[TUNNEL - 1][0], JUNK = '#%&@$01<>/=+';
  const follow = () => {
    turn = 0; if (!on()) return; let n;
    if (flat()) { const y = box.scrollTop + bar() + box.clientHeight * .25; n = box.scrollTop + box.clientHeight >= box.scrollHeight - 4 ? TOTAL : tops().filter(t => t <= y).length || 1; }
    else {
      const p = progress(), s = p * (TOTAL - 1); n = Math.round(s) + 1; net?.go(p);
      hops().forEach((h, i) => h.style.setProperty('--on', Math.max(0, Math.min(1, 1.5 - Math.abs(s - i) * 3.4)).toFixed(3)));
      // the tunnel's title decodes as the packet gets there
      const k = Math.max(0, Math.min(1, (s - TUNNEL + 1.45) / .35)); el('pk-h' + TUNNEL).textContent = [...LINE].map((c, i) => c === ' ' || i < k * LINE.length ? c : JUNK[(i * 7 + Math.floor(s * 60)) % JUNK.length]).join('');
    }
    if (landing) { if (landing === n) landing = 0; else return; } if (n !== hop) mark(n);
  };
  const to = (n, smooth = true, focus = true) => {
    n = Math.max(1, Math.min(TOTAL, n || 1)); const far = Math.abs(n - hop) > 2; mark(n); landing = n; clearTimeout(landTimer); landTimer = setTimeout(() => { landing = 0; }, 1600);
    // a long way: cut there instead of rushing past every stop
    if (far && !flat() && smooth && net) { smooth = false; box.querySelector('.pk-sky').animate([{opacity:0}, {opacity:1}], {duration:500, easing:'ease-out'}); }
    box.scrollTo({top:tops()[n - 1] - bar(), behavior:smooth && !motionOff() ? 'smooth' : 'instant'}); if (!smooth) { landing = 0; net?.go(progress(), true); } if (focus) el('pk-h' + n).focus({preventScroll:true}); follow();
  };

  /* ---------- open, close and addresses ---------- */
  const at = () => { const m = location.hash.match(/^#packet(?:\/hop-([1-9]|1[0-2]))?$/); return m && (+m[1] || 1); };
  const open = n => {
    if (!made) make(); if (on()) { if (n !== hop) to(n); return; }
    opener = document.activeElement; mount(); html.classList.add('packet-on'); box.append(toast); box.showModal(); window.motionScan?.(box); style(); to(n, false); nudge();
  };
  const shut = () => { if (!on()) return; html.classList.remove('packet-on'); drop(); box.querySelectorAll('.pk-win').forEach(w => w.classList.remove('max', 'open')); box.classList.remove('has-max'); unmount(); if (box.open) box.close(); document.body.append(toast); };
  const home = () => opener?.isConnected && opener.focus({preventScroll:true});
  const exit = () => { if (history.state?.packet) return history.back(); shut(); history.replaceState(null, '', location.pathname + location.search); home(); };
  const popup = () => history.state?.box;   // a case study opened from a stop keeps Packet Mode open underneath
  const route = fromPage => {
    const n = at(); if (!n) { if (popup()) return; const was = on(); shut(); if (was && !one('dialog[open]')) home(); return; }
    if (fromPage && !history.state?.packet) history.replaceState({packet:1}, ''); open(n);
  };
  addEventListener('popstate', () => { if (!at()) route(); else if (history.state?.packet) route(); });
  addEventListener('hashchange', () => { if (at()) route(true); });
  if (at()) document.readyState === 'complete' ? route() : addEventListener('load', () => route());
  window.kurtPacket = {state:() => ({open:on(), hop, flat:flat(), max:!!box.querySelector('.pk-win.max'), rest:html.classList.contains('packet-rest'), net:net?.state() || null})};
}
