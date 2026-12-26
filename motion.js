/* All movement on the site: reveals, cursor light, tilt, magnetic buttons, parallax, the exploded views and page transitions.
   Styles are in motion.css. Every effect checks the visitor's reduced-motion setting while the page is open, and skips elements that aren't there. */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), fine = matchMedia('(pointer: fine)'), off = () => calm.matches, root = document.documentElement;
  const GLYPHS = '01#/_<>', EASE = 'cubic-bezier(.2,.7,.2,1)', clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const mouse = e => fine.matches && e.pointerType !== 'touch' && !off();
  const tag = (name, cls) => { const e = document.createElement(name); e.className = cls; e.setAttribute('aria-hidden', 'true'); return e; };
  root.classList.add('mo');

  /* ---------- text ---------- */
  // runs step(0 to 1) for ms, then end
  const run = (ms, step, end) => { const t0 = performance.now(), go = t => { const p = (t - t0) / ms; if (p >= 1 || off()) return end(); step(Math.max(0, p), t); requestAnimationFrame(go); }; requestAnimationFrame(go); };
  // turns text into noise that settles from left to right; spaces and line breaks stay put
  const scramble = (text, ms, put, end) => { let last = 0; run(ms, (p, t) => { if (t - last > 40) { last = t; const done = p * text.length; put([...text].map((c, i) => i < done || /\s/.test(c) ? c : GLYPHS[Math.random() * GLYPHS.length | 0]).join('')); } }, end); };
  // a heading's words, with a line break wherever the browser wrapped them
  const lines = el => {
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), range = document.createRange(); let out = '', y = null;
    for (let n; n = walk.nextNode();) for (const m of n.data.matchAll(/\S+/g)) {
      range.setStart(n, m.index); range.setEnd(n, m.index + m[0].length); const top = range.getClientRects()[0]?.top; if (top === undefined) continue;
      out += (y === null ? '' : Math.abs(top - y) > 4 ? '\n' : ' ') + m[0]; y = top;
    }
    return out;
  };
  const heading = el => {
    const h = el.matches('h2') ? el : el.querySelector('h2'); if (!h || h.dataset.x || h.matches('[data-reveal]')) return;
    const text = lines(h); if (text) { h.dataset.x = text.replace(/\S/g, '_'); scramble(text, 420, x => { h.dataset.x = x; }, () => delete h.dataset.x); }
  };
  // words rise one after another; the headline goes back to plain text when they land
  const words = el => {
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [], spans = []; while (walk.nextNode()) if (walk.currentNode.data.trim()) nodes.push(walk.currentNode);
    const undo = nodes.map(n => {
      const made = n.data.split(/(\s+)/).filter(Boolean).map(s => { if (!s.trim()) return document.createTextNode(s); const w = document.createElement('span'), i = document.createElement('span'); w.className = 'w'; i.textContent = s; w.append(i); spans.push(i); return w; });
      n.replaceWith(...made); return () => { made[0].before(n); made.forEach(m => m.remove()); };
    });
    const last = spans.map((s, i) => s.animate([{transform:'translateY(105%)'}, {transform:'none'}], {duration:760, delay:Math.min(i * 65, 520), easing:EASE, fill:'backwards'})).pop();
    if (last) last.finished.catch(() => {}).then(() => undo.forEach(f => f()));
  };
  const image = el => {
    el.animate([{clipPath:'inset(0 0 100% 0)'}, {clipPath:'inset(0 0 0% 0)'}], {duration:950, easing:'cubic-bezier(.7,0,.15,1)'});
    el.querySelector('img')?.animate([{scale:1.12}, {scale:1}], {duration:1400, easing:EASE});
  };
  // counts up to the number in the text, keeping its commas, decimals and signs
  const count = el => {
    const text = el.textContent, m = text.match(/\d[\d,]*(\.\d+)?/); if (!m || el.dataset.x) return;
    const end = +m[0].replace(/,/g, ''), opt = {minimumFractionDigits:(m[1] || '.').length - 1, maximumFractionDigits:(m[1] || '.').length - 1, useGrouping:m[0].includes(',')};
    const put = v => { el.dataset.x = text.replace(m[0], v.toLocaleString('en-US', opt)); };
    put(0); run(1000, p => put(end * (1 - (1 - p) ** 4)), () => delete el.dataset.x);
  };
  const enter = (el, seen) => {
    if (el.classList.contains('in')) return; el.classList.add('in'); if (!seen) return;
    if (el.classList.contains('r')) el.dispatchEvent(new Event('reveal', {bubbles:true}));
    if (off()) return;
    if (el.classList.contains('r')) heading(el);
    if (el.dataset.reveal === 'image') image(el); else if (el.dataset.reveal === 'words') words(el);
    if (el.matches('[data-count]')) count(el);
  };
  const eye = 'IntersectionObserver' in window && new IntersectionObserver(list => list.forEach(e => { if (e.isIntersecting || e.boundingClientRect.top < 0) { eye.unobserve(e.target); enter(e.target, e.isIntersecting); } }), {rootMargin:'0px 0px -6% 0px'});

  /* ---------- cursor ---------- */
  // follows the mouse inside an area with a soft lag; x and y run from -1 to 1. Runs only while something is moving
  const follow = (area, apply, leave, box = area) => {
    let x = 0, y = 0, tx = 0, ty = 0, on = false;
    const tick = () => { x += (tx - x) * .14; y += (ty - y) * .14; if (Math.abs(tx - x) + Math.abs(ty - y) < .004) { x = tx; y = ty; on = false; } if (off()) { x = y = tx = ty = 0; on = false; } apply(x, y); if (on) requestAnimationFrame(tick); };
    const go = () => { if (!on) { on = true; requestAnimationFrame(tick); } };
    area.addEventListener('pointermove', e => { if (!mouse(e)) return; const r = box.getBoundingClientRect(); tx = clamp((e.clientX - r.left) / r.width * 2 - 1, -1); ty = clamp((e.clientY - r.top) / r.height * 2 - 1, -1); go(); }, {passive:true});
    area.addEventListener('pointerleave', () => { if (leave) { const from = [x, y]; x = y = tx = ty = 0; on = false; leave(...from); } else { tx = ty = 0; go(); } });
  };
  // up to 7px toward the mouse, then a springy return
  const magnet = el => {
    const move = el.dataset.magnet && el.querySelector(el.dataset.magnet) || el, at = (x, y) => `${(x * 7).toFixed(2)}px ${(y * 5).toFixed(2)}px`;
    follow(el, (x, y) => { move.style.translate = x || y ? at(x, y) : ''; }, (x, y) => { move.style.translate = ''; if ((x || y) && !off()) move.animate([{translate:at(x, y)}, {translate:'0px 0px'}], {duration:480, easing:'cubic-bezier(.3,1.7,.5,1)'}); });
  };
  // labels in a fixed-width font: swapped characters take the same space
  const noisy = el => {
    const node = [...el.childNodes].find(n => n.nodeType === 3 && n.data.trim()), text = node?.data; let busy = false;
    if (node) el.addEventListener('pointerenter', e => { if (busy || !mouse(e)) return; busy = true; scramble(text, 320, x => { node.data = x; }, () => { node.data = text; busy = false; }); });
  };
  // a layer that lights up under the mouse. It is created on the first mouse move, so phones never get one
  const light = (card, cls, area = card) => {
    let layer = null, ev = null;
    const paint = () => { const r = layer.getBoundingClientRect(); layer.style.setProperty('--mx', (ev.clientX - r.left) / r.width * 100 + '%'); layer.style.setProperty('--my', (ev.clientY - r.top) / r.height * 100 + '%'); ev = null; };
    area.addEventListener('pointermove', e => { if (!mouse(e)) return; if (!layer) card.append(layer = tag('i', cls)); if (!ev) requestAnimationFrame(paint); ev = e; card.classList.add('lit'); }, {passive:true});
    area.addEventListener('pointerleave', () => card.classList.remove('lit'));
  };
  const glow = hero => {
    let layer = null, x = 0, y = 0, tx = 0, ty = 0, on = false;
    const tick = () => { x += (tx - x) * .1; y += (ty - y) * .1; if (Math.abs(tx - x) + Math.abs(ty - y) < .5 || off()) on = false; layer.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`; if (on) requestAnimationFrame(tick); };
    hero.addEventListener('pointermove', e => { if (!mouse(e)) return; const r = hero.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; if (!layer) { hero.append(layer = tag('i', 'glow')); layer.getBoundingClientRect(); x = tx; y = ty; } hero.classList.add('lit'); if (!on) { on = true; requestAnimationFrame(tick); } }, {passive:true});
    hero.addEventListener('pointerleave', () => hero.classList.remove('lit'));
  };
  const tilt = el => {
    const area = el.closest('article,a,[data-spot]') || el; light(el, 'glare', area);   // a card's link can cover its picture, so the whole card listens
    follow(area, (x, y) => { el.style.transform = x || y ? `perspective(1100px) rotateX(${(y * -4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg)` : ''; }, null, el);
  };

  const seen = new WeakMap(), once = (el, key, f) => { const s = seen.get(el) || seen.set(el, new Set()).get(el); if (!s.has(key)) { s.add(key); f(el); } };
  const scan = (area = document) => {
    const each = (q, key, f) => { if (area.matches?.(q)) once(area, key, f); area.querySelectorAll(q).forEach(el => once(el, key, f)); };
    each('.r,[data-reveal],[data-count]', 'in', el => eye ? eye.observe(el) : el.classList.add('in'));
    each('[data-spot]', 'spot', el => el.dataset.spot === 'hero' ? glow(el) : light(el, 'spot')); each('[data-tilt]', 'tilt', tilt); each('[data-magnet]', 'magnet', magnet); each('[data-scramble]', 'noisy', noisy);
    each('.hero', 'depth', hero => { const word = hero.querySelector('.word'), me = hero.querySelector('.me'), put = (el, x, y, a, b) => { if (el) el.style.translate = x || y ? `${(x * a).toFixed(2)}px ${(y * b).toFixed(2)}px` : ''; }; follow(hero, (x, y) => { put(word, x, y, -6, -4); put(me, x, y, 9, 5); }); });
    each('.lap', 'lid', lap => { const lid = lap.querySelector('.lid'); if (lid) follow(lap, (x, y) => { lid.style.transform = x || y ? `rotateX(${(y * -4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg)` : ''; }); });
  };
  scan(); window.motionScan = scan;

  /* ---------- what's inside: scrolling takes the chosen model apart ---------- */
  const inside = () => {
    const box = document.getElementById('inside'), stage = box?.querySelector('.in-stage'), cv = document.getElementById('in-cv'); if (!stage || !cv) return;
    const svg = document.getElementById('in-lines'), btn = document.getElementById('in-toggle'), bar = box.querySelector('.in-bar i'), copy = box.querySelector('.in-copy'), foot = box.querySelector('.in-foot'), say = document.getElementById('in-say'), picks = [...box.querySelectorAll('[data-in-model]')];
    const NS = 'http://www.w3.org/2000/svg', svgAdd = (to, name) => to.appendChild(document.createElementNS(NS, name));
    // one list of labels per model. A label's place in its list is its number on narrow screens
    const lists = [...box.querySelectorAll('.in-labels')].map(el => { const spans = [...el.querySelectorAll('span[data-part]')]; return {el, model:el.dataset.for || 'salttech', tags:spans.map((s, i) => {
      const l = {el:s, name:s.dataset.part, i, when:.56 + .36 * i / Math.max(1, spans.length - 1)}; s.dataset.n = i + 1;
      if (svg) { l.g = svgAdd(svg, 'g'); l.path = svgAdd(l.g, 'path'); l.dot = svgAdd(l.g, 'circle'); l.num = svgAdd(l.g, 'text'); l.num.textContent = i + 1; } return l;
    })}; });
    let model = 'salttech', tags = [], bot = null, near = false, raf = 0, last = 0, at = 0, goal = 0, apart = true, pin = null, spin = 0, toSpin = 0, listed = false, asked = false, settle = 0;
    const NAME = {salttech:'SaltTech', seatrack:'SEATRACK'}, tell = s => { if (say) say.textContent = s; };
    const choose = () => { lists.forEach(o => { const on = o.model === model; o.el.hidden = !on; if (on) tags = o.tags; else o.tags.forEach(l => { l.el.classList.remove('on'); l.g?.classList.remove('on'); }); }); picks.forEach(b => b.setAttribute('aria-pressed', b.dataset.inModel === model)); cv.setAttribute('aria-label', `Illustrative 3D model of ${NAME[model] || model}. Parts: ${tags.map(l => l.el.textContent).join(', ')}. Left and right arrow keys turn it.`); };
    const flat = () => { cancelAnimationFrame(raf); bot = null; box.classList.remove('on'); box.classList.add('no3d'); lists.forEach(o => { o.el.hidden = false; }); };
    // leader lines follow the parts while the labels stay where they are
    const draw = s => tags.forEach(l => {
      const p = s[l.name]; if (!p || !l.side) return; const on = off() ? at === 1 : at > l.when; l.el.classList.toggle('on', on); if (!l.g) return; l.g.classList.toggle('on', on);
      const x = p.x.toFixed(1), y = p.y.toFixed(1); l.dot.setAttribute('cx', x); l.dot.setAttribute('cy', y); l.num.setAttribute('x', x); l.num.setAttribute('y', y);
      if (!listed) l.path.setAttribute('d', `M${l.x} ${l.y}h${l.side === 'left' ? 14 : -14}L${x} ${y}`);
    });
    const layout = () => {
      if (!bot) return; const r = stage.getBoundingClientRect(), W = r.width, H = r.height; if (!W || !H) return;
      const wide = W > 820, c = copy?.getBoundingClientRect(), f = foot?.getBoundingClientRect(), beside = c && c.width < W * .5 && c.right - r.left < W * .55, left = beside ? Math.max(c.right, f && f.width < W * .5 ? f.right : 0) - r.left + 24 : wide ? 48 : 16;
      const free = {l:left, r:wide ? 40 : 16, t:c && c.height && !beside ? c.bottom - r.top + 14 : 72 + (wide ? 34 : 14), b:f && f.height && f.right - r.left > left ? r.bottom - f.top + 16 : wide ? 44 : 20}, room = W - free.l - free.r;
      listed = room < 740; box.classList.toggle('listed', listed); tags.forEach(l => l.dot?.setAttribute('r', listed ? 9 : 3));
      // narrow: the names become a numbered list under the model, and the same numbers sit on the parts
      if (listed) {
        const rows = Math.ceil(tags.length / 2), top = H - free.b - rows * 24;
        tags.forEach(l => { l.side = 'list'; l.el.style.transform = `translate(${(free.l + (l.i >= rows) * room / 2).toFixed(1)}px,${(top + l.i % rows * 24).toFixed(1)}px)`; });
        bot.frame({l:free.l, r:free.r, t:free.t, b:free.b + rows * 24 + 12}); const s = bot.anchors(at); if (s) draw(s); return;
      }
      const col = Math.min(200, room * .25); box.style.setProperty('--in-w', col + 'px'); const size = tags.map(l => [l.el.offsetWidth, l.el.offsetHeight]);
      bot.frame({l:free.l + col * .92, r:free.r + col * .92, t:free.t + 8, b:free.b + 8}); const end = bot.anchors(1); if (!end) return;
      const all = tags.map((l, i) => ({l, w:size[i][0], h:size[i][1], p:end[l.name]})).filter(o => o.p).sort((a, b) => a.p.x - b.p.x), mid = free.l + room / 2, half = clamp(all.filter(o => o.p.x < mid).length, all.length - 4, 4), lo = free.t + 6, hi = H - free.b - 6, gap = 16;
      [['left', all.slice(0, half)], ['right', all.slice(half)]].forEach(([side, group]) => {
        group.sort((a, b) => a.p.y - b.p.y); let y = lo;
        group.forEach(o => { o.y = Math.max(y, o.p.y - o.h / 2); y = o.y + o.h + gap; });
        y = hi; for (const o of [...group].reverse()) { o.y = Math.min(o.y, y - o.h); y = o.y - gap; }   // back up from the bottom when the column is full
        group.forEach(o => { const x = side === 'left' ? free.l : W - free.r - o.w; o.l.side = side; o.l.x = (side === 'left' ? x + o.w + 6 : x - 6).toFixed(1); o.l.y = (o.y + o.h / 2).toFixed(1); o.l.el.style.transform = `translate(${x.toFixed(1)}px,${o.y.toFixed(1)}px)`; });
      });
      const s = bot.anchors(at); if (s) draw(s);
    };
    // scroll position, 0 to 1, with a short rest at both ends
    const track = () => { const r = box.getBoundingClientRect(), len = r.height - stage.offsetHeight; return len > 0 ? clamp((-r.top / len - .05) / .8) : 0; };
    // After a button press, pin holds the scroll position and the choice made there. Scrolling on starts from that choice, and both ends still come out right, so nothing jumps
    const target = () => {
      if (off()) return +apart; const p = track(); if (!pin) return p; if (pin.wait) return pin.t;
      if (p < .004 && pin.p > .01 || p > .996 && pin.p < .99) { pin = null; return p; }
      return p === pin.p ? pin.t : p > pin.p ? pin.t + (1 - pin.t) * (p - pin.p) / (1 - pin.p) : pin.t * p / pin.p;
    };
    const show = () => { if (btn) { const s = goal > .5 ? 'Put it together' : 'Take it apart'; if (btn.textContent !== s) btn.textContent = s; } if (bar) bar.style.transform = `scaleX(${at.toFixed(4)})`; };
    // labels step aside while the model turns, then find their new places
    const turning = () => { box.classList.add('turning'); clearTimeout(settle); settle = setTimeout(() => { if (spin !== toSpin) return turning(); layout(); box.classList.remove('turning'); }, 160); };
    const step = now => {
      raf = 0; if (!bot) return; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; goal = target();
      if (off()) { at = goal; spin = toSpin; } else {
        const most = dt * 1.15; at += Math.max(-most, Math.min(most, (goal - at) * (1 - Math.exp(-dt * 11)))); if (Math.abs(goal - at) < .0008) at = goal;
        spin += (toSpin - spin) * (1 - Math.exp(-dt * 10)); if (Math.abs(toSpin - spin) < .002) spin = toSpin;
      }
      bot.set(at, spin); show(); if (near && (at !== goal || spin !== toSpin)) raf = requestAnimationFrame(step);
    };
    const update = () => { if (!bot || raf) return; if (off()) return step(performance.now()); if (near) { last = performance.now(); raf = requestAnimationFrame(step); } };
    const hold = t => { if (off()) apart = t > .5; else pin = {p:track(), t, wait:true}; goal = t; show(); update(); };
    const turn = d => { toSpin += d; turning(); update(); };
    const load = () => window.load3d ? window.load3d() : new Promise((ok, no) => { if (window.KurtExplode) return ok(); const s = document.createElement('script'); s.src = 'lab3d.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
    const start = () => {
      at = goal = target(); bot = window.KurtExplode(cv, {model, onAnchors:draw}); bot.show(near); bot.set(at); layout(); box.classList.add('on'); show();
      if ('ResizeObserver' in window) { const ro = new ResizeObserver(() => { layout(); update(); }); [stage, copy, foot].forEach(e => e && ro.observe(e)); }
      document.fonts?.ready.then(layout);
    };
    choose(); show(); cv.addEventListener('webglcontextlost', flat);
    if (!eye) return flat();
    new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting) && !asked) { asked = true; o.disconnect(); load().then(start).catch(err => { console.warn('Exploded view:', err); flat(); }); } }, {rootMargin:'900px 0px'}).observe(box);
    new IntersectionObserver(e => { near = e[e.length - 1].isIntersecting; if (!near) pin = null; bot?.show(near); update(); }, {rootMargin:'80px 0px'}).observe(stage);
    addEventListener('scroll', () => { if (pin?.wait && Math.abs(track() - pin.p) > .001) pin.wait = false; update(); }, {passive:true});
    calm.addEventListener('change', () => { pin = null; apart = goal > .5; layout(); update(); });

    btn?.addEventListener('click', () => { const t = goal > .5 ? 0 : 1; hold(t); tell(NAME[model] + (t ? ' taken apart.' : ' put together.')); });
    document.getElementById('in-reset')?.addEventListener('click', () => { spin -= Math.round(spin / (2 * Math.PI)) * 2 * Math.PI; toSpin = 0; turning(); hold(0); tell(NAME[model] + ' reset: put together, first angle.'); });
    box.querySelectorAll('[data-in-turn]').forEach(b => b.addEventListener('click', () => { const d = +b.dataset.inTurn; turn(d * -.7); tell(d < 0 ? 'Turned left.' : 'Turned right.'); }));
    let swap = 0;
    picks.forEach(b => b.addEventListener('click', () => {
      if (b.dataset.inModel === model) return; model = b.dataset.inModel; choose(); if (!off() && !pin) pin = {p:track(), t:goal, wait:true}; tell(`Showing ${NAME[model]}, ${goal > .5 ? 'taken apart' : 'put together'}.`);
      if (!bot) return; box.classList.add('turning', 'swap'); clearTimeout(swap); clearTimeout(settle);
      swap = setTimeout(() => { if (!bot) return; spin = toSpin = 0; bot.set(at, 0); bot.model(model); layout(); box.classList.remove('turning', 'swap'); }, off() ? 0 : 180);
    }));
    cv.addEventListener('keydown', e => { const d = {ArrowLeft:-1, ArrowRight:1}[e.key]; if (!d || e.altKey || e.ctrlKey || e.metaKey) return; e.preventDefault(); turn(d * -.35); });
    // sideways drag turns it; up and down still scrolls the page
    let px = null; cv.addEventListener('pointerdown', e => { if (e.button) return; px = e.clientX; try { cv.setPointerCapture(e.pointerId); } catch {} });
    cv.addEventListener('pointermove', e => { if (px === null) return; const d = e.clientX - px; px = e.clientX; if (d) turn(d * -.009); }); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => cv.addEventListener(n, () => { px = null; }));
  };
  inside();

  // the hero's entrance runs in motion.css from the first paint; this marks it as finished
  const hero = document.querySelector('.hero'); if (hero) setTimeout(() => hero.classList.add('hero-in'), Math.max(0, 1000 - performance.now()));

  /* ---------- a project's picture grows into its case study ---------- */
  let active = null;
  window.motionSwap = (update, source) => {
    // a second click finishes the first move at once
    if (active) { const a = active; active = null; a.now(); a.vt?.skipTransition(); update(); return Promise.resolve(); }
    if (off() || !document.startViewTransition || document.hidden) { update(); return Promise.resolve(); }
    const named = new Set(), name = el => { if (el) { el.style.viewTransitionName = 'cover'; named.add(el); } }, clear = () => { named.forEach(el => { el.style.viewTransitionName = ''; }); named.clear(); };
    const inView = el => { const r = el?.isConnected && el.getBoundingClientRect(); return r && r.width && r.bottom > 0 && r.top < innerHeight ? el : null; }, cover = () => inView(document.querySelector('dialog[open] .cs-cover'));
    let ran = false; const now = () => { if (!ran) { ran = true; update(); } }, was = cover();
    name(was || inView(source)); const me = active = {now};
    try { me.vt = document.startViewTransition(() => { if (ran) return clear(); clear(); now(); name(cover() || (was ? inView(source) : null)); }); }
    catch { clear(); active = null; now(); return Promise.resolve(); }
    me.vt.ready.catch(() => {}); me.vt.finished.catch(() => {}).then(() => { clear(); if (active === me) active = null; });
    return me.vt.updateCallbackDone.catch(err => console.error(err));
  };
})();
