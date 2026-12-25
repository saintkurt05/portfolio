// Draws img/albularyo.webp and img/phishing.webp, the 3D covers of the two security tools. Not part of lab3d.js: the site only loads the finished pictures.
// The words on the screen and the letter are real output from each tool: Albularyo on samples/demo.log, the checker on samples/01_gcash_verification.eml.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const W = 1280, H = 771, BLUE = '#3b82f6';
const mat = (color, roughness = .45, extra = {}) => new THREE.MeshStandardMaterial({color, roughness, ...extra}), glow = (c, extra = {}) => new THREE.MeshBasicMaterial({color:c, ...extra});
const add = (to, geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; to.add(o); return o; };
const paint = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t; };
const V = (...p) => new THREE.Vector3(...p), tube = (pts, r, n = 120) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V(...p))), n, r, 20);
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;

/* ---------- Albularyo: a Kapre behind a terminal ---------- */
const kapre = () => {
  const g = new THREE.Group(), fur = mat('#2b437c', .85), tuft = new THREE.ConeGeometry(.13, .46, 6);
  // a round body covered in tufts that point outward and down
  const furry = (x, y, z, r, n, sy = 1) => { const b = add(g, new THREE.SphereGeometry(r, 40, 28), fur, x, y, z); b.scale.y = sy; for (let i = 0; i < n; i++) { const a = Math.acos(1 - 2 * (i + .5) / n), t = i * 2.39996 + rnd() * .3, d = V(Math.sin(a) * Math.cos(t), Math.cos(a), Math.sin(a) * Math.sin(t)); if (sy > 1 && d.z > .5 && d.y < .52 && Math.abs(d.x) < .72) continue; const o = add(g, tuft, fur, x + d.x * r, y + d.y * r * sy, z + d.z * r); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().add(V(0, -.75, 0)).normalize()); o.scale.setScalar(.75 + rnd() * .5); } };
  furry(0, 1.35, 0, 1.2, 420, 1.05); furry(0, -1, -.35, 2.1, 520, .9);
  const face = add(g, new THREE.SphereGeometry(.86, 48, 32), mat('#4a68ad', .7), 0, 1.22, .56); face.scale.set(1, .82, .82);
  for (const s of [-1, 1]) { add(g, new THREE.SphereGeometry(.17, 32, 24), glow('#dbeafe'), s * .36, 1.42, 1.17).castShadow = false; add(g, new THREE.SphereGeometry(.075, 24, 16), glow('#04070f'), s * .34, 1.4, 1.32); const b = add(g, new RoundedBoxGeometry(.5, .13, .2, 4, .06), fur, s * .37, 1.66, 1.2); b.rotation.z = s * .28; }
  add(g, new THREE.SphereGeometry(.17, 32, 24), mat('#3d5a9c', .6), 0, 1.16, 1.3).scale.set(1.25, .8, .8);
  add(g, tube([[-.32, .86, 1.19], [0, .8, 1.27], [.34, .9, 1.18]], .035), mat('#060b18', .8));
  // cigar, its lit end and the smoke
  const cigar = add(g, new THREE.CylinderGeometry(.1, .085, .95, 32), mat('#93a9d6', .6), .62, .82, 1.5); cigar.rotation.set(.9, 0, -.95);
  const d = V(0, 1, 0).applyEuler(cigar.rotation), tip = cigar.position.clone().addScaledVector(d, .5), lit = add(g, new THREE.SphereGeometry(.115, 24, 18), glow('#eaf3ff'), tip.x, tip.y, tip.z); lit.castShadow = false;
  const l = new THREE.PointLight('#60a5fa', 9, 5); l.position.copy(tip).add(V(.1, .15, .35)); g.add(l);
  for (let i = 0; i < 15; i++) { const k = i / 14, o = add(g, new THREE.SphereGeometry(.07 + k * .24, 24, 18), glow('#93c5fd', {transparent:true, opacity:.3 * (1 - k * .8), depthWrite:false}), tip.x + .12 + Math.sin(k * 6) * .2 + k * .35, tip.y + .14 + k * 1.9, tip.z - k * .5); o.castShadow = o.receiveShadow = false; }
  return g;
};
const hand = (to, x, y, z) => { const m = mat('#3a5596', .8); for (let i = 0; i < 4; i++) { const f = add(to, new THREE.CapsuleGeometry(.13, .42, 8, 20), m, x + (i - 1.5) * .27, y - (i === 0 || i === 3 ? .05 : 0), z); f.rotation.x = .12; } };
const LINES = [['$ ./albularyo --year 2026 samples/demo.log', '#93c5fd'], ['Scanned  834 lines, 18 unique IPs', '#cbd5e1'], ['Logins   193 failed, 16 accepted', '#cbd5e1'], ['', ''], ['[2/6] CRITICAL  Kapre from 198.51.100.23', '#ffffff', 1], ['SSH brute-force login (MITRE ATT&CK T1110)', '#93c5fd'], ['Failures    24', '#cbd5e1'], ['Usernames   backup, root, admin', '#cbd5e1']];
const screen = () => paint(1920, 1000, g => {
  g.fillStyle = '#060b18'; g.fillRect(0, 0, 1920, 1000); g.fillStyle = '#10214a'; g.fillRect(0, 0, 1920, 92); ['#60a5fa', '#3b82f6', '#1d4ed8'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(62 + i * 54, 46, 16, 0, 7); g.fill(); });
  g.font = '40px Mono'; g.fillStyle = '#93c5fd'; g.textAlign = 'center'; g.fillText('albularyo', 960, 60); g.textAlign = 'left'; g.font = '64px Mono';
  LINES.forEach(([t, c, hot], i) => { const y = 200 + i * 98; if (hot) { g.fillStyle = '#1d4ed8'; g.fillRect(40, y - 68, 1840, 94); } g.fillStyle = c; g.fillText(t, 66, y); });
});
const albularyo = () => {
  const g = new THREE.Group(), k = kapre(); k.position.set(.1, .82, -1.2); k.scale.setScalar(1.05); g.add(k);
  const t = new THREE.Group(); add(t, new RoundedBoxGeometry(5.7, 3.08, .24, 6, .1), mat('#1a2338', .35, {metalness:.3})); const s = add(t, new THREE.PlaneGeometry(5.46, 2.844), glow('#ffffff', {map:screen()}), 0, 0, .125); s.castShadow = false;
  hand(t, -2.05, 1.5, .12); hand(t, 2.05, 1.5, .12); t.position.set(0, -1.05, 1); t.rotation.x = -.1; g.add(t); return g;
};

