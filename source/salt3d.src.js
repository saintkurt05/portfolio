// The SaltTech robot: KurtSalt is the drivable demo, KurtExplode takes the same model, or the SEATRACK chair, apart. Built with three.js and bundled into lab3d.js.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { chair } from './lab3d.src.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), PW = 7, PD = 4;     // the pan is 7 × 4, as in the trials
const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .5, metalness: .05, ...o });
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); return o; };
const box = (w, h, d, m, x, y, z, r = .02) => mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m, x, y, z);
const cylZ = (r, l, m, x, y, z, n = 28) => { const c = mesh(new THREE.CylinderGeometry(r, r, l, n), m, x, y, z); c.rotation.x = Math.PI / 2; return c; };
const wire = (pts, c) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V(...p))), 24, .012, 6), mat(c));

// The model, shared by both views: +x is forward. Each part is a group at the robot's own origin, so a part can move on its own
const robot = () => {
  const bot = new THREE.Group(), part = {}, add = (name, ...o) => { if (!part[name]) bot.add(part[name] = new THREE.Group()); part[name].add(...o); };
  const wood = mat('#c3ccda', { roughness: .65 }), carbon = mat('#1c232b', { roughness: .35, metalness: .4 }), steel = mat('#b9c9d6', { metalness: .7, roughness: .3 }), rubber = mat('#20262d', { roughness: .85 }), blue = mat('#3b82f6', { roughness: .4 });
  // wooden base with a ball caster under the front
  add('base', box(1.25, .07, .9, wood, -.2, .26, 0), box(.05, .16, .9, wood, -.8, .35, 0), mesh(new THREE.SphereGeometry(.09, 18, 14), steel, .25, .1, 0)); for (const s of [-1, 1]) add('base', box(1.25, .16, .05, wood, -.2, .35, s * .43));
  const shape = new THREE.Shape(); shape.moveTo(0, -.45); shape.lineTo(.36, -.56); shape.lineTo(.36, .56); shape.lineTo(0, .45); shape.closePath();
  const ramp = mesh(new THREE.ExtrudeGeometry(shape, { depth: .035, bevelEnabled: false }), carbon), rampG = new THREE.Group(); ramp.rotation.x = -Math.PI / 2; rampG.position.set(.42, .28, 0); rampG.rotation.z = -.58; rampG.add(ramp); add('wedge', rampG);
  // spiral brush and its two arms
  const brush = new THREE.Group(); brush.position.set(.92, .17, 0); add('brush', brush); brush.add(cylZ(.06, 1.2, steel, 0, 0, 0));
  for (let k = 0; k < 2; k++) { const p = []; for (let i = 0; i <= 90; i++) { const a = i / 90 * Math.PI * 7 + k * Math.PI; p.push(V(Math.cos(a) * .125, Math.sin(a) * .125, -.56 + i / 90 * 1.12)); } brush.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 160, .032, 7), mat(k ? '#3b82f6' : '#eaf6ff', { roughness: .8 }))); }
  for (const s of [-1, 1]) add('brush', box(.56, .04, .03, steel, .67, .25, s * .6));
  // motors and wheels, one pair on each side
  const wheels = [-1, 1].map((s, i) => { add('motor' + i, box(.36, .15, .13, blue, -.45, .17, s * .38, .03), cylZ(.06, .1, steel, -.45, .17, s * .28)); const w = new THREE.Group(); w.position.set(-.45, .18, s * .53); w.add(cylZ(.18, .1, rubber, 0, 0, 0), cylZ(.1, .108, blue, 0, 0, 0, 6)); add('wheel' + i, w); return w; });
  // boards
  add('uno', box(.46, .03, .34, mat('#1d4ed8'), -.42, .33, -.14, .01), box(.12, .07, .08, steel, -.62, .37, -.2, .01)); add('shield', box(.36, .03, .3, mat('#1f56b8'), -.4, .39, -.14, .01));
  for (const [x, z] of [[-.46, -.14], [-.33, -.14]]) add('shield', box(.08, .04, .16, rubber, x, .425, z, .008));
  add('bt', box(.24, .025, .11, mat('#60a5fa'), -.4, .32, .24, .008), box(.09, .03, .07, steel, -.36, .34, .24, .006), mesh(new THREE.SphereGeometry(.018, 10, 8), new THREE.MeshBasicMaterial({ color: '#93c5fd' }), -.49, .345, .24));
  add('wires', wire([[-.4, .34, .19], [-.34, .46, .1], [-.36, .42, 0]], '#bfdbfe'), wire([[-.52, .41, -.02], [-.6, .46, .15], [-.5, .24, .34]], '#64748b'), wire([[-.52, .41, -.27], [-.62, .44, -.34], [-.5, .24, -.36]], '#64748b'));
  // collected salt and the Bluetooth waves, used by the drivable robot only
  const pile = mesh(new THREE.SphereGeometry(.3, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat('#ffffff', { roughness: .95 }), .16, .295, 0); pile.scale.setScalar(.001); add('extra', pile);
  const waves = [.1, .16, .22].map(r => { const w = mesh(new THREE.TorusGeometry(r, .009, 8, 24, Math.PI * .8), new THREE.MeshBasicMaterial({ color: '#93c5fd', transparent: true }), -.4, .4, .24); w.rotation.z = Math.PI * .1; add('extra', w); return w; });
  // cover over the electronics, hinged at the back
  const lid = new THREE.Group(), lidMat = mat('#2f3d57', { roughness: .45 }); lid.position.set(-.82, .3, 0); add('cover', lid);
  lid.add(box(.68, .03, .86, lidMat, .34, .3, 0, .012), box(.03, .3, .86, lidMat, .015, .15, 0, .012), box(.03, .3, .86, lidMat, .665, .15, 0, .012));
  for (const s of [-1, 1]) lid.add(box(.68, .3, .03, lidMat, .34, .15, s * .415, .012));
  return { bot, part, brush, wheels, pile, waves, lid };
};

