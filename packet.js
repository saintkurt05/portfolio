// Packet Mode ("Follow the Packet"): a second way through the portfolio, as five stops on a 3D network, each with a small card. It opens over the page, which stays where it was.
// Addresses: #packet and #packet/hop-1 to #packet/hop-5. The facts come from content.js, the styles are in packet.css, and the drawing is in packet3d.js, loaded on first use.
// On phones, for less motion, and where 3D can't run, the same five stops are a simple timeline.
{
  const html = document.documentElement, by = id => cases.find(c => c.id === id), bal = by('balatro-assist'), salt = by('salttech'), TOTAL = 5;
  const nt = '<span class="sr"> (opens in a new tab)</span>', out = ' target="_blank" rel="noopener"';
  const btn = (label, href, pri, more = '') => `<a class="btn${pri ? ' pri' : ''}" href="${href}"${more}>${esc(label)}</a>`;

  // [name, heading, summary, figure and role chips, one or two buttons, links to the rest of the page]. The facts come from content.js
  const HOPS = [
    ['Login handshake', 'Kurt Encarnacion', `${education[0].program.replace('Bachelor of Science in', 'BS')} @ ${education[0].school}. ${scholarships[0].name}. I build things you can test.`, ['Open for internships'],
      '<button class="btn pri" type="button" data-pk-hop="2">Follow the packet</button>' + btn('Open in Grid', '#top'), [['About', '#about'], ['Education and skills', '#edu'], ['Experience', '#experience'], ['Pageantry', '#stage']]],
    ['Encrypted tunnel', 'Encrypted tunnel', 'Two small tools for ideas I’m learning about: a password strength checker, and a Caesar cipher you can break yourself.', ['25 keys to try', 'Runs in your browser'],
      btn('Open the tools', '#playground', 1), [['Cybersecurity so far', '#security']]],
    ['Server node', bal.name, `${bal.tagline} My CCPROG1 project in C, enhanced after grading with AI help.`, [bal.results[1].join(' '), 'WebAssembly'],
      btn('Launch terminal', '#balatro', 1, ' data-pk-run="tw-play"') + btn('Breakdown', '#balatro-assist'), [['All 3D demos', '#try']]],
    ['IoT device', salt.name, `${salt.tagline} I led the concept and research, wrote the Arduino code and built it.`, [salt.facts[0][1], '80.58% average salt recovery'],
      btn('Drive robot', '#robot', 1) + btn('Breakdown', '#salttech'), [['All projects', '#work'], ['Research', '#research'], ['What’s inside', '#inside']]],
    ['Final server', 'Packet delivered', 'I’m looking for an entry-level internship, on-site or remote.', [EMAIL],
      '<button class="btn pri" type="button" data-pk-copy>Copy email</button>' + btn('Download résumé', 'files/Kurt-Encarnacion-Resume.pdf', 0, ' download'), [['LinkedIn', LINKEDIN], ['GitHub', GITHUB], ['CV', 'files/Kurt-Encarnacion-CV.pdf'], ['Contact', '#contact']]]
  ];
  const svg = d => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const two = n => String(n).padStart(2, '0');
  const box = document.createElement('dialog'); box.className = 'pk'; box.id = 'packet-mode'; box.setAttribute('aria-labelledby', 'pk-name');
  let made = false, net = null, hop = 1, turn = 0, file = null, landing = 0, opener = null;
  const el = id => document.getElementById(id), hops = () => [...box.querySelectorAll('.pk-hop')];

  const POPUPS = ['#balatro', '#robot', '#salttech', '#balatro-assist', '#playground', '#security'];   // popups.js opens these
  const make = () => {
    made = true;
    box.innerHTML = `<div class="pk-sky" aria-hidden="true"></div>
      <header class="pk-bar"><p class="m"><b id="pk-name">Packet Mode</b><span id="pk-read"></span></p><p class="m pk-wait" id="pk-wait" role="status"></p>
        <button class="btn pk-step" type="button" data-pk-by="-1" aria-label="Previous hop">${svg('m6 15 6-6 6 6')}</button><button class="btn pk-step" type="button" data-pk-by="1" aria-label="Next hop">${svg('m6 9 6 6 6-6')}</button>
        <button class="btn" type="button" id="pk-exit">Grid View<kbd class="m" aria-hidden="true">Esc</kbd></button></header>
      <nav class="pk-rail m" aria-label="Hops">${HOPS.map(([n], i) => `<a href="#packet/hop-${i + 1}" data-pk-hop="${i + 1}" aria-label="Hop ${i + 1}: ${esc(n)}"><span>${esc(n)}</span><b>${two(i + 1)}</b></a>`).join('')}</nav>
      <div class="pk-route">${HOPS.map(([n, h, text, tags, acts, more], i) => `<section class="pk-hop" id="pk-${i + 1}" aria-labelledby="pk-h${i + 1}"><svg class="pk-line" aria-hidden="true"><line x1="50%" y1="0" x2="50%" y2="100%"/><circle cx="50%" cy="30" r="11"/><circle cx="50%" cy="30" r="4"/></svg>
        <div class="pk-hold"><div class="pk-card"><p class="m pk-kick"><b>Hop ${two(i + 1)} / ${two(TOTAL)}</b><span>${esc(n)}</span></p><h2 id="pk-h${i + 1}" tabindex="-1">${esc(h)}</h2><p>${esc(text)}</p>
          <ul class="pk-chips m">${tags.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="pk-act">${acts}</p>
          <p class="pk-more"><span class="m">${i + 1 === TOTAL ? 'More' : 'More in Grid View'}</span>${more.map(([t, u]) => `<a href="${u}"${/^#/.test(u) ? '' : out}>${esc(t)}${/^#/.test(u) ? '' : nt}</a>`).join('')}</p></div></div></section>`).join('')}</div>`;
    document.body.append(box);
    el('pk-exit').addEventListener('click', exit);
    box.addEventListener('cancel', e => { if (e.target === box) { e.preventDefault(); exit(); } });
    // the browser may close the panel by itself on Escape; tidy up the same way
    box.addEventListener('close', () => { if (on()) exit(); });
    box.addEventListener('keydown', e => { if (e.key === 'Escape' && !e.defaultPrevented) { e.preventDefault(); exit(); } });
    box.addEventListener('scroll', () => { turn ||= requestAnimationFrame(follow); }, {passive:true});
    // tabbing into another stop brings it into view
    let tab = 0; box.addEventListener('keydown', e => { if (e.key === 'Tab') tab = e.timeStamp; });
    box.addEventListener('focusin', e => { if (e.timeStamp - tab > 300) return; const i = hops().indexOf(e.target.closest('.pk-hop')) + 1; if (i && i !== hop && !landing) to(i, true, false); });
    box.addEventListener('click', e => {
      const by = e.target.closest('[data-pk-by]'); if (by) return to(hop + +by.dataset.pkBy);
      const h = e.target.closest('[data-pk-hop]'); if (h) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); return to(+h.dataset.pkHop); }
      if (e.target.closest('[data-pk-copy]')) return copy(EMAIL, 'Email copied');
      const a = e.target.closest('a[href^="#"]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      // a link back to the page: close first, so its 3D has the graphics card to itself, then popups.js opens the right place
      shut(); const run = a.dataset.pkRun; if (!run) { if (!POPUPS.includes(a.hash)) { e.preventDefault(); history.pushState(null, '', a.hash); land(a.hash.slice(1)); } return; }
      setTimeout(() => { const b = el(run); if (!document.querySelector('.tw.running')) b.click(); }, motionOff() ? 0 : 700);
    });
    addEventListener('resize', () => { if (box.open) { style(); follow(); } });
  };
  const land = id => { const t = el(id); if (!t) return; t.scrollIntoView({behavior:'instant', block:'start'}); const h = t.querySelector('h1,h2') || t; if (!h.hasAttribute('tabindex')) h.tabIndex = -1; h.focus({preventScroll:true}); };

  /* ---------- 3D or timeline ---------- */
  const small = matchMedia('(max-width:820px),(pointer:coarse)'); let broken = false;
  const flat = () => broken || small.matches || motionOff();
  const load = () => file ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'packet3d.js'; s.onload = ok; s.onerror = () => { file = null; no(new Error('packet3d.js did not load')); }; document.head.append(s); });
  const wait = t => { el('pk-wait').textContent = t; };
  const drop = () => { if (net) { net.dispose(); net = null; } box.classList.remove('live'); };
  const give = err => { console.warn('Packet Mode 3D:', err); broken = true; drop(); wait(''); if (box.open) { style(); to(hop, false, false); } };
  const style = () => {
    const f = flat(), was = box.classList.contains('flat'); box.classList.toggle('flat', f); if (f) { drop(); wait(''); if (!was) to(hop, false, false); return; }
    if (was) to(hop, false, false); if (net || box.dataset.load) return; box.dataset.load = '1'; wait('Loading the network…');
    load().then(() => { if (!box.open || flat()) return; net = window.KurtPacket(box.querySelector('.pk-sky'), {onLost:() => give('graphics lost')}); net.go(progress(), true); net.show(!document.hidden); box.classList.add('live'); wait(''); }).catch(give).finally(() => { delete box.dataset.load; });
  };
  document.addEventListener('visibilitychange', () => net?.show(box.open && !document.hidden));
  [small, calmQ].forEach(q => q.addEventListener('change', () => { if (box.open) style(); }));

  /* ---------- position ---------- */
  // 0 to 1 along the five stops, whatever their heights are
  const tops = () => { const y = box.querySelector('.pk-route').offsetTop; return hops().map(h => y + h.offsetTop); }, bar = () => box.classList.contains('flat') ? el('pk-exit').closest('header').offsetHeight + box.querySelector('.pk-rail').offsetHeight + 18 : 0;
  const progress = () => { const t = tops(), y = box.scrollTop; let i = 0; while (i < TOTAL - 2 && y >= t[i + 1]) i++; return Math.max(0, Math.min(1, (i + (y - t[i]) / (t[i + 1] - t[i])) / (TOTAL - 1))); };
  const mark = n => {
    if (n !== hop && location.hash.startsWith('#packet')) history.replaceState(history.state, '', '#packet/hop-' + n);
    hop = n; el('pk-read').textContent = `Hop ${two(n)} / ${two(TOTAL)}`; box.querySelectorAll('.pk-rail a').forEach((a, i) => i + 1 === n ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current')); hops().forEach((h, i) => { h.classList.toggle('at', i + 1 === n); h.classList.toggle('past', i + 1 < n); });
    box.querySelectorAll('[data-pk-by]').forEach(b => { const x = n + +b.dataset.pkBy; b.disabled = x < 1 || x > TOTAL; });
  };
  const LINE = 'Encrypted tunnel', JUNK = '#%&@$01<>/=+';
  const follow = () => {
    turn = 0; if (!box.open) return; let n;
    if (box.classList.contains('flat')) { const y = box.scrollTop + bar() + box.clientHeight * .25; n = box.scrollTop + box.clientHeight >= box.scrollHeight - 4 ? TOTAL : tops().filter(t => t <= y).length || 1; }
    else {
      const p = progress(), s = p * (TOTAL - 1); n = Math.round(s) + 1; net?.go(p);
      hops().forEach((h, i) => { const d = Math.abs(s - i); h.style.setProperty('--on', Math.max(0, Math.min(1, 1.35 - d * 3)).toFixed(3)); });
      // the tunnel's title decodes as the packet gets there
      const t = el('pk-h2'), k = Math.max(0, Math.min(1, (s - .55) / .35)); t.setAttribute('aria-label', LINE); t.textContent = [...LINE].map((c, i) => c === ' ' || i < k * LINE.length ? c : JUNK[(i * 7 + Math.floor(s * 60)) % JUNK.length]).join('');
    }
    if (landing) { if (landing === n) landing = 0; else return; } if (n !== hop) mark(n);
  };
  let landTimer = 0;
  const to = (n, smooth = true, focus = true) => {
    n = Math.max(1, Math.min(TOTAL, n)); mark(n); landing = n; clearTimeout(landTimer); landTimer = setTimeout(() => { landing = 0; }, 1600);
    box.scrollTo({top:tops()[n - 1] - bar(), behavior:smooth && !motionOff() ? 'smooth' : 'instant'}); if (!smooth) { landing = 0; net?.go(progress(), true); } if (focus) el('pk-h' + n).focus({preventScroll:true}); follow();
  };

  /* ---------- open, close and addresses ---------- */
  const at = () => { const m = location.hash.match(/^#packet(?:\/hop-(\d+))?$/); return m && (+m[1] <= TOTAL && +m[1] || 1); };
  const open = n => {
    if (!made) make(); if (box.open) { if (n !== hop) to(n); return; }
    opener = document.activeElement; html.classList.add('packet-on'); document.dispatchEvent(new Event('packet')); box.append(toast); box.showModal(); style(); to(n, false); follow();
  };
  const on = () => html.classList.contains('packet-on');
  const shut = () => { if (!on()) return; html.classList.remove('packet-on'); drop(); if (box.open) box.close(); document.body.append(toast); document.dispatchEvent(new Event('packet')); };
  const exit = () => { if (history.state?.packet) return history.back(); shut(); history.replaceState(null, '', location.pathname + location.search); opener?.isConnected && opener.focus({preventScroll:true}); };
  const route = fromPage => {
    const n = at(); if (!n) { const was = on(); shut(); if (was && opener?.isConnected && !document.querySelector('dialog[open]')) opener.focus({preventScroll:true}); return; }
    if (fromPage && !history.state?.packet) history.replaceState({packet:1}, ''); open(n);
  };
  addEventListener('popstate', () => { if (!at()) route(); else if (history.state?.packet) route(); });
  addEventListener('hashchange', () => { if (at()) route(true); });
  if (at()) document.readyState === 'complete' ? route() : addEventListener('load', () => route());
  window.kurtPacket = {state:() => ({open:box.open, hop, flat:box.classList.contains('flat'), net:net?.state() || null})};
}
