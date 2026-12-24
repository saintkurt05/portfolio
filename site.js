// The page's demos, sound and menu. Pop-ups are in popups.js, movement in motion.js.
const ROOT = '';   // where img, files, sounds and balatro.js are; '' once this page is the front page
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const calmQ = matchMedia('(prefers-reduced-motion: reduce)'), motionOff = () => calmQ.matches;
const toast = $('toast'), say = msg => { toast.textContent = msg; toast.classList.add('on'); clearTimeout(say.t); say.t = setTimeout(() => toast.classList.remove('on'), 2200); };
const copy = async (text, ok) => { try { await navigator.clipboard.writeText(text); say(ok); } catch { say('Copy blocked: ' + text); } };

/* ---------- menu: underline the part being read ---------- */
if ('IntersectionObserver' in window) {
  const links = [...document.querySelectorAll('.nav nav a')];
  const spy = new IntersectionObserver(list => list.forEach(e => { if (e.isIntersecting) links.forEach(a => a.hash === '#' + e.target.dataset.nav ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }), {rootMargin:'-45% 0px -50% 0px'});
  document.querySelectorAll('.hero,[data-nav]').forEach(el => spy.observe(el));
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
window.load3d = load3d;   // motion.js uses the same file for the exploded view
const box3d = $('lab');

/* ---------- the lab: eight stations, one on show ---------- */
{
  // the first five share the 3D panel; the rest have their own
  const PANEL = {balatro:'balatro', password:'lab-password', cipher:'lab-cipher'}, picks = [...box3d.querySelectorAll('[data-station]')];
  // selects a station without scrolling or moving the focus
  window.labPick = station => {
    const b = picks.find(x => x.dataset.station === station); if (!b) return;
    picks.forEach(x => x.setAttribute('aria-pressed', x === b));
    const show = PANEL[station] || 'lab-3d'; ['lab-3d', ...Object.values(PANEL)].forEach(id => { $(id).hidden = id !== show; });
    $('lab-now').textContent = `Station ${b.querySelector('b').textContent} / ${b.querySelector('span').firstChild.data}`;
    box3d.dispatchEvent(new CustomEvent('station', {detail:{model:b.dataset.model || ''}}));
  };
  picks.forEach(b => b.addEventListener('click', () => window.labPick(b.dataset.station)));
  // "See inside it" on a project card opens the exploded view with that project chosen
  document.querySelectorAll('a[data-in]').forEach(a => a.addEventListener('click', () => { const b = document.querySelector(`[data-in-model=${a.dataset.in}]`); if (b?.getAttribute('aria-pressed') === 'false') b.click(); }));
}

{
  const box = box3d, cv = $('lab-cv'), msg = $('lab-msg'); let lab = null, near = false, card = false, sit = false, model = 'robot', part = '', close = false, asked = false;
  const LABEL = {seatrack:'3D model of the SEATRACK chair', quercetin:'3D model of the quercetin molecule', shallot:'3D model of a shallot cut open, showing its skin, flesh, roots and shoots', quakescape:'3D model of a sample school floor with ten rooms, two exits and the safest route marked. The controls beside it do the same things.'};
  const CLASS = {seatrack:'m-chair', robot:'m-robot', quakescape:'m-quake', quercetin:'m-molecule', shallot:'m-shallot'};
  const parts = () => lab?.set(Object.fromEntries(['skin', 'flesh', 'roots', 'shoots'].map(k => [k, +(k === part)])));
  const NO3D = 'The 3D model can’t run in this browser. The controls beside it still work.', fail = () => { box.classList.add('no3d'); tell(); };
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
  const tell = () => { msg.hidden = model === 'robot' ? box.matches('.has-robot,.no-robot') : !!lab && !box.classList.contains('no3d'); if (model === 'robot') msg.textContent = 'Loading the 3D model…'; else if (box.classList.contains('no3d')) msg.textContent = NO3D; };
  box.addEventListener('station', e => {
    model = e.detail.model; if (!model) return;
    for (const k in CLASS) { box.classList.toggle(CLASS[k], k === model); $('lab-' + k).hidden = k !== model; }
    box.querySelector('.lab-side').scrollTop = 0; tell();
    if (model !== 'robot') { cv.setAttribute('aria-label', LABEL[model]); lab?.model(model); want(); }
  });
  box.addEventListener('robot', tell);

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
    try { lab = window.KurtLab(cv, {still:motionOff(), onPart:p => p.includes(':') ? tapFloor(p) : guess(p)}); window.kurtLab = lab; tell(); read(); if (LABEL[model]) lab.model(model); lab.set({oh:+($('lab-oh').getAttribute('aria-pressed') === 'true')}); lab.hydrogens($('lab-h').getAttribute('aria-pressed') !== 'true'); if (part) parts(); plan(); show(); }
    catch (e) { console.warn('3D model:', e); fail(); }
  }, fail);
  // starts only when the lab is near and one of these four models is chosen
  const want = () => { if (close && !asked && LABEL[model]) { asked = true; load(); } };
  new IntersectionObserver(e => { close = e[e.length - 1].isIntersecting; want(); }, {rootMargin:'700px'}).observe(box);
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
  const said = c => { box.classList.remove('has-robot', 'no-robot'); box.classList.add(c); box.dispatchEvent(new Event('robot')); }, flat = () => said('no-robot');
  const start = () => {
    bot = window.KurtSalt(cv, {still:motionOff(),
      onAnchors: pts => { lines.innerHTML = pts.map(([x, y], i) => { const s = tags[i]; if (s.hidden) return ''; const l = s.offsetLeft, r = l + s.offsetWidth, tp = s.offsetTop, b = tp + s.offsetHeight; const ex = Math.max(l, Math.min(r, x)), ey = y < tp ? tp : y > b ? b : (tp + b) / 2; return `<path d="M${ex.toFixed(1)} ${ey.toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#60a5fa"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.500" fill="#60a5fa"/>`; }).join(''); },
      onSalt: p => { if (p > salt) window.sfx.play(p === 1 ? 'win' : 'salt'); salt = p; $('salt-pct').textContent = Math.floor(p * 100) + '%'; if (p === 1) $('salt-say').textContent = 'All the salt is collected.'; }});
    window.saltBot = bot; said('has-robot'); lid(false); show();
  };
  const show = () => { bot?.show(near && !document.hidden); if (!near) free(); };
  // closed: label the cover; open: label the boards under it
  const lid = o => { tags[2].hidden = tags[3].hidden = !o; tags[5].hidden = o; $('salt-lid').setAttribute('aria-pressed', o); $('salt-lid').textContent = o ? 'Close the cover' : 'Open the cover'; bot?.cover(o); };
  lid(false);
  $('salt-lid').addEventListener('click', e => { window.sfx.play('lid'); lid(e.currentTarget.getAttribute('aria-pressed') !== 'true'); });
  const setDrive = on => {
    if (!bot || on === drive) return; drive = on; free(); bot.mode(drive); box.classList.toggle('driving', drive); $('salt-drive').hidden = !drive; $('salt-lid').hidden = drive; lid(false);
    $('salt-mode').setAttribute('aria-pressed', drive); $('salt-mode').textContent = drive ? 'See the parts' : 'Drive the robot';
  };
  $('salt-mode').addEventListener('click', () => setDrive(!drive));
  // another station was picked: stop the motor and leave the wheel
  box.addEventListener('station', e => { if (e.detail.model !== 'robot') { free(); setDrive(false); } });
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
