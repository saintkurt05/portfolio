// Packet Mode ("Follow the Packet"): a second way through the portfolio, as five stops on a 3D network. It opens over the page, which stays where it was.
// Addresses: #packet and #packet/hop-1 to #packet/hop-5. The facts come from content.js, the styles are in packet.css, and the drawing is in packet3d.js, loaded on first use.
// On phones, for less motion, and where 3D can't run, the same five stops are a simple timeline.
{
  const html = document.documentElement, by = id => cases.find(c => c.id === id), bal = by('balatro-assist'), salt = by('salttech'), TOTAL = 5;
  const go = '<svg class="i" aria-hidden="true"><use href="#go"/></svg>', nt = '<span class="sr"> (opens in a new tab)</span>', chips = a => `<ul class="pk-chips m">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const btn = (label, href, cls = '', more = '') => `<a class="btn ${cls}" href="${href}"${more}>${esc(label)}</a>`, out = ' target="_blank" rel="noopener"';
  const figure = ([n, t]) => `<p class="pk-fig"><b>${esc(n)}</b><span>${esc(t)}</span></p>`;
  const SECRET = 'Rejection is redirection', KEY = 7, caesar = (t, k) => t.replace(/[a-z]/gi, c => { const b = c <= 'Z' ? 65 : 97; return String.fromCharCode((c.charCodeAt(0) - b + k + 26) % 26 + b); });

  // [short name, heading, content, the matching place on the normal page]
  const HOPS = [
    ['Login handshake', 'Kurt Encarnacion', `<p class="pk-lead">${esc(education[0].program.replace('Bachelor of Science in', 'BS'))} @ ${esc(education[0].school)}. ${esc(scholarships[0].name)}.</p>
      <ol class="pk-log m" aria-label="A login handshake"><li><b>SYN</b> Hello, I’m Kurt.</li><li><b>SYN-ACK</b> Information Security student.</li><li><b>ACK</b> Open for internships.</li></ol>
      <p class="pk-act"><button class="btn pri" type="button" data-pk-hop="2">Follow the packet${go}</button>${btn('About me', '#about')}</p>`, 'top'],
    ['Encrypted tunnel', 'Encrypted tunnel', `<p class="pk-lead">Someone sent a message through here. Move the key until you can read it.</p>
      <div class="pk-tool"><p class="pk-msg" id="pk-msg"></p><label for="pk-key">Key <output id="pk-out" for="pk-key">0</output></label><input id="pk-key" type="range" min="0" max="25" value="0"><p class="pk-say" id="pk-say" role="status"></p></div>
      <div class="pk-tool"><label for="pk-pw">Test a password (use a made-up one)</label><input id="pk-pw" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="correct horse battery"><p class="pk-say" id="pk-pwsay">It stays on this page. Nothing is sent.</p></div>
      <p class="pk-act">${btn('Open both tools', '#playground')}</p>`, 'playground'],
    ['Server node', bal.name, `<p class="pk-lead">${esc(bal.tagline)}</p>${chips(bal.tags)}
      <p>My CCPROG1 coursework in C, enhanced after grading with AI help. The console helper is by Thomas Tiam-Lee.</p>${figure(bal.results[1])}
      <p class="pk-act">${btn('Launch the terminal', '#balatro', 'pri', ' data-pk-run="tw-play"')}${btn('Read the breakdown', '#balatro-assist')}</p>`, 'balatro'],
    ['IoT device', salt.name, `<p class="pk-lead">${esc(salt.tagline)}</p>${chips(salt.tags)}
      <p><strong>${esc(salt.facts[0][1])}.</strong> I led the concept and research, wrote the Arduino code and built the robot. With Kim Justine H. Bantolin and Lauren Ann Azada.</p>${figure([salt.results[0][0], salt.results[0][1] + ', on a small simulated pan'])}
      <p class="pk-act">${btn('Drive the robot', '#robot', 'pri')}${btn('Read the breakdown', '#salttech')}</p>
      <p class="pk-near">Nearby: <a href="#seatrack">SEATRACK</a>, code by Sean Michael S. Caguiwa, and <a href="#quakescape">QuakEscape</a>, co-led with him.</p>`, 'work'],
    ['Final server', 'Packet delivered', `<p class="pk-lead">I’m looking for an entry-level internship, on-site or remote.</p>
      <p class="pk-mail"><a href="mailto:${EMAIL}">${EMAIL}</a><button class="btn" type="button" data-pk-copy>Copy email</button></p>
      <p class="pk-act">${btn('Download résumé', 'files/Kurt-Encarnacion-Resume.pdf', 'pri', ' download')}<a class="btn" href="files/Kurt-Encarnacion-CV.pdf"${out}>View CV${nt}</a><a class="btn" href="${LINKEDIN}"${out}>LinkedIn${nt}</a><a class="btn" href="${GITHUB}"${out}>GitHub${nt}</a></p>`, 'contact']
  ];
  const two = n => String(n).padStart(2, '0');
  const box = document.createElement('dialog'); box.className = 'pk'; box.id = 'packet-mode'; box.setAttribute('aria-labelledby', 'pk-name');
  let made = false, net = null, hop = 1, turn = 0, file = null, landing = 0, opener = null;
  const el = id => document.getElementById(id), hops = () => [...box.querySelectorAll('.pk-hop')];

  const make = () => {
    made = true;
    box.innerHTML = `<div class="pk-sky" aria-hidden="true"></div>
      <header class="pk-bar"><p class="m"><b id="pk-name">Packet Mode</b><span id="pk-read"></span></p><p class="m pk-wait" id="pk-wait" role="status"></p><button class="btn" type="button" id="pk-exit">Grid View<kbd class="m" aria-hidden="true">Esc</kbd></button></header>
      <nav class="pk-rail m" aria-label="Hops">${HOPS.map(([n], i) => `<a href="#packet/hop-${i + 1}" data-pk-hop="${i + 1}"><b>${two(i + 1)}</b><span>${esc(n)}</span></a>`).join('')}</nav>
      <div class="pk-route">${HOPS.map(([n, h, body, place], i) => `<section class="pk-hop" id="pk-${i + 1}" aria-labelledby="pk-h${i + 1}"><svg class="pk-line" aria-hidden="true"><line x1="50%" y1="0" x2="50%" y2="100%"/><circle cx="50%" cy="30" r="13"/><circle cx="50%" cy="30" r="5"/></svg><div class="pk-copy"><p class="m pk-kick">Hop ${two(i + 1)} / ${esc(n)}</p><h2 id="pk-h${i + 1}" tabindex="-1">${esc(h)}</h2>${body}<a class="pk-grid m" href="#${place}">See this on the main page</a></div></section>`).join('')}</div>`;
    document.body.append(box);
    const key = el('pk-key'), msg = el('pk-msg'), hidden = caesar(SECRET, KEY);
    const read = () => { const k = +key.value, open = k === KEY; el('pk-out').textContent = k; msg.textContent = caesar(hidden, -k); msg.classList.toggle('open', open); el('pk-say').textContent = open ? 'Unlocked. A Caesar cipher has only 25 keys, so it falls quickly.' : 'Still scrambled. There are only 25 keys to try.'; net?.unlock(open); };
    key.addEventListener('input', read); read();
    el('pk-pw').addEventListener('input', e => { const s = window.pwStrength(e.target.value); el('pk-pwsay').textContent = e.target.value ? `${s.label}. Estimated crack time: ${s.time}.` : 'It stays on this page. Nothing is sent.'; });
    el('pk-exit').addEventListener('click', exit);
    box.addEventListener('cancel', e => { if (e.target === box) { e.preventDefault(); exit(); } });
    // the browser may close the panel by itself on Escape; tidy up the same way
    box.addEventListener('close', () => { if (on()) exit(); });
    box.addEventListener('scroll', () => { turn ||= requestAnimationFrame(follow); }, {passive:true});
    // tabbing into another stop brings it into view
    let tab = 0; box.addEventListener('keydown', e => { if (e.key === 'Tab') tab = e.timeStamp; });
    box.addEventListener('focusin', e => { if (e.timeStamp - tab > 300) return; const i = hops().indexOf(e.target.closest('.pk-hop')) + 1; if (i && i !== hop && !landing) to(i, true, false); });
    box.addEventListener('click', e => {
      const h = e.target.closest('[data-pk-hop]'); if (h) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); return to(+h.dataset.pkHop); }
      if (e.target.closest('[data-pk-copy]')) return copy(EMAIL, 'Email copied');
      const a = e.target.closest('a[href^="#"]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      // a link back to the page: close first, so its 3D has the graphics card to itself, then popups.js opens the right place
      shut(); const run = a.dataset.pkRun; if (!run) { if (!a.matches('[href="#balatro"],[href="#robot"],[href="#salttech"],[href="#seatrack"],[href="#quakescape"],[href="#balatro-assist"],[href="#playground"]')) { e.preventDefault(); history.pushState(null, '', a.hash); land(a.hash.slice(1)); } return; }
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
    load().then(() => { if (!box.open || flat()) return; net = window.KurtPacket(box.querySelector('.pk-sky'), {onLost:() => give('graphics lost')}); net.go(progress(), true); net.unlock(+el('pk-key').value === KEY); net.show(!document.hidden); box.classList.add('live'); wait(''); }).catch(give).finally(() => { delete box.dataset.load; });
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
  const at = () => { const m = location.hash.match(/^#packet(?:\/hop-([1-5]))?$/); return m && (+m[1] || 1); };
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
