// Packet Mode: the 3D network of five hops. Built into packet3d.js, which loads only when a visitor opens Packet Mode.
// The words, buttons and addresses are in packet.js; this file only draws.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { V, mat, mesh, box, robot } from './salt-robot.src.js';

const HOPS = [V(0, 0, 0), V(10, 2, -26), V(-6, -1, -54), V(8, 1.5, -82), V(0, 0, -112)], LAST = HOPS.length - 1;
const STOP = [V(0, 0, 0), V(0, 0, 0), V(-2.1, .1, 1.5), V(.4, 1.6, 0), V(0, 0, 2.1)];   // where the packet waits at each hop
const UP = V(0, 1, 0), tau = Math.PI * 2, clamp = THREE.MathUtils.clamp, glow = (color, o = {}) => new THREE.MeshBasicMaterial({ color, ...o });
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, spread = n => (rnd() - .5) * n;   // the same network every time

// a curve that passes point i of the list exactly at i / (length - 1)
const through = (list, bend) => { const p = []; list.forEach((a, i) => { p.push(a); const b = list[i + 1]; if (b) p.push(a.clone().lerp(b, .5).add(bend(i))); }); return new THREE.CatmullRomCurve3(p, false, 'catmullrom', .5); };
const text = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };

/* ---------- the five hops. Each returns a group and tick(time, near), where near is 1 when the visitor is there ---------- */
const handshake = () => {
  const g = new THREE.Group(), halves = [0, 1].map(k => { const h = new THREE.Group(); h.add(new THREE.Mesh(new THREE.TorusGeometry(1.7, .075, 14, 80, Math.PI * .94), glow(k ? '#3b82f6' : '#dbeafe')), new THREE.Mesh(new THREE.TorusGeometry(2.05, .02, 8, 80, Math.PI * .8), glow('#2563eb'))); h.rotation.z = k ? Math.PI : 0; g.add(h); return h; });
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(.85, 1), glow('#2563eb', { wireframe: true, transparent: true, opacity: .55 })); g.add(core);
  return { g, tick: (t, n) => { halves.forEach((h, k) => { const open = (1 - n) * 1.6; h.position.set(0, (k ? -1 : 1) * open * .5, (k ? -1 : 1) * open); h.rotation.x = (1 - n) * (k ? -.7 : .7); }); g.rotation.set(.12, -.35 + Math.sin(t * .4) * .12, t * .12); core.rotation.set(t * .3, t * .4, 0); } };
};
const tunnel = () => {
  const g = new THREE.Group(), N = 15, rings = new THREE.InstancedMesh(new THREE.TorusGeometry(1.75, .032, 6, 6), glow('#ffffff'), N), d = new THREE.Object3D(), c = new THREE.Color();
  const letters = text(1024, 1024, x => { x.clearRect(0, 0, 1024, 1024); x.font = '44px "Space Mono", monospace'; const s = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*'; for (let r = 0; r < 20; r++) for (let k = 0; k < 24; k++) { x.fillStyle = `rgba(147,197,253,${.12 + rnd() * .75})`; x.fillText(s[rnd() * s.length | 0], 6 + k * 43, 42 + r * 51); } });
  letters.wrapS = letters.wrapT = THREE.RepeatWrapping; letters.repeat.set(2, 1.4);
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 8.6, 48, 1, true), glow('#ffffff', { map: letters, transparent: true, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })); wall.rotation.x = Math.PI / 2; g.add(rings, wall); g.rotation.y = -.5; g.rotation.x = .1; g.scale.setScalar(.8);
  let open = 0, goal = 0;
  return { g, unlock: v => { goal = v ? 1 : 0; }, tick: (t, n, dt) => { open += (goal - open) * (1 - Math.exp(-dt * 4)); for (let i = 0; i < N; i++) { d.position.set(0, 0, (i - (N - 1) / 2) * .62); d.rotation.z = (1 - open) * (t * (i % 2 ? .35 : -.35) + i * .35); d.scale.setScalar(1 + Math.sin(t * 1.5 - i * .5) * .035 + open * .06); d.updateMatrix(); rings.setMatrixAt(i, d.matrix); rings.setColorAt(i, c.set(i % 3 ? '#1d4ed8' : '#60a5fa').lerp(new THREE.Color('#bfdbfe'), open * .75)); } rings.instanceMatrix.needsUpdate = true; rings.instanceColor.needsUpdate = true; letters.offset.set(t * .015, t * .05 * (1 - open * .8)); wall.material.opacity = .8 - open * .55; } };
};
const rack = () => {
  const g = new THREE.Group(), shell = mat('#111a2e', { roughness: .4, metalness: .4 }), edge = new THREE.LineBasicMaterial({ color: '#2563eb' }), d = new THREE.Object3D(), c = new THREE.Color(), spots = [];
  [[-1.35, -.35, .2], [0, 0, 0], [1.35, -.35, .2]].forEach(([x, z, r], k) => { const cab = new THREE.Group(), geo = new THREE.BoxGeometry(1.15, 3.5, 1.1); cab.position.set(x, 0, z); cab.rotation.y = -Math.sign(x) * r; cab.add(new THREE.Mesh(geo, shell), new THREE.LineSegments(new THREE.EdgesGeometry(geo), edge)); for (let i = 0; i < 8; i++) { cab.add(box(.98, .3, .05, mat(i % 2 ? '#1b2740' : '#16203a'), 0, -1.4 + i * .4, .56, .02)); for (let q = 0; q < 6; q++) spots.push([cab, -.38 + q * .11, -1.4 + i * .4, k * 7 + i * 3 + q]); } g.add(cab); cab.updateMatrixWorld(); });
  const leds = new THREE.InstancedMesh(new THREE.BoxGeometry(.05, .05, .03), glow('#ffffff'), spots.length); spots.forEach(([cab, x, y], i) => { d.position.set(x, y, .6).applyMatrix4(cab.matrix); d.rotation.copy(cab.rotation); d.updateMatrix(); leds.setMatrixAt(i, d.matrix); }); g.add(leds);
  // three playing cards for Balatro Assist, drawn here
  const cards = [['A', '#2563eb'], ['K', '#0f172a'], ['Q', '#2563eb']].map(([r, col], i) => { const face = text(300, 420, x => { x.fillStyle = '#e8effd'; x.fillRect(0, 0, 300, 420); x.strokeStyle = col; x.lineWidth = 6; x.strokeRect(16, 16, 268, 388); x.fillStyle = col; x.font = '190px Anton, Impact, sans-serif'; x.textAlign = 'center'; x.fillText(r, 150, 236); x.beginPath(); x.moveTo(150, 278); x.lineTo(188, 326); x.lineTo(150, 374); x.lineTo(112, 326); x.fill(); }); const m = new THREE.Mesh(new THREE.BoxGeometry(.78, 1.1, .03), [0, 1, 2, 3].map(() => mat('#93c5fd')).concat(mat('#9fb0cc', { map: face }), mat('#1d4ed8'))); g.add(m); return m; });
  g.rotation.y = -.32;
  return { g, tick: (t, n) => { cards.forEach((m, i) => { const a = i - 1; m.position.set(a * .85, -.55 + Math.sin(t * 1.1 + i) * .07 + (1 - n) * -1, 1.55 + (i === 1 ? .15 : 0)); m.rotation.set(-.08, Math.sin(t * .7 + i) * .12, -a * .16); }); spots.forEach((s, i) => leds.setColorAt(i, c.set(Math.sin(t * (1.5 + s[3] % 5 * .6) + s[3] * 1.7) > .1 ? '#60a5fa' : '#12275a'))); leds.instanceColor.needsUpdate = true; } };
};
const device = () => {
  const g = new THREE.Group(), r = robot(), d = new THREE.Object3D(); r.part.extra.visible = false; r.part.extra.children.slice(1).forEach(w => { w.visible = true; }); const turn = new THREE.Group(); turn.add(r.bot); turn.scale.setScalar(1.95); turn.position.y = -.95; g.add(turn);
  g.add(mesh(new THREE.CylinderGeometry(2.7, 2.85, .12, 72), mat('#0d1a38', { roughness: .6 }), 0, -1.02, 0)); const rim = mesh(new THREE.TorusGeometry(2.76, .02, 8, 120), glow('#3b82f6'), 0, -.95, 0); rim.rotation.x = Math.PI / 2; g.add(rim);
  const salt = new THREE.InstancedMesh(new THREE.BoxGeometry(.1, .1, .1), mat('#8fa3c4', { roughness: .95 }), 150); for (let i = 0; i < 150; i++) { const a = rnd() * tau, q = 1.75 + rnd() * .85; d.position.set(Math.cos(a) * q, -.91, Math.sin(a) * q); d.rotation.set(0, rnd() * 3, 0); d.scale.setScalar(.5 + rnd()); d.updateMatrix(); salt.setMatrixAt(i, d.matrix); } g.add(salt);
  const waves = [0, 1, 2].map(() => { const w = new THREE.Mesh(new THREE.TorusGeometry(1, .012, 6, 60, Math.PI), glow('#60a5fa', { transparent: true })); w.position.set(-.5, .15, 0); g.add(w); return w; }); g.rotation.x = .16; g.scale.setScalar(.84);
  return { g, tick: (t, n) => { turn.rotation.y = .7 + Math.sin(t * .35) * .55; r.brush.rotation.z = -t * 3; r.wheels.forEach(w => { w.rotation.z = -t * 1.2; }); waves.forEach((w, i) => { const k = (t * .45 + i / 3) % 1; w.scale.setScalar(.3 + k * 1.5); w.material.opacity = (1 - k) * n; }); } };
};
const server = () => {
  const g = new THREE.Group(), geo = new THREE.BoxGeometry(1.5, 3.6, 1.5), body = new THREE.Mesh(geo, mat('#111a2e', { metalness: .5, roughness: .3 })); g.add(body, new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: '#60a5fa' })));
  for (let i = 0; i < 9; i++) g.add(mesh(new THREE.BoxGeometry(1.1, .035, .03), glow(i % 3 ? '#1d4ed8' : '#93c5fd'), 0, -1.4 + i * .35, .77));
  const rings = [2.1, 2.5, 2.95].map((r, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, i === 1 ? .045 : .016, 8, 140), glow(['#2563eb', '#3b82f6', '#1d4ed8'][i])); g.add(m); return m; });
  const beam = mesh(new THREE.CylinderGeometry(.05, .05, 60, 10), glow('#3b82f6', { transparent: true, opacity: .6 }), 0, 30, 0); g.add(beam);
  return { g, tick: (t, n) => { body.parent.rotation.y = -.5 + Math.sin(t * .25) * .15; rings.forEach((m, i) => { m.rotation.set(Math.PI / 2 + Math.sin(t * .3 + i) * .22, Math.cos(t * .24 + i * 2) * .2, 0); m.scale.setScalar(.75 + n * .25); }); } };
};

