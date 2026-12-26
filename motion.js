/* All movement on the site: reveals, cursor light, tilt, magnetic buttons, parallax and page transitions.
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
  };
  scan(); window.motionScan = scan;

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
