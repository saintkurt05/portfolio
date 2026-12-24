// The drivable SaltTech robot in Projects. Built with three.js and bundled into lab3d.js.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), PW = 7, PD = 4;     // the pan is 7 × 4, as in the trials
const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .5, metalness: .05, ...o });
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); return o; };
const box = (w, h, d, m, x, y, z, r = .02) => mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m, x, y, z);
const cylZ = (r, l, m, x, y, z, n = 28) => { const c = mesh(new THREE.CylinderGeometry(r, r, l, n), m, x, y, z); c.rotation.x = Math.PI / 2; return c; };
const wire = (pts, c) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V(...p))), 24, .012, 6), mat(c));

window.KurtSalt = function (cv, { still = false, onAnchors, onSalt }) {
  const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(34, 1, .1, 60);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .5; pm.dispose();
  const key = new THREE.DirectionalLight('#fff', 1.7); key.position.set(3, 6, 4); scene.add(key);

  // salt pan
  const rim = mat('#3a465c', { roughness: .7 }); scene.add(box(PW + .3, .08, PD + .3, mat('#12306e', { roughness: .35 }), 0, -.05, 0, .03));
  for (const s of [-1, 1]) scene.add(box(PW + .4, .26, .1, rim, 0, .06, s * (PD / 2 + .15)), box(.1, .26, PD + .4, rim, s * (PW / 2 + .15), .06, 0));

  // robot: +x is forward
  const bot = new THREE.Group(); scene.add(bot);
  const wood = mat('#c3ccda', { roughness: .65 }), carbon = mat('#1c232b', { roughness: .35, metalness: .4 }), steel = mat('#b9c9d6', { metalness: .7, roughness: .3 }), rubber = mat('#20262d', { roughness: .85 }), yellow = mat('#3b82f6', { roughness: .4 });
  bot.add(box(1.25, .07, .9, wood, -.2, .26, 0)); for (const s of [-1, 1]) bot.add(box(1.25, .16, .05, wood, -.2, .35, s * .43)); bot.add(box(.05, .16, .9, wood, -.8, .35, 0));
  const shape = new THREE.Shape(); shape.moveTo(0, -.45); shape.lineTo(.36, -.56); shape.lineTo(.36, .56); shape.lineTo(0, .45); shape.closePath();
  const ramp = mesh(new THREE.ExtrudeGeometry(shape, { depth: .035, bevelEnabled: false }), carbon, .42, .28, 0); ramp.rotation.set(-Math.PI / 2, .5, 0, 'YXZ'); ramp.rotation.set(-Math.PI / 2, 0, 0); const rampG = new THREE.Group(); rampG.position.set(.42, .28, 0); ramp.position.set(0, 0, 0); rampG.add(ramp); rampG.rotation.z = -.58; bot.add(rampG);
  // spiral brush
  const brush = new THREE.Group(); brush.position.set(.92, .17, 0); bot.add(brush); brush.add(cylZ(.06, 1.2, steel, 0, 0, 0));
  for (let k = 0; k < 2; k++) { const p = []; for (let i = 0; i <= 90; i++) { const a = i / 90 * Math.PI * 7 + k * Math.PI; p.push(V(Math.cos(a) * .125, Math.sin(a) * .125, -.56 + i / 90 * 1.12)); } brush.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 160, .032, 7), mat(k ? '#3b82f6' : '#eaf6ff', { roughness: .8 }))); }
  for (const s of [-1, 1]) bot.add(box(.56, .04, .03, steel, .67, .25, s * .6));
  // motors, wheels, front caster
  const wheels = []; for (const s of [-1, 1]) { bot.add(box(.36, .15, .13, yellow, -.45, .17, s * .38, .03), cylZ(.06, .1, steel, -.45, .17, s * .28)); const w = new THREE.Group(); w.position.set(-.45, .18, s * .53); w.add(cylZ(.18, .1, rubber, 0, 0, 0), cylZ(.1, .108, yellow, 0, 0, 0, 6)); bot.add(w); wheels.push(w); }
  bot.add(mesh(new THREE.SphereGeometry(.09, 18, 14), steel, .25, .1, 0));
  // boards
  bot.add(box(.46, .03, .34, mat('#1d4ed8'), -.42, .33, -.14, .01), box(.36, .03, .3, mat('#1f56b8'), -.4, .39, -.14, .01), box(.12, .07, .08, steel, -.62, .37, -.2, .01));
  for (const [x, z] of [[-.46, -.14], [-.33, -.14]]) bot.add(box(.08, .04, .16, rubber, x, .425, z, .008));
  bot.add(box(.24, .025, .11, mat('#60a5fa'), -.4, .32, .24, .008), box(.09, .03, .07, steel, -.36, .34, .24, .006));
  const led = mesh(new THREE.SphereGeometry(.018, 10, 8), new THREE.MeshBasicMaterial({ color: '#93c5fd' }), -.49, .345, .24); bot.add(led);
  bot.add(wire([[-.4, .34, .19], [-.34, .46, .1], [-.36, .42, 0]], '#bfdbfe'), wire([[-.52, .41, -.02], [-.6, .46, .15], [-.5, .24, .34]], '#64748b'), wire([[-.52, .41, -.27], [-.62, .44, -.34], [-.5, .24, -.36]], '#64748b'));
  const pile = mesh(new THREE.SphereGeometry(.3, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat('#ffffff', { roughness: .95 }), .16, .295, 0); pile.scale.setScalar(.001); bot.add(pile);
  const waves = [.1, .16, .22].map(r => { const w = mesh(new THREE.TorusGeometry(r, .009, 8, 24, Math.PI * .8), new THREE.MeshBasicMaterial({ color: '#93c5fd', transparent: true }), -.4, .4, .24); w.rotation.z = Math.PI * .1; bot.add(w); return w; });

  // cover over the electronics, hinged at the back
  const lid = new THREE.Group(), lidMat = mat('#2f3d57', { roughness: .45 }); lid.position.set(-.82, .3, 0); bot.add(lid);
  lid.add(box(.68, .03, .86, lidMat, .34, .3, 0, .012), box(.03, .3, .86, lidMat, .015, .15, 0, .012), box(.03, .3, .86, lidMat, .665, .15, 0, .012));
  for (const s of [-1, 1]) lid.add(box(.68, .3, .03, lidMat, .34, .15, s * .415, .012));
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
