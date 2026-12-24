// 3D models for the portfolio's Research section (SEATRACK chair, quercetin molecule, shallot, QuakEscape floor).
// Built with three.js. Bundled into lab3d.js, which index.html loads on demand.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .55, metalness: .05, ...o });
const box = (w, h, d, m, x, y, z, r = .03) => {
  const b = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m);
  b.position.set(x, y, z); return b;
};
const rod = (a, b, r, m) => {
  const d = b.clone().sub(a), c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 18), m);
  c.position.copy(a).addScaledVector(d, .5); c.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return c;
};
const label = (text, w, h, { bg = '#0a0a0a', fg = '#ffffff', size = 60 } = {}) => {
  const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w);
  const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height);
  x.fillStyle = fg; x.font = `800 ${size}px system-ui, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(text, c.width / 2, c.height / 2);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t }));
};
const shadow = size => {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; return m;
};

// each part is a group at the chair's own origin, so KurtExplode (salt3d.src.js) can move parts apart
export function chair() {
  const g = new THREE.Group(), part = {}, add = (name, ...o) => { if (!part[name]) g.add(part[name] = new THREE.Group()); part[name].add(...o); };
  const frame = mat('#5d6b82', { metalness: .55, roughness: .35 }), wood = mat('#ccd4e1', { roughness: .6 }), dark = mat('#141c2b', { roughness: .4 });
  // frame
  for (const x of [-.52, .52]) {
    add('chair', rod(V(x, 0, .5), V(x, 1, .44), .04, frame), rod(V(x, 0, -.56), V(x, 1, -.46), .04, frame), rod(V(x, 1, -.46), V(x, 2.25, -.66), .04, frame));
    add('chair', rod(V(x, .3, .48), V(x, .3, -.53), .028, frame));
  }
  add('chair', rod(V(-.52, .3, -.53), V(.52, .3, -.53), .028, frame), rod(V(-.52, .94, .44), V(.52, .94, .44), .03, frame));
  // seat and backrest
  add('seat', box(1.16, .08, 1.06, wood, 0, 1.03, -.02, .04));
  for (const [y, z] of [[1.62, -.53], [2.02, -.595]]) { const s = box(1.12, .27, .06, wood, 0, y, z, .03); s.rotation.x = -.16; add('chair', s); }
  // writing arm
  add('chair', rod(V(.6, .98, .3), V(.76, 1.58, .3), .032, frame), rod(V(.54, 1.45, -.53), V(.72, 1.58, -.3), .032, frame));
  add('chair', box(.56, .06, 1.06, wood, .84, 1.61, .1, .03));
  // RFID reader
  add('reader', box(.34, .07, .44, dark, .84, 1.675, .28, .03));
  const led = new THREE.Mesh(new THREE.SphereGeometry(.028, 16, 12), new THREE.MeshStandardMaterial({ color: '#6b7280', emissive: '#4b5563', emissiveIntensity: 1.6 }));
  led.position.set(.84, 1.715, .43); add('reader', led);
  const waves = [.07, .11, .15].map(r => {
    const w = new THREE.Mesh(new THREE.TorusGeometry(r, .008, 8, 32), new THREE.MeshBasicMaterial({ color: '#93c5fd', transparent: true, opacity: .5 }));
    w.rotation.x = Math.PI / 2; w.position.set(.84, 1.715, .24); add('extra', w); return w;
  });
  // ID card
  const card = new THREE.Group();
  card.add(box(.3, .012, .42, mat('#f8fbff'), 0, 0, 0, .006), box(.3, .014, .1, mat('#3b82f6'), 0, .001, -.15, .006), box(.1, .015, .12, mat('#9fb6cb'), -.07, .001, .02, .006));
  add('card', card);
  // force-sensitive resistor: a disc on the seat, with its tail
  const fsrMat = new THREE.MeshStandardMaterial({ color: '#1e293b', emissive: '#3b82f6', emissiveIntensity: 0, roughness: .4 });
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .014, 40), fsrMat); disc.position.set(0, 1.078, .02);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.2, .014, 10, 48), mat('#60a5fa', { metalness: .4 })); ring.rotation.x = Math.PI / 2; ring.position.set(0, 1.084, .02);
  add('fsr', disc, ring, box(.08, .01, .32, mat('#c9d8e6'), 0, 1.075, .36, .004));
  // controller box under the seat
  add('box', box(.72, .3, .5, dark, 0, .72, .05, .04));
  const tag = label('SEATRACK', .5, .12, { bg: '#141c2b', fg: '#93c5fd', size: 78 }); tag.position.set(0, .74, .302); add('box', tag);
  const power = new THREE.Mesh(new THREE.SphereGeometry(.018, 12, 10), new THREE.MeshBasicMaterial({ color: '#3b82f6' })); power.position.set(.29, .64, .3); add('box', power);
  const wire = (pts, c) => add('wires', new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .013, 8), mat(c)));
  wire([V(.03, 1.07, .5), V(.03, 1.0, .56), V(.06, .9, .4), V(.06, .85, .2)], '#60a5fa');
  wire([V(.84, 1.64, .1), V(.86, 1.5, .1), V(.66, 1.1, .2), V(.45, .86, .1), V(.34, .76, .05)], '#93c5fd');
  // seated student: a plain translucent figure
  const ghostMat = new THREE.MeshStandardMaterial({ color: '#3b82f6', transparent: true, opacity: 0, roughness: .5, depthWrite: false });
  const ghost = new THREE.Group();
  const cap = (a, b, r) => { const d = b.clone().sub(a), m = new THREE.Mesh(new THREE.CapsuleGeometry(r, d.length(), 8, 20), ghostMat); m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); ghost.add(m); };
  cap(V(0, 1.38, -.18), V(0, 1.98, -.24), .25);
  for (const x of [-.17, .17]) { cap(V(x, 1.22, -.05), V(x, 1.22, .58), .115); cap(V(x, 1.08, .66), V(x, .2, .7), .085); }
  cap(V(-.32, 2.02, -.2), V(-.3, 1.52, .16), .07); cap(V(.32, 2.02, -.2), V(.6, 1.76, .2), .07);
  const head = new THREE.Mesh(new THREE.SphereGeometry(.21, 28, 20), ghostMat); head.position.set(0, 2.56, -.2); ghost.add(head); add('extra', ghost);
  const s = shadow(3.4); s.position.y = .005; add('extra', s);
  g.position.set(-.16, -1.32, 0);
  const red = new THREE.Color('#4b5563'), green = new THREE.Color('#3b82f6'), a = V(1.0, 2.25, .75), b = V(.84, 1.74, .26);
  return { group: g, part, view: { yaw: -.5, pitch: .24, dist: 6 }, pose(card01, sit01, t) {
    card.position.lerpVectors(a, b, card01); card.rotation.set(.5 * (1 - card01), -.35 * (1 - card01), -.25 * (1 - card01));
    led.material.emissive.lerpColors(red, green, card01); led.material.color.copy(led.material.emissive);
    waves.forEach((w, i) => { w.material.opacity = t === null ? .45 : .2 + .5 * Math.max(0, Math.sin(t * 3 - i * .9)); });
    ghost.position.y = (1 - sit01) * .7; ghostMat.opacity = sit01 * .42; ghost.visible = sit01 > .01;
    fsrMat.emissiveIntensity = sit01 * 1.8;
  } };
}

function molecule() {
  const g = new THREE.Group(), inner = new THREE.Group(); g.add(inner);
  const L = 1.4, D = Math.PI / 180, at = (c, deg, r) => V(c.x + Math.cos(deg * D) * r, c.y + Math.sin(deg * D) * r, 0);
  const atoms = {}, bonds = []; const add = (n, el, p) => { atoms[n] = { el, p }; };
  const A = V(0, 0, 0), C = V(Math.sqrt(3) * L, 0, 0);
  add('C8a', 'C', at(A, 30, L)); add('C4a', 'C', at(A, -30, L)); add('C5', 'C', at(A, -90, L)); add('C6', 'C', at(A, -150, L)); add('C7', 'C', at(A, 150, L)); add('C8', 'C', at(A, 90, L));
  add('O1', 'O', at(C, 90, L)); add('C2', 'C', at(C, 30, L)); add('C3', 'C', at(C, -30, L)); add('C4', 'C', at(C, -90, L));
  const B = at(atoms.C2.p, 30, 1.46 + L);
  [["C1'", 210], ["C2'", 270], ["C3'", 330], ["C4'", 30], ["C5'", 90], ["C6'", 150]].forEach(([n, d]) => add(n, 'C', at(B, d, L)));
  const b2 = (x, y, o = 1) => bonds.push([x, y, o]);
  // Kekulé form
  b2('C8a', 'C4a', 2); b2('C4a', 'C5'); b2('C5', 'C6', 2); b2('C6', 'C7'); b2('C7', 'C8', 2); b2('C8', 'C8a');
  b2('C8a', 'O1'); b2('O1', 'C2'); b2('C2', 'C3', 2); b2('C3', 'C4'); b2('C4', 'C4a'); b2('C2', "C1'");
  b2("C1'", "C2'", 2); b2("C2'", "C3'"); b2("C3'", "C4'", 2); b2("C4'", "C5'"); b2("C5'", "C6'", 2); b2("C6'", "C1'");
  add('O4', 'O', at(atoms.C4.p, -90, 1.24)); b2('C4', 'O4', 2);
  const oh = (c, deg, hdeg) => { const o = 'O' + c, h = 'H' + o; add(o, 'O', at(atoms[c].p, deg, 1.36)); add(h, 'H', at(atoms[o].p, hdeg, .97)); atoms[o].oh = atoms[h].oh = true; b2(c, o); b2(o, h); };
  oh('C3', -30, -90); oh('C5', -90, -30); oh('C7', 150, 90); oh("C3'", 330, 30); oh("C4'", 30, 90);
  [['C6', -150], ['C8', 90], ["C2'", 270], ["C5'", 90], ["C6'", 150]].forEach(([c, d]) => { add('H' + c, 'H', at(atoms[c].p, d, 1.08)); b2(c, 'H' + c); });
  // small twist of the outer ring about the bond that joins it
  const axis = V(Math.cos(30 * D), Math.sin(30 * D), 0), o = atoms.C2.p.clone();
  for (const n in atoms) if (n.includes("'")) atoms[n].p.sub(o).applyAxisAngle(axis, .14).add(o);
  const mid = new THREE.Box3().setFromPoints(Object.values(atoms).map(a => a.p)).getCenter(V(0, 0, 0));
  const mats = { C: mat('#56647c', { roughness: .3 }), O: mat('#3b82f6', { roughness: .3 }), H: mat('#eef5fb', { roughness: .3 }) };
  const ohMats = { O: mats.O.clone(), H: mats.H.clone() }; const gold = new THREE.Color('#7dd3fc');
  const bondMat = mat('#94a3b8', { roughness: .4 }), R = { C: .36, O: .37, H: .23 }, hyd = [], glow = [];
  for (const n in atoms) { const a = atoms[n]; a.p.sub(mid);
    const m = new THREE.Mesh(new THREE.SphereGeometry(R[a.el], 32, 24), (a.oh ? ohMats : mats)[a.el]); m.position.copy(a.p); inner.add(m);
    if (a.el === 'H') hyd.push(m); if (a.oh) glow.push(m); }
  for (const [x, y, k] of bonds) { const p = atoms[x].p, q = atoms[y].p, side = q.clone().sub(p).normalize().cross(V(0, 0, 1)).multiplyScalar(.12);
    (k === 2 ? [1, -1] : [0]).forEach(s => { const r = rod(p.clone().addScaledVector(side, s), q.clone().addScaledVector(side, s), k === 2 ? .065 : .09, bondMat); inner.add(r); if (atoms[y].el === 'H') hyd.push(r); }); }
  inner.scale.setScalar(.42); inner.rotation.z = -.3;
  return { group: g, view: { yaw: .5, pitch: .25, dist: 9.4 }, pose(h, hide) {
    for (const e in ohMats) { ohMats[e].color.copy(mats[e].color).lerp(gold, h); ohMats[e].emissive.copy(gold).multiplyScalar(h * .45); } glow.forEach(m => m.scale.setScalar(1 + h * .22)); hyd.forEach(m => { m.visible = !hide; });
  } };
}

// a shallot cut open: papery skin, layered flesh, roots and shoots. Each part can be picked.
function shallot() {
  const g = new THREE.Group(), parts = {}, mats = {}; for (const k of ['skin', 'flesh', 'roots', 'shoots']) { parts[k] = new THREE.Group(); parts[k].userData.part = k; mats[k] = []; g.add(parts[k]); }
  const own = (k, color, o) => { const m = mat(color, { transparent: true, side: THREE.DoubleSide, ...o }); m.userData.base = m.color.clone(); mats[k].push(m); return m; };
  const profile = (r, y0 = -1.18, y1 = 1.22) => new THREE.SplineCurve([[.05, 0], [.42, .035], [.84, .17], [1, .36], [.9, .55], [.56, .74], [.25, .89], [.13, 1]].map(([x, t]) => new THREE.Vector2(x * r, y0 + (y1 - y0) * t))).getPoints(48);
  // streaks that run up the skin
  const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#2f55b8'; x.fillRect(0, 0, 1024, 256);
  for (let i = 0; i < 150; i++) { const u = i * 397 % 1024, w = 1 + i * 7 % 5; x.fillStyle = ['rgba(12,30,86,.4)', 'rgba(147,197,253,.3)', 'rgba(96,140,230,.3)'][i % 3]; x.beginPath(); x.moveTo(u, 0); x.quadraticCurveTo(u + (i % 9 - 4) * 3, 128, u + (i % 5 - 2) * 3, 256); x.lineTo(u + w, 256); x.quadraticCurveTo(u + w + (i % 9 - 4) * 3, 128, u + w, 0); x.fill(); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const open = 1.6, cut = 1.2;
  parts.skin.add(new THREE.Mesh(new THREE.LatheGeometry(profile(1.06, -1.22, 1.3), 96, open / 2, Math.PI * 2 - open), own('skin', '#ffffff', { map: tex, roughness: .42 })));
  const pale = own('flesh', '#eaf1fd', { roughness: .38 }), line = own('flesh', '#3b6fd6', { roughness: .5 });
  parts.flesh.add(new THREE.Mesh(new THREE.LatheGeometry(profile(1), 80, cut / 2, Math.PI * 2 - cut), own('flesh', '#c3d5f7', { roughness: .34 })));
  // the two cut faces, with the layers drawn as nested outlines
  for (const s of [-1, 1]) { const face = new THREE.Group(); face.rotation.y = s * cut / 2 - Math.PI / 2;
    [1, .78, .57, .37, .19].forEach((k, i) => [line, pale].forEach((m, j) => { const f = k - j * .035, pts = profile(f, -.12 - 1.06 * f, -.12 + 1.34 * f), sh = new THREE.Shape(); sh.moveTo(0, pts[0].y); pts.forEach(p => sh.lineTo(p.x, p.y)); sh.lineTo(0, pts[pts.length - 1].y); const q = new THREE.Mesh(new THREE.ShapeGeometry(sh), m); q.position.z = s * (i * 2 + j) * .004; face.add(q); }));
    parts.flesh.add(face); }
  // a tube that gets thinner towards its end
  const taper = (pts, r0, r1, m, flat = 1) => { const n = 28, rs = 10, cv = new THREE.CatmullRomCurve3(pts), geo = new THREE.TubeGeometry(cv, n, 1, rs), a = geo.attributes.position, v = V(0, 0, 0); for (let i = 0; i <= n; i++) { const p = cv.getPointAt(i / n), r = (r0 + (r1 - r0) * Math.pow(i / n, 1.6)) * Math.min(1, .45 + i * .2); for (let j = 0; j <= rs; j++) { const id = i * (rs + 1) + j; v.fromBufferAttribute(a, id).sub(p).multiplyScalar(r); v.z *= flat; v.add(p); a.setXYZ(id, v.x, v.y, v.z); } } geo.computeVertexNormals(); return new THREE.Mesh(geo, m); };
  const greens = ['#5b84c9', '#7ba2e0', '#4a70b5'].map(k => own('shoots', k, { roughness: .45 }));
  [[-.75, 1.5, .1], [.62, 1.75, -.1], [-.22, 1.95, -.3], [.3, 1.35, .35], [-.42, 1.2, -.25]].forEach(([dx, h, dz], i) => parts.shoots.add(taper([V(dx * .06, 1.0, dz * .1), V(dx * .16, 1.0 + h * .35, dz * .2), V(dx * .5, 1.0 + h * .75, dz * .6), V(dx, 1.0 + h, dz)], .105, .012, greens[i % 3], .75)));
  const tan = own('roots', '#a9b4c6', { roughness: .7 });
  for (let i = 0; i < 16; i++) { const a = i * 2.4, r = .08 + i % 4 * .05, l = .55 + i * 5 % 7 * .07, sp = .28 + i * 3 % 5 * .1, X = Math.cos(a), Z = Math.sin(a); parts.roots.add(taper([V(X * r, -1.12, Z * r), V(X * (r + sp * .35), -1.12 - l * .4, Z * (r + sp * .35)), V(X * (r + sp * .55), -1.12 - l * .75, Z * (r + sp * .5)), V(X * (r + sp), -1.12 - l, Z * (r + sp * .8))], .036, .012, tan)); }
  // unseen, roomier targets so the thin parts are easy to tap
  const unseen = new THREE.MeshBasicMaterial({ visible: false }); [['roots', .7, .95, -1.68], ['shoots', .6, 1.7, 2.15]].forEach(([k, r, h, y]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 16), unseen); m.position.y = y; parts[k].add(m); });
  const s = shadow(2.3); s.position.y = -2.05; g.add(s); const top = new THREE.Group(); top.add(g); g.position.y = -.34;
  const gold = new THREE.Color('#60a5fa'), black = new THREE.Color(0);
  return { group: top, parts, view: { yaw: -.6, pitch: .16, dist: 10.3 }, pose(S) {
    const any = Math.max(S.skin, S.flesh, S.roots, S.shoots);
    for (const k in parts) { const on = S[k], fade = 1 - (any - on) * (k === 'skin' && S.flesh > .01 ? .8 : .45); mats[k].forEach(m => { m.opacity = fade; m.depthWrite = fade > .5; m.emissive.copy(black).lerp(gold, on * .13); }); }
    parts.shoots.position.y = S.shoots * .22; parts.roots.position.y = -S.roots * .2; parts.skin.scale.setScalar(1 + S.skin * .06); parts.flesh.scale.setScalar(1 + S.flesh * .04);
  } };
}

// QuakEscape: a sample school floor. index.html works out the route and passes it in; this draws it.
function floor() {
  const g = new THREE.Group(), top = new THREE.Group(); top.add(g); g.position.y = -.2;
  const wall = mat('#d3dceb', { roughness: .7 }), slab = mat('#151d2e', { roughness: .8 }), hall = mat('#2b3a55', { roughness: .85 }), wood = mat('#8fa0ba', { roughness: .7 }), leaf = mat('#1e3a8a', { roughness: .8 });
  const put = (w, h, d, m, x, z, y = h / 2) => { const b = box(w, h, d, m, x, y, z, .03); g.add(b); return b; };
  put(10.3, .2, 6.5, slab, 0, 0, -.12); put(9.9, .02, 3.1, hall, 0, 0, -.005);
  const H = .62, t = .1, spin = new THREE.Object3D();
  for (const s of [-1, 1]) {
    put(10.1, H, t, wall, 0, s * 3.1);
    // side walls, with a gap for the exit
    put(t, H, 1.4, wall, s * 5, s * -2.4 + 0); put(t, H, 1.4, wall, s * 5, s * 2.4); put(t, H, 1.1, wall, s * 5, s * -1.1);
    for (const x of [-3, -1, 1, 3]) put(t, H, 1.5, wall, x, s * 2.35);
    for (const x of [-4, -2, 0, 2, 4]) for (const k of [-1, 1]) put(.66, H, t, wall, x + k * .67, s * 1.65);
    // planted court in the middle
    put(3, .16, 1.24, wall, s * 2, 0); put(2.84, .18, 1.08, leaf, s * 2, 0);
    for (const k of [-.85, .85]) { put(.1, .5, .1, wood, s * 2 + k, 0, .4); const c = new THREE.Mesh(new THREE.IcosahedronGeometry(.34, 1), leaf); c.position.set(s * 2 + k, .85, 0); g.add(c); }
  }
  const rooms = [], desks = new THREE.InstancedMesh(new RoundedBoxGeometry(.34, .2, .22, 2, .02), wood, 40); g.add(desks);
  const sprite = (text, w, bg, fg) => {
    const c = document.createElement('canvas'); c.width = 128 * w; c.height = 128; const x = c.getContext('2d'); x.fillStyle = bg; x.beginPath(); x.roundRect(4, 4, c.width - 8, 120, 34); x.fill();
    x.fillStyle = fg; x.font = '800 78px system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, c.width / 2, 68);
    const m = new THREE.CanvasTexture(c); m.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: m, depthTest: false })); s.renderOrder = 5; s.scale.set(.52 * w, .52, 1); return s;
  };
  for (let i = 0; i < 10; i++) {
    const x = i % 5 * 2 - 4, z = i < 5 ? -2.35 : 2.35, m = mat('#3b4d6e', { roughness: .8 }); rooms.push(m); put(1.9, .03, 1.4, m, x, z, .005);
    [[-.62, -.3], [.62, -.3], [-.62, .32], [.62, .32]].forEach(([a, b], k) => { spin.position.set(x + a, .12, z + b); spin.updateMatrix(); desks.setMatrixAt(i * 4 + k, spin.matrix); });
    const n = sprite(String(i + 1), i === 9 ? 1.3 : 1, '#0a0a0a', '#ffffff'); n.position.set(x, .85, z + (i < 5 ? -.62 : .62)); g.add(n);
  }
  for (const s of [-1, 1]) { put(1.1, .06, 1.7, leaf, s * 5.7, s * 1.1, -.12); const e = sprite('EXIT', 2.3, '#2563eb', '#ffffff'); e.position.set(s * 5.1, 1.05, s * 1.1); g.add(e); }
  // hallway spots that can hold smoke or a crowd: same order as HALLS in index.html
  const spots = []; for (const z of [-1.1, 1.1]) for (const x of [-3, -1, 1, 3]) spots.push([x, z]); for (const x of [-4, 0, 4]) spots.push([x, 0]); spots.push([-4.65, -1.1], [4.65, 1.1]);
  const ringG = new THREE.RingGeometry(.13, .19, 28), rings = spots.map(([x, z]) => { const r = new THREE.Mesh(ringG, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .55 })); r.rotation.x = -Math.PI / 2; r.position.set(x, .025, z); g.add(r); return r; });
  const inst = (geo, m, n) => { const q = new THREE.InstancedMesh(geo, m, n); q.count = 0; q.frustumCulled = false; g.add(q); return q; };
  const smoke = inst(new THREE.SphereGeometry(.3, 14, 10), new THREE.MeshStandardMaterial({ color: '#a3abb8', transparent: true, opacity: .62, depthWrite: false, roughness: 1 }), 13 * 7);
  const body = new THREE.CapsuleGeometry(.085, .2, 4, 12), ball = new THREE.SphereGeometry(.085, 14, 10), skin = mat('#dbe4f0');
  const crowdB = inst(body, mat('#f4f4f5'), 13 * 6), crowdH = inst(ball, skin, 13 * 6), menB = inst(body, mat('#3b82f6', { emissive: '#1e40af', emissiveIntensity: .5 }), 8), menH = inst(ball, skin, 8);
  const tri = new THREE.Shape(); tri.moveTo(.14, 0); tri.lineTo(-.1, .13); tri.lineTo(-.03, 0); tri.lineTo(-.1, -.13);
  const arrows = inst(new THREE.ShapeGeometry(tri).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#60a5fa', side: THREE.DoubleSide }), 90), dots = inst(new THREE.CircleGeometry(.055, 12).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffffff' }), 120);
  const o = new THREE.Object3D(), set = (q, i, x, y, z, sc = 1, ry = 0, sy = 1) => { o.position.set(x, y, z); o.rotation.set(0, ry, 0); o.scale.set(sc, sc * sy, sc); o.updateMatrix(); q.setMatrixAt(i, o.matrix); };
  const along = pts => { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return { len: L[L.length - 1], at(s) { let i = 1; while (i < pts.length - 1 && s > L[i]) i++; const [a, b] = [pts[i - 1], pts[i]], k = Math.max(0, Math.min(1, (s - L[i - 1]) / (L[i] - L[i - 1] || 1))); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, Math.atan2(-(b[1] - a[1]), b[0] - a[0])]; } }; };
  let P = { start: 0, haz: [], path: [[0, 0], [1, 0]], short: null }, way = along(P.path), alt = null, walks = [], run = -1, was = 0, hot = null, done = null; const SHAKE = 1.5, SPEED = 2.6;
  const men = (i, p, duck = 1, bob = 0) => { set(menB, i, p[0], .19 * duck + bob, p[1], 1, 0, duck); set(menH, i, p[0], .43 * duck + bob, p[1]); };
  return {
    group: top, view: { yaw: -.24, pitch: .94, dist: 22.6, sway: .1 },
    plan(p) {
      P = p; run = -1; way = along(p.path); alt = p.short && along(p.short); const c = p.path[0], end = p.path[p.path.length - 1];
      walks = Array.from({ length: 8 }, (_, i) => along([[c[0] + (i % 4 - 1.5) * .26, c[1] + (i < 4 ? -.12 : .16)], ...p.path.slice(1, -1), [end[0] + (i % 2 - .5) * .5, end[1] + (Math.floor(i / 2) - 1.5) * .36]]));
      rooms.forEach((m, i) => m.color.set(i === p.start ? '#2563eb' : '#3b4d6e'));
      let s = 0, k = 0; p.haz.forEach((h, i) => { const [x, z] = spots[i]; rings[i].visible = !h;
        if (h === 2) for (let j = 0; j < 6; j++, k++) { const a = j * 2.4, r = .12 + j * .045, X = x + Math.cos(a) * r, Z = z + Math.sin(a) * r; set(crowdB, k, X, .19, Z); set(crowdH, k, X, .43, Z); } if (h === 1) s++; });
      crowdB.count = crowdH.count = k; smoke.count = s * 7; for (const q of [crowdB, crowdH]) q.instanceMatrix.needsUpdate = true;
      dots.count = alt ? Math.min(120, Math.floor(alt.len / .22)) : 0; for (let i = 0; i < dots.count; i++) { const a = alt.at(i * .22); set(dots, i, a[0], .03, a[1]); } dots.instanceMatrix.needsUpdate = true;
    },
    drill(cb) { run = 0; done = cb; },
    // which room or hallway is at this point of the floor
    pick(x, z) {
      z = z || 0; if (Math.abs(x) > 5.3 || Math.abs(z) > 3.4) return null;
      if (Math.abs(z) > 1.65) return 'room:' + ((z > 0 ? 5 : 0) + Math.max(0, Math.min(4, Math.round((x + 4) / 2))));
      if (Math.abs(z) < .6) { const c = [-4, 0, 4].findIndex(v => Math.abs(x - v) < .62); return c < 0 ? null : 'hall:' + (8 + c); }
      if (z < 0 && x < -4.3) return 'hall:11'; if (z > 0 && x > 4.3) return 'hall:12';
      return 'hall:' + ((z > 0 ? 4 : 0) + Math.max(0, Math.min(3, Math.floor((x + 4) / 2))));
    },
    hover(p) { hot = p; }, y: -.2,
    pose(t) {
      const dt = t === null ? 0 : Math.max(0, Math.min(.05, t - was)); was = t || 0; const T = t || 0;
      if (run >= 0) run = t === null ? 1e3 : run + dt;
      const sh = run >= 0 && run < SHAKE && t !== null ? Math.sin(run / SHAKE * Math.PI) * .07 : 0; g.position.x = Math.sin(T * 47) * sh; g.position.z = Math.cos(T * 39) * sh;
      rooms.forEach((m, i) => { const on = hot === 'room:' + i; m.emissive.set(on ? '#1d4ed8' : '#000000'); });
      rings.forEach((r, i) => { const on = hot === 'hall:' + i; r.scale.setScalar(on ? 1.7 : 1); r.material.opacity = on ? 1 : .55; });
      let k = 0; P.haz.forEach((h, i) => { if (h !== 1) return; const [x, z] = spots[i]; for (let j = 0; j < 7; j++, k++) { const a = j * 2.4, r = .08 + j * .055, u = Math.sin(T * 1.3 + j * 1.7 + i); set(smoke, k, x + Math.cos(a + T * .15) * r, .26 + j * .085 + u * .04, z + Math.sin(a + T * .15) * r, .8 + j % 3 * .18 + u * .06); } }); smoke.instanceMatrix.needsUpdate = true;
      const gap = .42, n = Math.min(90, Math.floor(way.len / gap)); arrows.count = n; for (let i = 0; i < n; i++) { const s = (i + (T * 1.4) % 1) * gap, a = way.at(s); set(arrows, i, a[0], .04, a[1], Math.min(1, s * 3, (way.len - s) * 3 + .01), a[2]); } arrows.instanceMatrix.needsUpdate = true;
      const go = run - SHAKE, duck = run >= 0 && go < .2 ? .62 : 1; let left = 0;
      walks.forEach((w, i) => { const s = Math.max(0, go > 0 ? (go - i * .2) * SPEED : 0); if (s < w.len) left++; men(i, w.at(Math.min(s, w.len)), duck, s > 0 && s < w.len ? Math.abs(Math.sin(s * 7)) * .03 : 0); }); menB.count = menH.count = walks.length; menB.instanceMatrix.needsUpdate = menH.instanceMatrix.needsUpdate = true;
      if (run >= 0 && !left && done) { const f = done; done = null; f(); }
    }
  };
}

window.KurtLab = function (canvas, { still = false, onPart } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = .95;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, .1, 50);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .42; pm.dispose();
  const key = new THREE.DirectionalLight('#ffffff', 1.7); key.position.set(3, 5, 4); const rim = new THREE.DirectionalLight('#3b82f6', 1.6); rim.position.set(-4, 3, -4); scene.add(key, rim);
  const models = { seatrack: chair(), quercetin: molecule(), shallot: shallot(), quakescape: floor() }, S = { card: 0, sit: 0, oh: 0, skin: 0, flesh: 0, roots: 0, shoots: 0 }, T = { ...S };
  let name = 'seatrack', hide = false, yaw = 0, pitch = 0, tYaw = 0, tPitch = 0, raf = 0, last = 0, shown = false, touched = false, W = 0, H = 0;
  for (const k in models) { models[k].group.visible = k === name; scene.add(models[k].group); }
  const reset = () => { const v = models[name].view; yaw = tYaw = v.yaw; pitch = tPitch = v.pitch; touched = false; };
  const paint = t => {
    const v = models[name].view, d = v.dist * Math.max(1, 1.02 / (W / H || 1));
    models.seatrack.pose(S.card, S.sit, still ? null : t); models.quercetin.pose(S.oh, hide); models.shallot.pose(S); if (name === 'quakescape') models.quakescape.pose(still ? null : t);
    cam.position.set(Math.sin(yaw) * Math.cos(pitch) * d, Math.sin(pitch) * d, Math.cos(yaw) * Math.cos(pitch) * d); cam.lookAt(0, 0, 0);
    renderer.render(scene, cam);
  };
  const frame = now => {
    raf = 0; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
    const k = 1 - Math.exp(-dt * 7);
    if (!touched) tYaw = name !== 'quercetin' ? models[name].view.yaw + Math.sin(now / 2600) * (models[name].view.sway ?? .32) : tYaw + dt * .35;
    for (const p in S) S[p] += (T[p] - S[p]) * k;
    yaw += (tYaw - yaw) * k; pitch += (tPitch - pitch) * k;
    paint(now / 1000); if (shown && !still) raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (!W) return; if (still) { Object.assign(S, T); yaw = tYaw; pitch = tPitch; paint(0); } else if (shown && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const size = () => { W = canvas.clientWidth; H = canvas.clientHeight; if (!W || !H) return; renderer.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); paint(0); kick(); };
  new ResizeObserver(size).observe(canvas);
  // on the shallot, a tap (not a drag) picks the part under the pointer
  const ray = new THREE.Raycaster(), ground = new THREE.Plane(V(0, 1, 0), .2), partAt = e => { if (name !== 'shallot' && name !== 'quakescape') return; const r = canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam); if (name === 'quakescape') { const h = ray.ray.intersectPlane(ground, V(0, 0, 0)); return h && models.quakescape.pick(h.x, h.z); } let o = ray.intersectObjects(Object.values(models.shallot.parts), true)[0]?.object; while (o && !o.userData.part) o = o.parent; return o?.userData.part; };
  let px = 0, py = 0, down = false, sx = 0, sy = 0;
  canvas.addEventListener('pointerdown', e => { down = touched = true; px = sx = e.clientX; py = sy = e.clientY; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => { if (!down) { if (e.pointerType === 'mouse') { const p = partAt(e); canvas.style.cursor = p ? 'pointer' : ''; if (name === 'quakescape') { models.quakescape.hover(p); kick(); } } return; } tYaw -= (e.clientX - px) * .009; tPitch = Math.max(name === 'quakescape' ? .5 : -.15, Math.min(1.1, tPitch + (e.clientY - py) * .006)); px = e.clientX; py = e.clientY; kick(); });
  const up = () => { down = false; }; canvas.addEventListener('pointerup', e => { if (down && Math.hypot(e.clientX - sx, e.clientY - sy) < 7) { const p = partAt(e); if (p) onPart?.(p); } up(); }); canvas.addEventListener('pointercancel', up); canvas.addEventListener('pointerleave', () => { models.quakescape.hover(null); kick(); });
  reset(); size();
  return {
    model(n) { name = n; for (const k in models) models[k].group.visible = k === n; reset(); kick(); },
    set(o) { Object.assign(T, o); if (o.skin + o.flesh + o.roots + o.shoots) { models.shallot.view.yaw = o.skin ? -1.75 : -.6; if (name === 'shallot') { touched = false; tPitch = models.shallot.view.pitch; if (still) tYaw = models.shallot.view.yaw; } } kick(); },   // picking the skin turns it to face you
    at(p) { const v = new THREE.Box3().setFromObject(models.shallot.parts[p]).getCenter(V(0, 0, 0)).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; },
    plan(p) { models.quakescape.plan(p); kick(); }, drill(cb) { models.quakescape.drill(cb); kick(); },
    spot(x, z) { const v = V(x, -.2, z).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; },
    hydrogens(on) { hide = !on; kick(); },
    turn(d) { touched = true; tYaw += d; kick(); },
    still(v) { still = v; if (v) { cancelAnimationFrame(raf); raf = 0; } kick(); },
    show(v) { shown = v; if (!v) { cancelAnimationFrame(raf); raf = 0; } else kick(); }
  };
};