window.KurtPacket = function (host, { onLost = () => {} } = {}) {
  seed = 7; const cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true');
  const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance' }); renderer.toneMapping = THREE.NeutralToneMapping; host.append(cv);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, .1, 160); scene.background = new THREE.Color('#050505'); scene.fog = new THREE.FogExp2('#050505', .021);
  const key = new THREE.DirectionalLight('#ffffff', .95), rim = new THREE.DirectionalLight('#3b82f6', 3.4); key.position.set(3, 6, 8); rim.position.set(-5, 2, -5); scene.add(new THREE.HemisphereLight('#c7dbff', '#0b1f4d', .5), key, rim);
  const route = through(HOPS.map((p, i) => p.clone().add(STOP[i])), i => V(i % 2 ? -3 : 3, i % 2 ? -1.6 : 1.6, 0)), path = through(HOPS.map(p => p.clone().add(V(-1.7, .85, 9))), i => V(i % 2 ? -4.5 : 4.5, i % 2 ? 2.6 : -.8, 0)), aim = through(HOPS.map(p => p.clone().add(V(-2.15, 0, 0))), () => V(0, 0, 0));

  // backbone: one bright fiber with thin ones around it, then branches with a small node at each end
  scene.add(new THREE.Mesh(new THREE.TubeGeometry(route, 500, .022, 6), glow('#2563eb')));
  for (let k = 0; k < 6; k++) { const a = k / 6 * tau, pts = []; for (let i = 0; i <= 420; i++) { const t = i / 420, r = .28 + .5 * Math.abs(Math.sin(t * Math.PI * LAST)); pts.push(route.getPoint(t).add(V(Math.cos(a + t * 16) * r, Math.sin(a + t * 16) * r, 0))); } scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: k % 2 ? '#1d4ed8' : '#1e3a8a', transparent: true, opacity: .75 }))); }
  const o = new THREE.Object3D(), many = (geo, m, n) => { const i = new THREE.InstancedMesh(geo, m, n); i.frustumCulled = false; scene.add(i); return i; }, twigs = [], line = [];
  for (let i = 0; i < 110; i++) { const a = route.getPoint(rnd()), s = rnd() * tau, l = 3.5 + rnd() * 9, b = a.clone().add(V(Math.cos(s) * l * .5, Math.sin(s) * l * .4, spread(4))), c = b.clone().add(V(Math.cos(s + spread(1.6)) * l * .6, Math.sin(s + spread(1.6)) * l * .45, spread(5))); twigs.push([a, b, c]); line.push(a, b, b, c); }
  scene.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(line), new THREE.LineBasicMaterial({ color: '#1e40af', transparent: true, opacity: .5 })));
  const ends = many(new THREE.OctahedronGeometry(.09), glow('#3b82f6'), twigs.length); twigs.forEach(([, , c], i) => { o.position.copy(c); o.scale.setScalar(.7 + rnd() * 1.4); o.updateMatrix(); ends.setMatrixAt(i, o.matrix); });
  const dust = many(new THREE.IcosahedronGeometry(.022, 0), glow('#64748b'), 700); for (let i = 0; i < 700; i++) { o.position.copy(route.getPoint(rnd())).add(V(spread(30), spread(18), spread(12))); o.scale.setScalar(.5 + rnd() * 1.5); o.updateMatrix(); dust.setMatrixAt(i, o.matrix); }
  const PULSES = 150, pulses = many(new THREE.SphereGeometry(.05, 8, 6), glow('#93c5fd'), PULSES), way = Array.from({ length: PULSES }, (_, i) => ({ twig: i % 3 ? twigs[i % twigs.length] : null, at: rnd(), v: i % 3 ? .12 + rnd() * .2 : .008 + rnd() * .012 }));
  const packet = new THREE.Group(), heart = new THREE.Mesh(new THREE.OctahedronGeometry(.17), glow('#dbeafe')), shell = new THREE.Mesh(new THREE.IcosahedronGeometry(.3, 0), glow('#3b82f6', { wireframe: true })); packet.add(heart, shell); scene.add(packet); const TAIL = 26, tail = many(new THREE.SphereGeometry(.07, 8, 6), glow('#3b82f6'), TAIL);
  const hops = [handshake(), tunnel(), rack(), device(), server()]; hops.forEach((h, i) => { h.g.position.copy(HOPS[i]); scene.add(h.g); });

  const composer = new EffectComposer(renderer), bloom = new UnrealBloomPass(new THREE.Vector2(2, 2), .55, .45, .34); composer.addPass(new RenderPass(scene, cam)); composer.addPass(bloom); composer.addPass(new OutputPass());
  let want = 0, now = 0, speed = 0, on = false, raf = 0, last = 0, time = 0, mx = 0, my = 0, px = 0, py = 0, full = Math.min(devicePixelRatio || 1, 1.5), ratio = full, level = 0, seen = 0, sum = 0, before = 0;
  const size = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setPixelRatio(ratio); renderer.setSize(w, h, false); composer.setPixelRatio(ratio); composer.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  // progress along the route, slower near each hop
  const ease = s => { const i = Math.min(LAST - 1, Math.floor(s)), f = s - i; return (i + f - Math.sin(f * tau) / tau * .72) / LAST; }, eye = V(0, 0, 0), look = V(0, 0, 0), at = V(0, 0, 0);
  const frame = ms => {
    raf = requestAnimationFrame(frame); const gap = (ms - last) / 1000, dt = Math.min(.05, gap || .016); last = ms; time += dt;
    // a slow computer gets fewer pixels first, then no glow. If fewer pixels change nothing, the browser itself is saving power, so the quality goes back up
    if (level < 2 && gap < .5 && ++seen > 20) { sum += gap; if (seen === 110) { const mean = sum / 90; seen = 0; sum = 0; if (level === 0) { if (mean > .026) { level = 1; before = mean; ratio = Math.min(1, full); size(); } } else if (level === 1) { if (mean > before * .88) { level = 2; ratio = full; size(); } else if (mean > .026) { level = 2; bloom.enabled = false; } else level = 2; } } }
    const was = now; now += (want - now) * (1 - Math.exp(-dt * 4.2)); if (Math.abs(want - now) < 1e-5) now = want; speed += (Math.abs(now - was) / dt - speed) * (1 - Math.exp(-dt * 6));
    const s = clamp(now, 0, 1) * LAST, t = ease(s), f = s - Math.floor(s); path.getPoint(t, eye); aim.getPoint(t, look); px += (mx - px) * dt * 3; py += (my - py) * dt * 3; cam.position.set(eye.x + px * .7, eye.y - py * .45, eye.z); cam.lookAt(look);
    const fov = 38 + 9 * Math.sin(f * Math.PI) ** 2 + Math.min(22, speed * 55); if (Math.abs(cam.fov - fov) > .01) { cam.fov = fov; cam.updateProjectionMatrix(); }
    hops.forEach((h, i) => { const n = clamp(1 - Math.abs(s - i) * 1.6, 0, 1), far = Math.abs(s - i) > 1.25; h.g.visible = !far; if (!far) h.tick(time, n * n * (3 - 2 * n), dt); });
    const lead = clamp(t + Math.sin(f * Math.PI) * .012, 0, 1); route.getPoint(lead, at); packet.position.copy(at); packet.rotation.set(time * .9, time * 1.3, 0); packet.scale.setScalar(1 + Math.sin(time * 4) * .08);
    for (let i = 0; i < TAIL; i++) { route.getPoint(Math.max(0, lead - (i + 1) * (.0006 + Math.min(.0022, speed * .012))), o.position); o.rotation.set(0, 0, 0); o.scale.setScalar((1 - i / TAIL) * 1.1); o.updateMatrix(); tail.setMatrixAt(i, o.matrix); } tail.instanceMatrix.needsUpdate = true;
    way.forEach((w, i) => { w.at = (w.at + w.v * dt) % 1; if (w.twig) { const k = w.at * 2; o.position.lerpVectors(w.twig[k < 1 ? 0 : 1], w.twig[k < 1 ? 1 : 2], k % 1); o.scale.setScalar(Math.sin(w.at * Math.PI) * .9); } else { route.getPoint(w.at, o.position); o.scale.setScalar(1.3); } o.updateMatrix(); pulses.setMatrixAt(i, o.matrix); }); pulses.instanceMatrix.needsUpdate = true;
    composer.render(dt);
  };
  const move = e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; }, lost = e => { e.preventDefault(); api.show(false); onLost(); }, ro = new ResizeObserver(size); ro.observe(host); addEventListener('pointermove', move, { passive: true }); cv.addEventListener('webglcontextlost', lost); size();
  const api = {
    go: (p, jump) => { want = clamp(p, 0, 1); if (jump) { now = want; speed = 0; } },
    unlock: v => hops[1].unlock(v),
    show: v => { if (v === on) return; on = v; cancelAnimationFrame(raf); if (on) { last = performance.now(); raf = requestAnimationFrame(frame); } },
    state: () => ({ now, on, fov: cam.fov, ratio, bloom: bloom.enabled, calls: renderer.info.render.calls }),
    // give the graphics memory back, so the demos on the page have it to themselves
    dispose: () => { api.show(false); ro.disconnect(); removeEventListener('pointermove', move); cv.removeEventListener('webglcontextlost', lost); scene.traverse(m => { m.geometry?.dispose(); [].concat(m.material || []).forEach(x => { x.map?.dispose(); x.dispose(); }); if (m.isInstancedMesh) m.dispose(); }); composer.passes.forEach(p => p.dispose?.()); composer.dispose(); renderer.dispose(); renderer.forceContextLoss(); cv.remove(); }
  };
  return api;
};