/* ---------- Phishing Email Checker: a letter on a hook ---------- */
const letter = () => paint(1100, 1100, g => {
  g.fillStyle = '#f4f7ff'; g.fillRect(0, 0, 1100, 1100); g.fillStyle = '#1d4ed8'; g.fillRect(0, 0, 1100, 250); g.fillStyle = '#fff'; g.font = '172px Anton'; g.fillText('HIGH RISK', 64, 196); g.textAlign = 'right'; g.font = '88px Anton'; g.fillText('100/100', 1040, 164); g.textAlign = 'left';
  [['Name says GCash,', 'address does not'], ['Replies go to a', 'different address'], ['SPF fail, DMARC fail']].reduce((y, ls) => { g.fillStyle = '#2563eb'; g.beginPath(); g.moveTo(108, y - 56); g.lineTo(152, y + 20); g.lineTo(64, y + 20); g.fill(); g.fillStyle = '#fff'; g.fillRect(103, y - 28, 10, 26); g.fillRect(103, y + 3, 10, 10); g.fillStyle = '#0b1f4d'; g.font = '66px Mono'; ls.forEach((l, i) => g.fillText(l, 196, y + 14 + i * 78)); return y + ls.length * 78 + 44; }, 356);
});
const flat = (pts, d) => { const s = new THREE.Shape(); pts.forEach((p, i) => i ? s.lineTo(...p) : s.moveTo(...p)); s.closePath(); return new THREE.ExtrudeGeometry(s, {depth:d, bevelEnabled:true, bevelSize:.02, bevelThickness:.02, bevelSegments:3}); };
const phishing = () => {
  const g = new THREE.Group(), w = 2.15, h = 1.3, e = new THREE.Group(), body = mat('#dbe7ff', .5), side = mat('#b9cffb', .5), fold = mat('#eef4ff', .5);
  add(e, flat([[-w, -h], [w, -h], [w, h], [-w, h]], .04), mat('#7ea3ee', .6), 0, 0, -.2);
  add(e, flat([[-w, h], [w, h], [.16, h + 1.42], [-.16, h + 1.42]], .03), mat('#5c86e0', .6), 0, 0, -.2);          // open flap
  const p = add(e, new RoundedBoxGeometry(3.7, 3.7, .04, 3, .015), mat('#f4f7ff', .5), 0, .92, -.04); add(p, new THREE.PlaneGeometry(3.66, 3.66), mat('#fff', .5, {map:letter()}), 0, 0, .024);
  add(e, flat([[-w, -h], [-w, h], [.1, -.12]], .04), side, 0, 0, .08); add(e, flat([[w, -h], [w, h], [-.1, -.12]], .04), side, 0, 0, .08); add(e, flat([[-w, -h], [w, -h], [.14, .12], [-.14, .12]], .05), fold, 0, 0, .13); e.rotation.z = -.07; g.add(e);
  // the hook: line, eye, shank, bend and barb. It goes through the envelope's lower right corner
  const steel = mat('#9db7ee', .18, {metalness:.85}), k = new THREE.Group(); add(k, tube([[0, 5, 0], [0, 7, 0]], .022, 4), glow('#93c5fd')); add(k, new THREE.TorusGeometry(.17, .05, 16, 48), steel, 0, 4.85, 0);
  add(k, tube([[0, 4.7, 0], [0, 3, 0], [0, 1.2, 0], [0, .3, 0], [-.22, -.42, 0], [-.85, -.75, 0], [-1.48, -.42, 0], [-1.66, .25, 0], [-1.66, .75, 0]], .085, 240), steel); const tip = add(k, new THREE.ConeGeometry(.1, .5, 24), steel, -1.66, .98, 0); tip.rotation.z = 0; const barb = add(k, new THREE.ConeGeometry(.075, .5, 20), steel, -1.5, .66, 0); barb.rotation.z = Math.PI * .84;
  k.position.set(2.42, -1.2, .42); k.rotation.y = .5; g.add(k); return g;
};

