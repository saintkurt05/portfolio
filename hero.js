// The front page's salt run. Salt covers the top of PORTFOLIO, and the SaltTech robot crosses once and collects 80.58% of the grains,
// the prototype's average over five trials. The rest stays where it is. The robot is a picture drawn by source/hero-robot.src.js.
(() => {
  const word = document.querySelector('.hero .word'), text = document.getElementById('word'), num = document.getElementById('tally-n'), again = document.getElementById('salt-again'), tally = num.closest('.tally');
  if (!word || !text.getStartPositionOfChar || !('IntersectionObserver' in window)) return;
  const T = 12, RATE = .8058, MS = 4300, FW = 760, FH = 520, BW = 200, BX = 700, calm = matchMedia('(prefers-reduced-motion: reduce)'), root = document.documentElement;
  const cv = document.createElement('canvas'), g = cv.getContext('2d'), bot = new Image(), layer = () => document.createElement('canvas');
  cv.className = 'salt'; let kept, taken, xs, W = 0, H = 0, band = 0, rh = 0, rw = 0, M = 0, body, dpr = 1, raf = 0, t0 = 0, done = false, seen = false, fly = [], heap = [], last = 0;
  let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const TINT = ['#fff', '#fff', '#eaf2ff', '#d6e4fb', '#b4c9ee'];

  // the letters exactly as the page draws them, as a mask for the salt
  const letters = c => { const vb = [3.8, 0, 359.7, 87.5], h = word.offsetHeight; c.save(); c.setTransform(dpr * W / vb[2], 0, 0, dpr * h / vb[3], -vb[0] * dpr * W / vb[2], 0); c.font = '400 100px Anton'; c.fillStyle = '#e3ecfb'; [...'PORTFOLIO'].forEach((ch, i) => c.fillText(ch, text.getStartPositionOfChar(i).x, 86.7)); c.restore(); };
  const build = () => {
    seed = 11; W = word.offsetWidth; const h = word.offsetHeight; dpr = Math.min(devicePixelRatio || 1, 2);
    
    // the salt ends above the words in front of it
    const y0 = word.getBoundingClientRect().top, clear = Math.min(...['.hello', '.tally'].map(s => document.querySelector('.hero ' + s).getBoundingClientRect().top - y0));
    band = Math.max(90, Math.min(h * .4, W * .34, clear * .97)); rh = band / .76; rw = rh * FW / FH; M = Math.ceil(W * .009); H = Math.ceil(rh * .98);
    cv.width = (W + 2 * M) * dpr; cv.height = (H + T) * dpr; cv.style.cssText = `left:${-M}px;top:${-T}px;width:${W + 2 * M}px;height:${H + T}px`;
    const mask = layer(); mask.width = W * dpr; mask.height = H * dpr; const m = mask.getContext('2d', {willReadFrequently:true}); letters(m);
    const px = m.getImageData(0, 0, mask.width, mask.height).data, on = (x, y) => px[((y * dpr | 0) * mask.width + (x * dpr | 0)) * 4 + 3] > 120;
    kept = layer(); taken = layer(); for (const l of [kept, taken]) { l.width = mask.width; l.height = mask.height; }
    const a = kept.getContext('2d'), b = taken.getContext('2d');
    // a solid crust that thins out towards its lower edge
    b.drawImage(mask, 0, 0); b.globalCompositeOperation = 'destination-in'; const f = b.createLinearGradient(0, 0, 0, band * dpr); f.addColorStop(0, '#000'); f.addColorStop(.55, 'rgba(0,0,0,.95)'); f.addColorStop(1, 'transparent'); b.fillStyle = f; b.fillRect(0, 0, mask.width, mask.height); b.globalCompositeOperation = 'source-over';
    const grains = [], n = Math.round(Math.min(5200, Math.max(1500, W * band / 75)));
    for (let tries = 0; grains.length < n && tries < n * 12; tries++) {
      const x = rnd() * W, y = Math.pow(rnd(), .9) * band * 1.06; if (!on(Math.min(W - 1, x), y)) continue;
      grains.push({x, y, s:1 + rnd() * (W < 600 ? 1.3 : 2.1), c:TINT[rnd() * 5 | 0], left:Math.sin(x / 47 + 1) * Math.sin(y / 23 + x / 190) + rnd() * 1.5});
    }
    // a real brush misses in patches, not evenly
    grains.sort((p, q) => q.left - p.left); const stay = Math.round(grains.length * (1 - RATE)), put = (c, p) => { c.fillStyle = p.c; c.fillRect(p.x * dpr, p.y * dpr, p.s * dpr, p.s * dpr); };
    grains.slice(0, stay).forEach(p => put(a, p)); const gone = grains.slice(stay); gone.forEach(p => put(b, p)); xs = gone.map(p => p.x).sort((p, q) => p - q);
    // the robot once, at its final size, with a shadow under it and a darker tray so the salt inside shows
    body = layer(); body.width = rw * dpr; body.height = rh * dpr; const o = body.getContext('2d'); o.scale(dpr, dpr); o.imageSmoothingQuality = 'high';
    o.shadowColor = 'rgba(3,8,24,.6)'; o.shadowBlur = rh * .05 * dpr; o.shadowOffsetY = rh * .025 * dpr; o.drawImage(bot, 0, 0, FW - BW, FH, 0, 0, rw * (FW - BW) / FW, rh); o.shadowColor = 'transparent';
    o.fillStyle = 'rgba(10,24,62,.62)'; o.fillRect(rw * .462, rh * .235, rw * .2, rh * .47);
    xs.all = grains.length; heap = Array.from({length:420}, () => ({x:.468 + rnd() * .18, y:.245 + rnd() * .435, s:3 + rnd() * 6, c:TINT[rnd() * 5 | 0]}));
  };
  const count = v => { num.textContent = v.toFixed(2) + '%'; };
  const at = () => g.setTransform(1, 0, 0, 1, M * dpr, T * dpr);
  const still = () => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); at(); g.drawImage(kept, 0, 0); };
  const end = () => { cancelAnimationFrame(raf); raf = 0; done = true; fly = []; tally.classList.remove('going'); still(); count(RATE * 100); };

  const frame = now => {
    if (calm.matches || root.classList.contains('packet-on')) return end();
    const t = Math.min(1, Math.max(0, (now - t0) / MS)), dt = Math.min(.04, (now - last) / 1000 || .016); last = now;
    const e = t < .12 ? t * t / .24 : t - .06, left = -rw + e / .94 * (W + rw * 1.05), tip = left + rw * BX / FW, z = rh / FH, top = rh * -.115;
    still(); const cut = Math.max(0, tip - rw * .05); if (cut < W) g.drawImage(taken, cut * dpr, 0, taken.width - cut * dpr, taken.height, cut * dpr, 0, taken.width - cut * dpr, taken.height);
    let k = 0, hi = xs.length; while (k < hi) { const mid = k + hi >> 1; xs[mid] < cut ? k = mid + 1 : hi = mid; } count(k / xs.all * 100);
    g.setTransform(dpr, 0, 0, dpr, M * dpr, T * dpr);
    g.drawImage(body, left, top, rw, rh);
    heap.slice(0, Math.round(heap.length * k / xs.length)).forEach(p => { g.fillStyle = p.c; g.fillRect(left + p.x * rw, top + p.y * rh, p.s * z, p.s * z); });
    g.drawImage(bot, FW + BW * (Math.floor(e * W / 13) % 8), 0, BW, FH, left + (FW - BW) * z, top, BW * z, rh);
    // grains thrown up by the brush and into the base
    if (tip > 0 && cut < W) { for (let i = 0; i < 5; i++) fly.push({x:.93, y:.2 + rnd() * .62, u:-.55 - rnd() * .5, h:0, v:1.6 + rnd() * 1.5, s:1.2 + rnd() * 2.4, c:TINT[rnd() * 5 | 0]}); window.sfx?.play('salt'); }
    fly = fly.filter(p => { p.x += p.u * dt; p.h += p.v * dt; p.v -= 7.5 * dt; if (p.h < 0) return false; g.fillStyle = p.c; g.fillRect(left + p.x * rw, top + p.y * rh - p.h * rh * .55, p.s, p.s); return true; });
    raf = t < 1 ? requestAnimationFrame(frame) : (end(), 0);
  };
  const cover = () => { still(); g.drawImage(taken, 0, 0); count(0); tally.classList.add('going'); };
  const run = (wait = 0) => { cancelAnimationFrame(raf); done = false; fly = []; cover(); t0 = performance.now() + wait; last = t0; raf = requestAnimationFrame(frame); };

  again.addEventListener('click', () => run(380));
  bot.src = 'img/hero-robot.webp';
  Promise.all([bot.decode(), document.fonts.load('400 100px Anton')]).then(() => {
    build(); word.append(cv); const later = root.classList.contains('packet-on') || calm.matches; if (later) end(); else cover();
    new IntersectionObserver(([e]) => { if (e.isIntersecting && !seen && !done) { seen = true; run(Math.max(350, 1250 - performance.now())); } else if (!e.isIntersecting && raf) end(); }).observe(word);
    let wait; new ResizeObserver(() => { if (word.offsetWidth === W) return; clearTimeout(wait); wait = setTimeout(() => { build(); end(); seen = true; }, 120); }).observe(word);
    calm.addEventListener('change', () => { if (calm.matches) end(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden && raf) end(); });
  }).catch(() => {});   // without the picture the page keeps its plain PORTFOLIO
})();
