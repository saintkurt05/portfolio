// The SaltTech robot: KurtSalt is the drivable demo. Built with three.js and bundled into lab3d.js.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { V, PW, PD, mat, box, robot } from './salt-robot.src.js';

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
