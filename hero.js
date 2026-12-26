// A salt field at dusk, drawn pixel by pixel in code. The person is Kurt's own photo and the robot is drawn after the real SaltTech.
(() => {
  const cv = document.getElementById('scene'), g = cv.getContext('2d', {willReadFrequently: true}), calm = matchMedia('(prefers-reduced-motion: reduce)'); if (!g) return; let still = calm.matches;
  const B = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v => (v + .5) / 16 - .5), bay = (x, y) => B[(y & 3) * 4 + (x & 3)];
  const hex = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
  const SKY = ['#0b1136','#111c55','#1b2f7d','#2f4ba6','#5a6cc0','#9a86c0','#d99aa6','#f6b78c','#ffd79a'].map(hex);
  const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
  const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b); return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v; };
  const fbm = (x, y) => noise(x, y) * .55 + noise(x * 2.1, y * 2.1) * .28 + noise(x * 4.3, y * 4.3) * .17;
  let W, H, hz, sx, sr, base, stars, glints, robotY, deck, me, small;
  const img = new Image; img.src = 'img/kurt.webp';

  function build() {
    deck = null; const vw = cv.clientWidth, vh = cv.clientHeight; small = vw < 760;
    const px = small ? 3 : Math.max(3, Math.round(vw / 400)); W = Math.ceil(vw / px); H = Math.ceil(vh / px); cv.width = W; cv.height = H;
    hz = Math.round(H * (small ? .56 : .55)); sx = Math.round(W * (small ? .24 : .4)); sr = Math.round(H * (small ? .05 : .1));
    base = g.createImageData(W, H); const d = base.data;
    const put = (x, y, c) => { if (x < 0 || y < 0 || x >= W || y >= H) return; const k = (y * W + x) * 4; d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = 255; };
    const get = (x, y) => { const k = (y * W + x) * 4; return [d[k], d[k + 1], d[k + 2]]; };
    const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
    const sky = (t, x, y) => SKY[Math.max(0, Math.min(8, Math.round(Math.pow(t, 1.25) * 8 + bay(x, y) * .95)))];
    // sky, clouds, sun
    for (let y = 0; y < hz; y++) for (let x = 0; x < W; x++) {
      const t = y / hz; let c = sky(t, x, y);
      const n = fbm(x / 46 + 3, y / 9 + 7) + (t - .55) * .12 + bay(x, y) * .035 - (small ? (y < H * .37 ? .2 : 0) : x < W * .42 && y > H * .1 && y < H * .46 ? .2 * Math.min(1, (W * .42 - x) / 30) : 0), up = fbm(x / 46 + 3, (y + 2) / 9 + 7);
      if (t > .16 && t < .93 && n > .6) { const lit = up < .585; c = lit ? hex(t > .55 ? '#ffc79a' : '#d48fae') : n > .68 ? hex(t > .55 ? '#8a62a0' : '#33408f') : hex(t > .55 ? '#c07fa4' : '#4a55a8'); }
      const r = Math.hypot(x - sx, (y - hz + sr * .8) * 1.02); if (r < sr) c = hex(y < hz - sr * 1.05 ? '#fff3cf' : '#ffe3a3'); else if (r < sr * 1.9 && bay(x, y) + .5 < (1.9 - r / sr) * .55) c = hex('#ffd79a');
      put(x, y, c);
    }
    // two ridges
    for (let x = 0; x < W; x++) { const a = Math.round(hz - 5 - fbm(x / 42, 2) * H * (.115 - .07 * Math.exp(-(((x - sx) / (sr * 2.6)) ** 2)))), b = Math.round(hz - 1 - fbm(x / 23 + 9, 5) * H * .055);
      for (let y = a; y < hz; y++) put(x, y, y < a + 1 ? hex('#a583b8') : hex(bay(x, y) > (y - a) / 26 - .3 ? '#5a5ea6' : '#7a70b0'));
      for (let y = b; y < hz; y++) put(x, y, hex(y === b ? '#4a4c94' : '#2a3274')); }
    // salt pans: still water that mirrors the sky, split by low walls
    const vx = sx + W * .04, deep = H - hz; glints = [];
    for (let y = hz; y < H; y++) { const f = (y - hz) / deep, z = 1 / (f + .045), row = z * 1.15, wallH = Math.abs(row - Math.round(row)) < .05 + f * .05 && f > .012;
      for (let x = 0; x < W; x++) { const col = (x - vx) * z / W * 1.05, near = Math.abs(col + .5 - Math.round(col + .5)), wall = near < .012 + .012 * z * .16; const pan = hash(Math.round(row + .5), Math.floor(col) + 40);
        let c = sky(Math.max(0, .97 - f * 1.35), x, y);
        if (hash(x >> 2, y) > .9) c = mix(c, [255, 220, 180], .16);
        const salt = pan > .62 ? fbm(x / 9, y / 3) : 0; if (salt > .46 + bay(x, y) * .1) c = hex(salt > .58 ? '#dfe7ff' : '#a9b8ec');
        const sun = Math.abs(x - sx) < sr * (.35 + f * .5) * (.55 + hash(3, y) * .6); if (sun && bay(x, y) > -.32 + f * .75) { c = hex('#ffdc9c'); }
        if (Math.abs(x - sx) < sr && f < .7 && hash(x, y) > .86) glints.push([x, y]);
        if (wallH || wall) c = hex(wallH && hash(x, y) > .55 ? '#4b4a86' : '#23295f');
        put(x, y, c); } }
    // heaps of salt
    const heap = (cx, by, w, h) => { for (let y = 0; y < h; y++) { const half = w / 2 * Math.pow(y / h, .82); for (let x = -half; x <= half; x++) { const u = x / (half + 1) + bay(Math.round(cx + x), by - h + y) * .5 + (hash(Math.round(x), y + cx) - .5) * .3; put(Math.round(cx + x), Math.round(by - h + y), hex(u < -.45 ? '#fff0d6' : u < .1 ? '#e8edff' : u < .55 ? '#a7b6ee' : '#6677c4')); } }
      for (let x = -w / 2; x < w / 2; x++) if (bay(Math.round(cx + x), by) > -.2) put(Math.round(cx + x + 1), by, hex('#1d2358')); };
    [[.07, .07, .035], [.17, .1, .05], [.29, .075, .035], [.52, .08, .04], [.6, .13, .065], [.73, .09, .045], [.86, .07, .035], [.95, .12, .06]].forEach(([x, y, s]) => heap(W * x | 0, hz + deep * y | 0, H * s * 1.9, Math.max(3, H * s | 0)));
    if (!small) { heap(W * .055 | 0, hz + deep * .5 | 0, H * .3, H * .15 | 0); heap(W * .175 | 0, hz + deep * .43 | 0, H * .17, H * .085 | 0); }
    // near bank, crusted with salt
    const top = x => H - deep * (small ? .3 : .27) - fbm(x / 34, 1) * deep * .12 + (small ? 0 : (x / W) * -deep * .05);
    for (let x = 0; x < W; x++) for (let y = Math.round(top(x)); y < H; y++) { const e = y - top(x), n = fbm(x / 30, y / 5) * .55 + .34 - e / (deep * .5) * .42 + bay(x, y) * .2; put(x, y, hex(e < 1.2 ? '#fbe3cf' : n > .56 ? '#e3e9ff' : n > .38 ? '#b3c0f0' : n > .2 ? '#8494d6' : '#5f70bd')); }
    robotY = x => Math.round(top(x) + deep * .12);
    for (let k = 0; k < 120; k++) { const x = hash(k, 5) * W | 0, y = H - hash(k, 6) * deep * .2 | 0; put(x, y, [255, 255, 255]); put(x + 1, y + 1, hex('#2a3479')); }
    stars = Array.from({length: small ? 34 : 70}, (_, k) => [hash(k, 1) * W | 0, Math.pow(hash(k, 2), 1.5) * hz * .5 | 0, hash(k, 3) * 6.28, hash(k, 4) > .9]).filter(([x, y]) => !(y > H * .09 && x < W * (small ? .8 : .36)));
    person();
  }

  // the photo, cut down to big pixels and a small set of colors, then lit by the sunset
  function person() {
    if (!img.naturalWidth) { me = null; return; }
    const h = Math.round(H * (small ? .47 : .74)), w = Math.round(h * 900 / 1198), c = document.createElement('canvas'); c.width = w + 2; c.height = h + 2; const q = c.getContext('2d', {willReadFrequently: true});
    const half = document.createElement('canvas'); half.width = w * 2; half.height = h * 2; const hq = half.getContext('2d'); hq.imageSmoothingQuality = 'high'; hq.drawImage(img, 0, 0, w * 2, h * 2);
    q.imageSmoothingQuality = 'high'; q.drawImage(half, 1, 1, w, h); const p = q.getImageData(0, 0, w + 2, h + 2), d = p.data, w2 = w + 2, A = new Uint8Array(w2 * (h + 2)); for (let i = 0; i < A.length; i++) A[i] = d[i * 4 + 3] > 120 ? 1 : 0;
    const HAIR = ['#0a0d28','#171b46','#2c3270','#4a4f94'], SKIN = ['#3a1f3f','#6d3a52','#a65f5f','#d08d74','#efb68e','#ffd8ae'], TEE = ['#3b4a9a','#5e70bf','#8c9ede','#bccaf5','#e6ecff','#fff6e6'], pal = [HAIR, SKIN, TEE].map(a => a.map(hex));
    for (let y = 0; y < h + 2; y++) for (let x = 0; x < w2; x++) { const i = y * w2 + x, k = i * 4;
      if (!A[i]) { const edge = A[i - 1] || A[i + 1] || A[i - w2] || A[i + w2]; d[k] = 12; d[k + 1] = 15; d[k + 2] = 46; d[k + 3] = edge ? 255 : 0; continue; }
      const r = d[k], gg = d[k + 1], b = d[k + 2], l = (r * .4 + gg * .45 + b * .15) / 255, sat = Math.max(r, gg, b) - Math.min(r, gg, b), kind = l < .24 && sat < 46 ? 0 : sat > 34 && r > b + 22 ? 1 : l < .3 ? 0 : 2, face = y < h * .37 && kind === 2, P = pal[face ? (l < .42 ? 0 : 1) : kind];
      let v = face ? (l < .42 ? l * 1.1 : (l - .12) * 1.35) : kind === 0 ? l * (y > h * .13 && y < h * .47 ? 1.5 : 3.6) : kind === 1 ? (l - .12) * 1.35 : (l - .34) * 1.55; if (!A[i - 1] || !A[i - 2]) v += .3; if (!A[i + 1] || !A[i + 2]) v -= .16;
      const o = P[Math.max(0, Math.min(P.length - 1, Math.round(v * (P.length - 1) + bay(x, y) * .5)))]; d[k] = o[0]; d[k + 1] = o[1]; d[k + 2] = o[2]; d[k + 3] = 255; }
    q.putImageData(p, 0, 0); me = {c, x: Math.round(small ? W * .5 - w * .44 : W * .735 - w / 2), y: H - h + Math.round(h * (small ? .03 : .025))};
  }

  function plank() { const th = Math.round(H * (small ? .04 : .075)), y0 = H - th, x0 = small ? 0 : me.x - W * .035 | 0, x1 = small ? W : me.x + me.c.width + W * .035 | 0;
    for (let y = y0; y < H; y++) for (let x = x0; x < x1; x++) { const e = y - y0, n = noise(x / 13, y * 1.7) + bay(x, y) * .25; g.fillStyle = e < 1 ? '#ffd7a0' : e === 1 ? '#d99a66' : n > .62 ? '#b97a50' : n > .3 ? '#96593f' : '#6b3c38'; g.fillRect(x, y, 1, 1); } }

  // the robot, side on: wood base, motors, batteries, board, belt, blue brush, blue-rimmed wheels
  const K = {w:'#b57d4c',W:'#d9a468',d:'#6e4530',k:'#10143c',m:'#8d93b8',M:'#5a6090',g:'#7fe08a',G:'#3f9a68',b:'#3b82f6',B:'#8fbaff',n:'#1d4fc4',c:'#cfe0ff',a:'#2f6fd0',y:'#ffdc9c'};
  const BOT = ['...........gggg..............','..........gGGGGg.mm..........','....mmmm..kkkkkk.mMk.........','...mMMMMk.aaaaaaakMk.........','...mMMMMkyaakaaaak.k.c.......','..WWWWWWWWWWWWWWWWWWkcc......','..wwwwwwwwwwwwwwwwwwwkccc....','..wddwwwwwwwwwwddwwwwwkccc...','..wwwwwwwwwwwwwwwwwwwwwkccb.b','...kkkk.......kkkk..WWWWkbBbb','..kbbbbk.....kbbbbk.wdddkBbnb','..kbkkbk.....kbkkbk.wwwwkbBbb','..kbbbbk.....kbbbbk......bnb.','...kkkk.......kkkk.......b.b.'];
  function robot(x, y, t) { const z = small ? 1 : Math.max(1, Math.round(H / 112)); BOT.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === '.') return; if (i > 23 && j > 7 && 'bBn'.includes(ch)) ch = 'bBn'[(i + j + (t * 7 | 0)) % 3]; g.fillStyle = K[ch]; g.fillRect(x + i * z, y + (j - 14) * z, z, z); })); }

  function draw(ms) { const t = ms / 1000; g.putImageData(base, 0, 0);
    for (const [x, y, p, big] of stars) { const a = .45 + .55 * Math.sin(t * 1.3 + p); if (a < .1) continue; g.globalAlpha = a; g.fillStyle = '#fff'; g.fillRect(x, y, 1, 1); if (big) { g.globalAlpha = a * .5; g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); } }
    g.globalAlpha = 1; g.fillStyle = '#fff6df'; glints.forEach(([x, y], i) => { if (Math.sin(t * 2.2 + i * 1.7) > .55) g.fillRect(x, y, 2, 1); });
    const x0 = small ? -34 : W * .03, x1 = small ? W * .1 : W * .43, u = still ? .72 : (Math.sin(t * .11 - 1.2) * .5 + .5); const x = Math.round(x0 + (x1 - x0) * u); robot(x, small ? robotY(8) : robotY(x + 20) + (still ? 0 : (t * 3 | 0) % 2 ? 0 : 0), still ? 0 : t);
    if (me) { g.drawImage(me.c, me.x, me.y); if (!deck) { deck = document.createElement('canvas'); deck.width = W; deck.height = H; const save = g.getImageData(0, 0, W, H); g.clearRect(0, 0, W, H); plank(); deck.getContext('2d').drawImage(cv, 0, 0); g.putImageData(save, 0, 0); } g.drawImage(deck, 0, 0); } }
  let last = 0, on = true; const loop = ms => { if (on && !still && !document.querySelector('dialog[open]') && ms - last > 110) { last = ms; draw(ms); } requestAnimationFrame(loop); };
  const start = () => { build(); draw(performance.now()); }; img.onload = () => { person(); draw(performance.now()); }; start();
  let w0 = innerWidth; addEventListener('resize', () => { if (innerWidth !== w0 || !small) { w0 = innerWidth; start(); } });
  new IntersectionObserver(e => { on = e[0].isIntersecting; }).observe(cv);
  calm.addEventListener('change', () => { still = calm.matches; draw(performance.now()); });
  // the menu turns solid once the picture is behind it
  new IntersectionObserver(e => document.documentElement.classList.toggle('past', !e[0].isIntersecting), {rootMargin: '-30% 0px 0px'}).observe(cv.parentElement);
  requestAnimationFrame(loop);
})();