const VIEW = {
  albularyo:{make:albularyo, cam:[1.5, .9, 14.6], at:[.1, .1, 0], pos:[.1, -.12, 0], rot:[0, -.16, 0]},
  phishing:{make:phishing, cam:[1.2, 1, 13.4], at:[.2, .4, 0], pos:[-.35, -.55, 0], rot:[-.04, -.3, .02]}
};
window.render = async (name, o = {}) => {
  await Promise.all(['40px Anton', '40px Mono'].map(f => document.fonts.load(f))); const v = {...VIEW[name], ...o};
  const r = new THREE.WebGLRenderer({antialias:true, alpha:true, preserveDrawingBuffer:true}); r.setPixelRatio(2); r.setSize(W, H); r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = .95; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, W / H, .1, 60); cam.position.set(...v.cam); cam.lookAt(...v.at);
  const key = new THREE.DirectionalLight('#ffffff', 2.6); key.position.set(3, 6, 8); key.castShadow = true; key.shadow.mapSize.set(4096, 4096); Object.assign(key.shadow.camera, {left:-6, right:6, top:6, bottom:-6}); key.shadow.radius = 5; key.shadow.bias = -.001; key.shadow.normalBias = .03;
  const rim = new THREE.DirectionalLight(BLUE, 7), rim2 = new THREE.DirectionalLight(BLUE, 5); rim.position.set(-6, 3, -4); rim2.position.set(6, 1, -3); scene.add(new THREE.HemisphereLight('#c7dbff', '#0b1f4d', .95), key, rim, rim2);
  const all = v.make(); all.position.set(...v.pos); all.rotation.set(...v.rot); scene.add(all); r.render(scene, cam);
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.fillStyle = '#060607'; g.fillRect(0, 0, W, H); g.save(); g.translate(W / 2, H * .47); g.scale(1, .62); const b = g.createRadialGradient(0, 0, 0, 0, 0, 660); [[0, '#0f2660'], [.35, '#0b1a42'], [.7, '#070d1e'], [1, '#060607']].forEach(s => b.addColorStop(...s)); g.fillStyle = b; g.fillRect(-W, -H, 2 * W, 2 * H); g.restore();
  g.imageSmoothingQuality = 'high'; g.drawImage(r.domElement, 0, 0, W, H); r.dispose(); document.body.replaceChildren(c); return c.toDataURL('image/webp', .9);
};