window.KurtSalt = function (cv, { still = false, onAnchors, onSalt }) {
  const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(34, 1, .1, 60);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .5; pm.dispose();
  const key = new THREE.DirectionalLight('#fff', 1.7); key.position.set(3, 6, 4); scene.add(key);

  // salt pan
  const rim = mat('#3a465c', { roughness: .7 }); scene.add(box(PW + .3, .08, PD + .3, mat('#12306e', { roughness: .35 }), 0, -.05, 0, .03));
  for (const s of [-1, 1]) scene.add(box(PW + .4, .26, .1, rim, 0, .06, s * (PD / 2 + .15)), box(.1, .26, PD + .4, rim, s * (PW / 2 + .15), .06, 0));

  const { bot, brush, wheels, pile, waves, lid } = robot(); scene.add(bot);
  let open = false, lift = 0;

  // salt
  const N = 460, salt = new THREE.InstancedMesh(new THREE.BoxGeometry(.075, .06, .075), mat('#ffffff', { roughness: .9 }), N), o3 = new THREE.Object3D(); salt.frustumCulled = false; scene.add(salt);
  let grains = [], got = 0, moving = 0;
  const put = (i, g) => { o3.position.set(g.x, g.y, g.z); o3.rotation.set(0, g.r, 0); o3.scale.setScalar(Math.max(.0001, g.s)); o3.updateMatrix(); salt.setMatrixAt(i, o3.matrix); };
  const refill = () => {
    let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647; grains = [];
    while (grains.length < N) { const x = (rnd() - .5) * (PW - .5), z = (rnd() - .5) * (PD - .5); if (Math.abs(x + 2.3) < 1.15 && Math.abs(z) < .8) continue; const s = .7 + rnd() * .8; grains.push({ x, z, y: .02, r: rnd() * 3, s, s0: s, t: 0 }); }
    grains.forEach((g, i) => put(i, g)); salt.instanceMatrix.needsUpdate = true; got = 0; moving = 0; pos.x = -2.3; pos.z = 0; head = 0; v = w = 0; onSalt(0);
  };
  const pos = { x: -2.3, z: 0 }; let head = 0, v = 0, w = 0, drive = false; const cmd = { f: 0, t: 0 };

  let W = 0, H = 0, raf = 0, last = 0, shown = false, yaw = .75, tYaw = .75, mix = 0, clock = 0, touched = false;
  const paint = () => {
    const e = mix * mix * (3 - 2 * mix), asp = W / H, fit = Math.max(1, 1.25 / asp);
    bot.position.set(pos.x, 0, pos.z); bot.rotation.y = head;
    // close-up of the robot, or the whole pan
    const c = bot.localToWorld(V(.08, .2, 0)), a = head + yaw, near = V(c.x + Math.sin(a) * 2.9 * fit, c.y + 2.35 * fit, c.z + Math.cos(a) * 2.9 * fit), wide = Math.max(1, 1.62 / asp), far = V(0, 7.3 * wide, 5.4 * wide);
    cam.position.lerpVectors(near, far, e); cam.lookAt(V(0, 0, 0).lerpVectors(c, V(0, 0, .15), e)); cam.updateMatrixWorld();
    waves.forEach((q, i) => { q.material.opacity = still ? .5 : .15 + .75 * Math.max(0, Math.sin(clock * 4 - i)); });
    pile.scale.setScalar(Math.max(.001, .25 + .75 * Math.cbrt(got / N)) * (got ? 1 : .001));
    lid.rotation.z = lift * 1.95; waves.forEach(q => { q.position.y = .62 - lift * .22; });
    renderer.render(scene, cam);
    if (mix < .02) onAnchors([[.92, .3, .45], [.58, .19, -.3], [-.4, .43, -.14], [-.4, .36, .24], [-.45, .25, .4], [-.4, .61, .1]].map(p => { const q = bot.localToWorld(V(...p)).project(cam); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * H]; }));
  };
  const sim = dt => {
    const k = 1 - Math.exp(-dt * 6); v += ((drive ? cmd.f : 0) * 1.55 - v) * k; w += ((drive ? cmd.t : 0) * 2.1 - w) * k;
    if (Math.abs(v) < .003 && !cmd.f) v = 0; if (Math.abs(w) < .003 && !cmd.t) w = 0;
    head += w * dt; pos.x += Math.cos(head) * v * dt; pos.z -= Math.sin(head) * v * dt;
    // stay inside the pan
    const ex = Math.abs(Math.cos(head)) * .95 + Math.abs(Math.sin(head)) * .55, ez = Math.abs(Math.sin(head)) * .95 + Math.abs(Math.cos(head)) * .55;
    pos.x = Math.max(-PW / 2 + ex, Math.min(PW / 2 - ex, pos.x)); pos.z = Math.max(-PD / 2 + ez, Math.min(PD / 2 - ez, pos.z));
    const spin = drive ? (v || w ? 9 : 0) : still ? 0 : 3; brush.rotation.z -= spin * dt; wheels.forEach((q, i) => { q.rotation.z -= (v + (i ? 1 : -1) * w * .53) / .18 * dt; });
    const co = Math.cos(head), si = Math.sin(head); let ch = false, was = got;
    grains.forEach((g, i) => {
      if (!g.t) { const dx = g.x - pos.x, dz = g.z - pos.z, fx = dx * co - dz * si, fz = dx * si + dz * co; if (drive && (v || w) && fx > .62 && fx < 1.1 && Math.abs(fz) < .62) { g.t = .001; g.fz = fz; got++; moving++; } }
      else if (g.t < 1) { g.t = Math.min(1, g.t + dt * 2.6); const f = .92 - g.t * .75, z = g.fz * (1 - g.t * .6); g.x = pos.x + f * co + z * si; g.z = pos.z - f * si + z * co; g.y = .05 + Math.sin(g.t * Math.PI) * .38 + g.t * .22; g.r += dt * 9; g.s = g.t === 1 ? 0 : g.s0; if (g.t === 1) moving--; put(i, g); ch = true; }
    });
    if (ch) salt.instanceMatrix.needsUpdate = true; if (got !== was) onSalt(got / N);
  };
  const busy = () => cmd.f || cmd.t || v || w || moving > 0;
  const frame = now => {
    raf = 0; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; clock += dt; sim(dt);
    if (!touched) tYaw = .75 + Math.sin(clock * .5) * .28; yaw += (tYaw - yaw) * (1 - Math.exp(-dt * 6)); lift += (+(open && !drive) - lift) * (still ? 1 : 1 - Math.exp(-dt * 7)); mix = still ? +drive : Math.max(0, Math.min(1, mix + (drive ? dt : -dt) * 1.5));
    paint(); if (shown && (!still || busy())) raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (!W) return; if (still && !busy()) { mix = +drive; lift = +(open && !drive); yaw = tYaw; paint(); } else if (shown && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  new ResizeObserver(() => { const a = cv.clientWidth, b = cv.clientHeight; if (!a || !b || (a === W && b === H)) return; W = a; H = b; renderer.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); paint(); kick(); }).observe(cv);
  let px = null; cv.addEventListener('pointerdown', e => { if (drive) return; px = e.clientX; touched = true; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
  cv.addEventListener('pointermove', e => { if (px === null) return; tYaw -= (e.clientX - px) * .01; px = e.clientX; kick(); });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { px = null; });
  refill();
  return {
    cover(o) { open = o; kick(); },
    mode(d) { drive = d; cmd.f = cmd.t = 0; if (!d) { touched = false; tYaw = .75; } kick(); }, go(f, t) { cmd.f = f; cmd.t = t; kick(); }, refill() { refill(); kick(); },
    still(s) { still = s; if (s) { cancelAnimationFrame(raf); raf = 0; } kick(); }, show(s) { shown = s; if (!s) { cancelAnimationFrame(raf); raf = 0; cmd.f = cmd.t = 0; } else kick(); }, info: () => ({ ...pos, head, got, N, mix })
  };
};

// The robot or the SEATRACK chair coming apart. set(t): 0 is assembled, 1 is fully apart. It draws only when something changes
// labels: where each named part's line ends. moves: when a part starts and stops, then how far it goes: up, along x, along z
const SETS = {
  salttech: {
    labels: { cover: [-.48, .615, .1], shield: [-.25, .405, -.14], uno: [-.24, .345, -.14], bt: [-.42, .335, .27], motor1: [-.45, .2, .44], base: [.1, .3, .1], wedge: [.56, .24, .1], brush: [.92, .29, .2] },
    moves: { cover: [0, .44, 1.2, 0, 0], shield: [.14, .56, .8, 0, 0], uno: [.24, .64, .42, 0, 0], bt: [.3, .7, .6, 0, 0], wheel0: [.34, .76, 0, 0, -.72], wheel1: [.34, .76, 0, 0, .72], motor0: [.42, .84, 0, 0, -.36], motor1: [.42, .84, 0, 0, .36], brush: [.44, .9, 0, .86, 0], wedge: [.54, 1, 0, .34, 0], base: [0, 1, 0, 0, 0] },
    yaw: .72, up: 1.9, out: .6,
    build() {
      const { bot, part } = robot();
      for (const [n, c] of [['wedge', '#3a4656'], ['wheel0', '#323b47'], ['wheel1', '#323b47'], ['uno', '#1748b4']]) part[n].traverse(o => { if (o.material && (n === 'uno' ? o.position.y < .34 : o.material.color.getHex() < 0x30303a)) o.material = mat(c, { roughness: .4, metalness: .25 }); });   // black parts need a lighter tone to show on a black page, and the board a deeper blue
      return { group: bot, part };
    }
  },
  // the frame, backrest and writing arm stay together as the chair. The electronics box moves but has no label: the model doesn't show what is in it
  seatrack: {
    labels: { card: [.92, 1.75, .3], reader: [.98, 1.712, .2], seat: [.35, 1.07, .3], fsr: [.05, 1.085, .02], chair: [-.3, 2.02, -.565] },
    moves: { card: [0, .42, .95, 0, 0], reader: [.12, .54, .45, 0, 0], seat: [.2, .66, 0, 0, 1.36], fsr: [.62, .92, .34, 0, 0], box: [.5, 1, 0, -1.3, 0], chair: [0, 1, 0, 0, 0] },
    yaw: -.52, up: 1.15, out: .85,
    build() {
      const c = chair(); c.pose(1, 0, null); c.group.position.set(0, 0, 0);
      c.part.fsr.children.forEach(o => { o.position.y -= .102; });   // the paper puts the sensor under the seat
      c.part.box.children[0].material = mat('#33435f', { roughness: .45 }); c.part.reader.children[0].material = mat('#33435f', { roughness: .4 });
      return c;
    }
  }
};
window.KurtExplode = function (cv, { model = 'salttech', still = false, onAnchors = () => {} } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, .1, 60);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .7; pm.dispose();
  const light = (c, i, x, y, z) => { const l = new THREE.DirectionalLight(c, i); l.position.set(x, y, z); cam.add(l, l.target); };   // the lights stay with the camera, like a studio around a turntable
  light('#ffffff', 1.8, 2, 5, 4); light('#8fb4ff', .7, -4, 1, 5); light('#3b82f6', 5, -6, 3, -5); light('#3b82f6', 3.5, 6, 1, -5); scene.add(cam);
  const clamp = v => Math.max(0, Math.min(1, v)), smooth = v => v * v * (3 - 2 * v), mean = a => a.reduce((s, v) => s + v, 0) / a.length, N = 40, made = {};
  // builds a model the first time it is asked for
  const get = name => made[name] ||= (() => {
    const { group, part } = SETS[name].build(); scene.add(group); group.updateMatrixWorld(true); part.extra.visible = false;
    const wires = part.wires.children.map(w => w.material); wires.forEach(m => { m.transparent = true; });
    return { ...SETS[name], group, part, wires, rest: Object.keys(SETS[name].moves).map(n => [n, new THREE.Box3().setFromObject(part[n])]) };
  })();
  let M = get(model), W = 0, H = 0, at = 0, spin = 0, shown = true, free = { l: 0, t: 0, r: 0, b: 0 }, tall = 1, long = 1, view = null, pr = 0;
  const done = (n, t) => smooth(clamp((t - M.moves[n][0]) / (M.moves[n][1] - M.moves[n][0])));
  const shift = (n, t) => { const [, , y, x, z] = M.moves[n], k = done(n, t), m = n.startsWith('motor') ? -.1 * smooth(clamp((t - .3) / .12)) : 0; return V(x * k * long, y * k * tall + m, z * k * long); };
  const turn = t => M.yaw - (1 - smooth(clamp(t / .94))) * Math.PI * 200 / 180;
  // camera axes for a moment in the move
  const axes = (t, more = spin) => { const a = turn(t) + more, p = .5 - .06 * t, d = V(Math.sin(a) * Math.cos(p), Math.sin(p), Math.cos(a) * Math.cos(p)), r = V(Math.cos(a), 0, -Math.sin(a)); return { d, r, u: d.clone().cross(r) }; };
  const corners = t => M.rest.flatMap(([n, b]) => { const s = shift(n, t); return [0, 1, 2, 3, 4, 5, 6, 7].map(i => V(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).add(s)); });
  // the shortest distance that keeps every part inside the free area
  const need = (all, { d, r, u }, c) => { const v = V(), h = Math.tan(cam.fov * Math.PI / 360), fw = h * (W - free.l - free.r) / H, fh = h * (H - free.t - free.b) / H; return Math.max(...all.map(p => { v.copy(p).sub(c); return v.dot(d) + Math.max(Math.abs(v.dot(r)) / fw, Math.abs(v.dot(u)) / fh); })); };
  const middle = (all, ax) => { const { d, r, u } = ax, c = V(0, .4, 0), v = V(); for (let i = 0; i < 6; i++) { const D = need(all, ax, c), e = [1e9, -1e9, 1e9, -1e9]; for (const p of all) { v.copy(p).sub(c); const z = D - v.dot(d), x = v.dot(r) / z, y = v.dot(u) / z; e[0] = Math.min(e[0], x); e[1] = Math.max(e[1], x); e[2] = Math.min(e[2], y); e[3] = Math.max(e[3], y); } c.addScaledVector(r, (e[0] + e[1]) / 2 * D).addScaledVector(u, (e[2] + e[3]) / 2 * D); } return c; };
  // sample the move, then smooth the camera path so it never cuts a part off and never jumps
  const near = (a, i, f) => f([-4, -3, -2, -1, 0, 1, 2, 3, 4].map(k => a[Math.max(0, Math.min(N, i + k))])), path = (mids, dist) => { const c = mids.map((_, i) => near(mids, i, a => a.reduce((s, v) => s.add(v), V()).divideScalar(a.length))), far = c.map((v, i) => dist(i, v) * (1.12 - .09 * smooth(i / N))), top = far.map((_, i) => near(far, i, a => Math.max(...a))); return { c, d: top.map((_, i) => near(top, i, mean)) }; };
  const plan = () => {
    const q = clamp(((W - free.l - free.r) / (H - free.t - free.b) - .5) / .6); tall = M.up + (1 - M.up) * q; long = M.out + (1 - M.out) * q;   // a tall screen stacks higher and spreads less
    const all = Array.from({ length: N + 1 }, (_, i) => corners(i / N));
    view = path(all.map((a, i) => middle(a, axes(i / N, 0))), (i, c) => need(all[i], axes(i / N, 0), c)); view.all = all;
    cam.aspect = W / H; cam.setViewOffset(W, H, (free.r - free.l) / 2, (free.b - free.t) / 2, W, H);
  };
  // a second path that fits the model from every side, for when the visitor turns it
  const round = () => view.round ||= path(view.all.map(a => new THREE.Box3().setFromPoints(a).getCenter(V())), (i, c) => Math.max(...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => need(view.all[i], axes(i / N, k * Math.PI / 5), c))));
  const on = (p, t) => { const i = Math.min(N - 1, Math.floor(t * N)), f = t * N - i; return { c: p.c[i].clone().lerp(p.c[i + 1], f), d: p.d[i] + (p.d[i + 1] - p.d[i]) * f }; };
  const aim = t => { const s = on(view, t), w = smooth(clamp(Math.abs(spin) / .8)); if (w) { const o = on(round(), t); s.c.lerp(o.c, w); s.d += (o.d - s.d) * w; } cam.position.copy(s.c).addScaledVector(axes(t).d, s.d); cam.lookAt(s.c); cam.updateMatrixWorld(); };
  const spots = t => { aim(t); return Object.fromEntries(Object.entries(M.labels).map(([n, p]) => { const q = V(...p).add(shift(n, t)); if (n === 'fsr') q.y -= .102; q.project(cam); return [n === 'motor1' ? 'motors' : n, { x: (q.x + 1) / 2 * W, y: (1 - q.y) / 2 * H, k: done(n, t) }]; })); };
  const paint = () => {
    if (!view || !shown) return;
    for (const n in made) made[n].group.visible = made[n] === M;
    for (const n in M.moves) M.part[n].position.copy(shift(n, at));
    const w = 1 - clamp(at / .12); M.part.wires.visible = w > 0; M.wires.forEach(m => { m.opacity = w; });   // drawings of parts leave the wiring out
    const s = spots(at); renderer.render(scene, cam); onAnchors(s);
  };
  const size = () => {
    const a = cv.clientWidth, b = cv.clientHeight, d = Math.min(devicePixelRatio || 1, 2); if (!a || !b || (a === W && b === H && d === pr)) return;
    W = a; H = b; if (d !== pr) renderer.setPixelRatio(pr = d); renderer.setSize(W, H, false); plan(); paint();
  };
  new ResizeObserver(size).observe(cv); size();
  const api = {
    get parts() { return Object.keys(M.labels).map(n => n === 'motor1' ? 'motors' : n); },
    model(name) { if (!SETS[name] || M === get(name)) return; M = get(name); if (W) { plan(); paint(); } },
    // t: how far apart. a: how far the visitor has turned it, in radians
    set(t, a = spin) { t = clamp(+t || 0); if (still) t = Math.round(t); if (t !== at || a !== spin) { at = t; spin = a; paint(); } },
    frame(f) { if (['l', 't', 'r', 'b'].every(k => f[k] === free[k])) return; free = { ...f }; if (W) { plan(); paint(); } },   // px on each side to keep clear of the model
    anchors: t => view ? spots(t) : null,
    show(s) { if (s !== shown) { shown = s; paint(); } }, still(s) { still = s; if (s) api.set(at); }
  };
  return api;
};
