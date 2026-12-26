// Packet Mode ("Follow the Packet"): a second way through the portfolio, as twelve stops on a 3D network, each with a small card. It opens over the page, which stays where it was.
// Addresses: #packet and #packet/hop-1 to #packet/hop-12. The facts come from content.js, the styles are in packet.css, and the drawing is in packet3d.js, loaded on first use.
// The demos, tools and Balatro open on top of a stop, at #packet/hop-5/robot for example, and closing them returns to that stop. The real section moves in and back out, so nothing is copied.
// On phones, for less motion, and where 3D can't run, the same twelve stops are a simple timeline.
{
  const html = document.documentElement, by = id => cases.find(c => c.id === id), bal = by('balatro-assist');
  const btn = (label, href, pri, more = '') => `<a class="btn${pri ? ' pri' : ''}" href="${href}"${more}>${esc(label)}</a>`, resume = 'files/Kurt-Encarnacion-Resume.pdf';
  const mail = document.querySelector('#experience a[href^="mailto:"]')?.getAttribute('href') || 'mailto:' + EMAIL;

  // [name, address on the main page, heading, summary, one or two chips, one or two buttons]. The facts come from content.js and the page
  const HOPS = [
    ['Login Handshake', 'top', 'Kurt Encarnacion', `${education[0].program.replace('Bachelor of Science in', 'BS')} student at ${education[0].school}. ${scholarships[0].name}. I build things you can test.`, ['Open for internships', '5th of 981 graduates'],
      '<button class="btn pri" type="button" data-pk-by="1">Follow the packet</button>'],
    ['Selected Projects', 'work', 'Eight projects', 'From a salt-harvesting robot to two security tools, with my role and my teammates credited on each.', ['SaltTech 80.58%', 'SEATRACK 98.33%'],
      btn('Inspect projects', '#salttech', 1)],
    ['Research & Manuscripts', 'research', 'Five papers', 'SEATRACK, shallot quercetin, solar street lighting, QuakEscape and SaltTech. Read each one online or download the PDF.', ['5 manuscripts', 'My role on each'],
      btn('Read papers', 'research/', 1)],
    ['What’s Inside', 'inside', 'Take it apart', 'Pull SaltTech or SEATRACK apart in 3D and see where each part goes, from the Arduino UNO to the spiral brush.', ['2 models', 'Labeled parts'],
      btn('Take it apart', '#inside', 1, ' data-pk-run="in-toggle"')],
    ['Interactive 3D Demos', 'try', 'Try the demos', 'Five small demos: the SEATRACK chair, SaltTech robot, QuakEscape planner, quercetin molecule and shallot game.', ['5 demos', 'Buttons or drag'],
      btn('Drive robot', '#robot', 1) + btn('Plan an escape', '#planner')],
    ['Encrypted Tunnel', 'playground', 'Encrypted tunnel', 'Two small tools for ideas I’m learning about: a password strength checker, and a Caesar cipher you can break yourself.', ['25 shifts to try', 'Runs in your browser'],
      btn('Test a password', '#playground', 1) + btn('Break a cipher', '#cipher')],
    ['Server Node', 'balatro', bal.name, `${bal.tagline} My CCPROG1 project in C, enhanced after grading with AI help.`, [bal.results[1].join(' '), 'WebAssembly'],
      btn('Launch terminal', '#balatro', 1, ' data-pk-run="tw-play"') + btn('Inspect', '#balatro-assist')],
    ['About Me', 'about', 'Rejection is redirection', 'I’m working through CS50, Python, Docker and GitHub on my own time, and I learn best by building.', ['Information Security student'],
      btn('Cybersecurity so far', '#security', 1)],
    ['Education, Skills & Process', 'edu', 'Education and skills', 'C, Python, HTML, Arduino IDE, Packet Tracer and more. How I’ve worked: plan, design, build, test, document.', ['DLSU Term 1 GPA 3.13', '5-step process'],
      btn('Inspect certificates', '#credentials', 1)],
    ['Experience', 'experience', 'Teams and roles', 'Google Developer Groups on Campus, DLSU, an IEEE joint chapter, P-VALUE Club and McDonald’s Philippines.', ['Committee Officer', 'Guest Experience Leader'],
      btn('Inspect all roles', '#all-experience', 1)],
    ['Pageantry & Modeling', 'stage', 'Four titles', pageants.map(p => p.title).join(', ') + '.', [`${pageants.length} titles`, `${pageantAwards.length} special awards`],
      btn('Modeling inquiry', mail, 1)],
    ['Final Server', 'contact', 'Packet delivered', 'I’m looking for an entry-level internship, on-site or remote. Based in Imus, Calabarzon, Philippines.', [EMAIL],
      '<button class="btn pri" type="button" data-pk-copy>Copy email</button>' + btn('Download resume', resume, 0, ' download')]
  ], TOTAL = HOPS.length, TUNNEL = 6;
  const svg = d => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const two = n => String(n).padStart(2, '0');
  const box = document.createElement('dialog'); box.className = 'pk'; box.id = 'packet-mode'; box.setAttribute('aria-labelledby', 'pk-name');
  let made = false, net = null, hop = 1, turn = 0, file = null, landing = 0, opener = null;
  const el = id => document.getElementById(id), hops = () => [...box.querySelectorAll('.pk-hop')];

  const POPUPS = [...cases.map(c => c.id), 'security', 'credentials', 'all-experience'], OWN = ['balatro', 'playground', 'cipher'];   // popups.js opens these; it also knows the way to the last three on the page
  // demos that open on top of a stop: the section that moves in, and which demo to pick there
  const DEMOS = {inside:['inside'], models:['try'], robot:['try', 'robot'], chair:['try', 'chair'], planner:['try', 'planner'], molecule:['try', 'molecule'], guess:['try', 'shallot'], balatro:['balatro'], playground:['playground'], cipher:['playground']};
  const make = () => {
    made = true;
    box.innerHTML = `<div class="pk-sky" aria-hidden="true"></div>
      <header class="pk-bar"><p class="m"><b id="pk-name">Packet Mode</b><span id="pk-read"></span></p><p class="m pk-wait" id="pk-wait" role="status"></p>
        <button class="btn pk-step" type="button" data-pk-by="-1" aria-label="Previous hop">${svg('m6 15 6-6 6 6')}</button><button class="btn pk-step" type="button" data-pk-by="1" aria-label="Next hop">${svg('m6 9 6 6 6-6')}</button>
        <button class="btn" type="button" id="pk-exit">Grid View<kbd class="m" aria-hidden="true">Esc</kbd></button></header>
      <nav class="pk-rail m" aria-label="Hops">${HOPS.map(([n], i) => `<a href="#packet/hop-${i + 1}" data-pk-hop="${i + 1}" aria-label="Hop ${i + 1}: ${esc(n)}"><span>${esc(n)}</span><b>${two(i + 1)}</b></a>`).join('')}</nav>
      <div class="pk-route">${HOPS.map(([n, to, h, text, tags, acts], i) => `<section class="pk-hop" id="pk-${i + 1}" aria-labelledby="pk-h${i + 1}"><svg class="pk-line" aria-hidden="true"><line x1="50%" y1="0" x2="50%" y2="100%"/><circle cx="50%" cy="30" r="11"/><circle cx="50%" cy="30" r="4"/></svg>
        <div class="pk-hold"><div class="pk-card"><p class="m pk-kick"><b>${two(i + 1)} / ${TOTAL}</b><span><i aria-hidden="true">· </i>${esc(n)}</span></p><h2 id="pk-h${i + 1}" tabindex="-1">${esc(h)}</h2><p>${esc(text)}</p>
          <ul class="pk-chips m">${tags.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="pk-act">${acts}</p>
          <p class="pk-more m"><a href="#${to}" aria-label="Open ${esc(n)} in Grid View">Grid <b>#${to}</b>${svg('M5 12h14m-6-6 6 6-6 6')}</a></p></div></div></section>`).join('')}</div>`;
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
      const id = a.hash.slice(1); if (POPUPS.includes(id)) return;   // a case study: popups.js opens it on top of this
      if (a.closest('.pk-act') && Object.hasOwn(DEMOS, id)) { e.preventDefault(); e.stopPropagation(); return play(id, true, a.dataset.pkRun, a); }
      // a Grid link: close, then go to that section on the page
      shut(); if (!OWN.includes(id)) { e.preventDefault(); history.pushState(null, '', a.hash); land(id); }
    });
    // a pop-up is open on top and one of its links leads to a demo: close the pop-up, then open the demo over the same stop. Other links leave for the page
    $('box').addEventListener('click', e => {
      const a = on() && e.target.closest('a[href^="#"]'), id = a && a.hash.slice(1); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || POPUPS.includes(id)) return;
      if (!Object.hasOwn(DEMOS, id)) return shut(); e.preventDefault(); e.stopPropagation();
      addEventListener('popstate', () => { if (on()) play(id, true); }, {once:true}); $('box-close').click();
    });
    // some browsers close both panels on one Escape, so the top one is closed here
    $('box').addEventListener('keydown', e => { if (on() && e.key === 'Escape' && !e.defaultPrevented) { e.preventDefault(); $('box-close').click(); } });
    $('box').addEventListener('close', () => { if (on()) (demo.open ? demo : box).append(toast); });   // messages must sit inside the open panel to be seen
    addEventListener('resize', () => { if (box.open) { style(); follow(); } });
  };
  const land = id => { const t = el(id); if (!t) return; t.scrollIntoView({behavior:'instant', block:'start'}); const h = t.querySelector('h1,h2') || t; if (!h.hasAttribute('tabindex')) h.tabIndex = -1; h.focus({preventScroll:true}); };

  /* ---------- demos on top of a stop ---------- */
  const demo = document.createElement('dialog'); demo.className = 'pk-demo'; demo.id = 'packet-demo'; demo.setAttribute('aria-labelledby', 'pk-demo-name');
  demo.innerHTML = `<header class="pk-demo-bar"><button class="btn" type="button" id="pk-back">${svg('M19 12H5m6-6-6 6 6 6')}Back to Packet Mode<kbd class="m" aria-hidden="true">Esc</kbd></button><p class="m" id="pk-demo-name"></p></header><div class="pk-demo-body"></div>`;
  let gap = null, moved = null, showing = '', from = null;
  const shift = (node, parent, before) => { try { parent.moveBefore(node, before); } catch { parent.insertBefore(node, before); } };   // moveBefore keeps the state where the browser has it
  const awake = () => net?.show(box.open && !demo.open && !document.hidden);   // a demo has the graphics card to itself
  const putBack = () => { if (!moved) return; shift(moved, gap.parentNode, gap); gap.remove(); moved = gap = null; };
  const play = (id, push, run, link) => {
    const [place, pick] = DEMOS[id], node = el(place), body = demo.querySelector('.pk-demo-body'); if (!demo.isConnected) document.body.append(demo);
    if (push) { history[demo.open ? 'replaceState' : 'pushState']({packet:1, demo:1}, '', `#packet/hop-${hop}/${id}`); if (!demo.open) from = link || document.activeElement; }
    else history.replaceState(history.state, '', `#packet/hop-${hop}/${id}`);
    if (moved !== node) { putBack(); gap = document.createElement('div'); gap.style.height = node.offsetHeight + 'px'; node.before(gap); moved = node; shift(node, body, null); }
    showing = id; el('pk-demo-name').textContent = `Hop ${two(hop)} · ${HOPS[hop - 1][0]}`; if (!demo.open) demo.showModal(); demo.append(toast); awake(); html.classList.add('packet-demo'); document.dispatchEvent(new Event('packet')); dispatchEvent(new Event('resize'));
    if (pick) window.labPick?.(pick); body.scrollTop = 0; const t = id === 'cipher' ? el(id) : node, h = t.querySelector('h1,h2,h3') || t; if (id === 'cipher') t.scrollIntoView({block:'nearest'}); if (!h.hasAttribute('tabindex')) h.tabIndex = -1; h.focus({preventScroll:true});
    if (run) setTimeout(() => { if (showing === id && (run === 'tw-play' ? !document.querySelector('.tw.running') : el(run).textContent === 'Take it apart')) el(run).click(); }, motionOff() ? 0 : 700);
  };
  const stop = () => {
    if (!demo.open && !moved) return; showing = ''; html.classList.remove('packet-demo'); document.dispatchEvent(new Event('packet')); putBack(); if (demo.open) demo.close(); dispatchEvent(new Event('resize'));
    if (on()) { box.append(toast); awake(); if (from?.isConnected) from.focus({preventScroll:true}); else el('pk-h' + hop).focus({preventScroll:true}); } from = null;
  };
  // back to the stop, never to the page
  const leave = () => { if (history.state?.demo) return history.back(); stop(); history.replaceState(history.state, '', '#packet/hop-' + hop); };
  demo.querySelector('#pk-back').addEventListener('click', leave);
  demo.addEventListener('cancel', e => { if (e.target === demo) { e.preventDefault(); leave(); } });
  demo.addEventListener('close', () => { if (showing) leave(); });
  demo.addEventListener('keydown', e => { if (e.key === 'Escape' && !e.defaultPrevented) { e.preventDefault(); leave(); } });   // Balatro uses Escape itself while a game is on
  demo.addEventListener('click', e => { if (e.target === demo) leave(); });

  /* ---------- 3D or timeline ---------- */
  const small = matchMedia('(max-width:820px),(pointer:coarse)'); let broken = false;
  const flat = () => broken || small.matches || motionOff();
  const load = () => file ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'packet3d.js'; s.onload = ok; s.onerror = () => { file = null; no(new Error('packet3d.js did not load')); }; document.head.append(s); });
  const wait = t => { el('pk-wait').textContent = t; };
  const drop = () => { if (net) { net.dispose(); net = null; } box.classList.remove('live'); };
  const give = err => { console.warn('Packet Mode 3D:', err); broken = true; drop(); wait(''); if (box.open) { style(); to(hop, false, false); } };
  const style = () => {
    const f = flat(), was = box.classList.contains('flat'); box.classList.toggle('flat', f); if (f) { el('pk-h' + TUNNEL).textContent = LINE; drop(); wait(''); if (!was) to(hop, false, false); return; }
    if (was) to(hop, false, false); if (net || box.dataset.load) return; box.dataset.load = '1'; wait('Loading the network…');
    load().then(() => { if (!box.open || flat()) return; net = window.KurtPacket(box.querySelector('.pk-sky'), {onLost:() => give('graphics lost')}); net.go(progress(), true); awake(); box.classList.add('live'); wait(''); }).catch(give).finally(() => { delete box.dataset.load; });
  };
  document.addEventListener('visibilitychange', awake);
  [small, calmQ].forEach(q => q.addEventListener('change', () => { if (box.open) style(); }));

  /* ---------- position ---------- */
  // 0 to 1 along the stops, whatever their heights are
  const tops = () => { const y = box.querySelector('.pk-route').offsetTop; return hops().map(h => y + h.offsetTop); }, bar = () => box.classList.contains('flat') ? el('pk-exit').closest('header').offsetHeight + box.querySelector('.pk-rail').offsetHeight + 18 : 0;
  const progress = () => { const t = tops(), y = box.scrollTop; let i = 0; while (i < TOTAL - 2 && y >= t[i + 1]) i++; return Math.max(0, Math.min(1, (i + (y - t[i]) / (t[i + 1] - t[i])) / (TOTAL - 1))); };
  const mark = n => {
    if (n !== hop && !showing && location.hash.startsWith('#packet')) history.replaceState(history.state, '', '#packet/hop-' + n);
    hop = n; el('pk-read').textContent = `Hop ${two(n)} / ${two(TOTAL)}`; box.querySelectorAll('.pk-rail a').forEach((a, i) => i + 1 === n ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current')); hops().forEach((h, i) => { h.classList.toggle('at', i + 1 === n); h.classList.toggle('past', i + 1 < n); });
    box.querySelectorAll('[data-pk-by]').forEach(b => { const x = n + +b.dataset.pkBy; b.disabled = x < 1 || x > TOTAL; });
  };
  const LINE = HOPS[TUNNEL - 1][2], JUNK = '#%&@$01<>/=+';
  const follow = () => {
    turn = 0; if (!box.open) return; let n;
    if (box.classList.contains('flat')) { const y = box.scrollTop + bar() + box.clientHeight * .25; n = box.scrollTop + box.clientHeight >= box.scrollHeight - 4 ? TOTAL : tops().filter(t => t <= y).length || 1; }
    else {
      const p = progress(), s = p * (TOTAL - 1); n = Math.round(s) + 1; net?.go(p);
      hops().forEach((h, i) => { const d = Math.abs(s - i); h.style.setProperty('--on', Math.max(0, Math.min(1, 1.35 - d * 3)).toFixed(3)); });
      // the tunnel's title decodes as the packet gets there
      const t = el('pk-h' + TUNNEL), k = Math.max(0, Math.min(1, (s - TUNNEL + 1.45) / .35)); t.setAttribute('aria-label', LINE); t.textContent = [...LINE].map((c, i) => c === ' ' || i < k * LINE.length ? c : JUNK[(i * 7 + Math.floor(s * 60)) % JUNK.length]).join('');
    }
    if (landing) { if (landing === n) landing = 0; else return; } if (n !== hop) mark(n);
  };
  let landTimer = 0;
  const to = (n, smooth = true, focus = true) => {
    n = Math.max(1, Math.min(TOTAL, n)); const far = Math.abs(n - hop) > 2; mark(n); landing = n; clearTimeout(landTimer); landTimer = setTimeout(() => { landing = 0; }, 1600);
    // a long way: cut there instead of rushing past every stop
    if (far && smooth && net) { smooth = false; box.querySelector('.pk-sky').animate([{opacity:0}, {opacity:1}], {duration:500, easing:'ease-out'}); }
    box.scrollTo({top:tops()[n - 1] - bar(), behavior:smooth && !motionOff() ? 'smooth' : 'instant'}); if (!smooth) { landing = 0; net?.go(progress(), true); } if (focus) el('pk-h' + n).focus({preventScroll:true}); follow();
  };

  /* ---------- open, close and addresses ---------- */
  const at = () => { const m = location.hash.match(/^#packet(?:\/hop-(\d+)(?:\/([a-z]+))?)?$/); return m && (+m[1] <= TOTAL && +m[1] || 1); };
  const over = () => { const id = location.hash.split('/')[2]; return Object.hasOwn(DEMOS, id || '') && id; };   // the demo in the address, if any
  const open = n => {
    if (!made) make(); if (box.open) { if (n !== hop) to(n); return; }
    opener = document.activeElement; html.classList.add('packet-on'); document.dispatchEvent(new Event('packet')); box.append(toast); box.showModal(); style(); to(n, false); follow();
  };
  const on = () => html.classList.contains('packet-on');
  const shut = () => { if (!on()) return; stop(); html.classList.remove('packet-on'); drop(); if (box.open) box.close(); document.body.append(toast); document.dispatchEvent(new Event('packet')); };
  const exit = () => { if (history.state?.packet) return history.back(); shut(); history.replaceState(null, '', location.pathname + location.search); opener?.isConnected && opener.focus({preventScroll:true}); };
  const route = fromPage => {
    const n = at(); if (!n) { if (history.state?.box) return; const was = on(); shut(); if (was && opener?.isConnected && !document.querySelector('dialog[open]')) opener.focus({preventScroll:true}); return; }
    // packet: Packet Mode was opened from the page, so leaving can step back to it. direct: it was opened by its address, so leaving closes it in place
    if (!history.state) history.replaceState(fromPage && !on() ? {packet:1} : {direct:1}, '');
    const id = over(); if (!id) stop(); open(n); if (id && id !== showing) play(id);
  };
  addEventListener('popstate', () => { if (!at()) route(); else if (history.state) route(); });
  addEventListener('hashchange', () => { if (at()) route(true); });
  if (at()) document.readyState === 'complete' ? route() : addEventListener('load', () => route());
  window.kurtPacket = {state:() => ({open:box.open, hop, flat:box.classList.contains('flat'), demo:showing, net:net?.state() || null})};
}
