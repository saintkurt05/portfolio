// 3D models for the portfolio's Research section (SEATRACK chair, quercetin molecule, shallot).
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
const label = (text, w, h, { bg = '#0b1626', fg = '#ffffff', size = 60 } = {}) => {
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

function chair() {
  const g = new THREE.Group();
  const frame = mat('#5b7da0', { metalness: .55, roughness: .35 }), wood = mat('#e0a868', { roughness: .6 }), dark = mat('#16283c', { roughness: .4 });
  // frame
  for (const x of [-.52, .52]) {
    g.add(rod(V(x, 0, .5), V(x, 1, .44), .04, frame), rod(V(x, 0, -.56), V(x, 1, -.46), .04, frame), rod(V(x, 1, -.46), V(x, 2.25, -.66), .04, frame));
    g.add(rod(V(x, .3, .48), V(x, .3, -.53), .028, frame));
  }
  g.add(rod(V(-.52, .3, -.53), V(.52, .3, -.53), .028, frame), rod(V(-.52, .94, .44), V(.52, .94, .44), .03, frame));
  // seat and backrest
  g.add(box(1.16, .08, 1.06, wood, 0, 1.03, -.02, .04));
  for (const [y, z] of [[1.62, -.53], [2.02, -.595]]) { const s = box(1.12, .27, .06, wood, 0, y, z, .03); s.rotation.x = -.16; g.add(s); }
  // writing arm
  g.add(rod(V(.6, .98, .3), V(.76, 1.58, .3), .032, frame), rod(V(.54, 1.45, -.53), V(.72, 1.58, -.3), .032, frame));
  g.add(box(.56, .06, 1.06, wood, .84, 1.61, .1, .03));
  // RFID reader
  g.add(box(.34, .07, .44, dark, .84, 1.675, .28, .03));
  const led = new THREE.Mesh(new THREE.SphereGeometry(.028, 16, 12), new THREE.MeshStandardMaterial({ color: '#ff7a7a', emissive: '#ff4d4d', emissiveIntensity: 1.6 }));
  led.position.set(.84, 1.715, .43); g.add(led);
  const waves = [.07, .11, .15].map(r => {
    const w = new THREE.Mesh(new THREE.TorusGeometry(r, .008, 8, 32), new THREE.MeshBasicMaterial({ color: '#7dd3fc', transparent: true, opacity: .5 }));
    w.rotation.x = Math.PI / 2; w.position.set(.84, 1.715, .24); g.add(w); return w;
  });
  // ID card
  const card = new THREE.Group();
  card.add(box(.3, .012, .42, mat('#f8fbff'), 0, 0, 0, .006), box(.3, .014, .1, mat('#38bdf8'), 0, .001, -.15, .006), box(.1, .015, .12, mat('#9fb6cb'), -.07, .001, .02, .006));
  g.add(card);
  // force-sensitive resistor: a disc on the seat, with its tail
  const fsrMat = new THREE.MeshStandardMaterial({ color: '#22354a', emissive: '#34d399', emissiveIntensity: 0, roughness: .4 });
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .014, 40), fsrMat); disc.position.set(0, 1.078, .02);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.2, .014, 10, 48), mat('#ffd23f', { metalness: .4 })); ring.rotation.x = Math.PI / 2; ring.position.set(0, 1.084, .02);
  g.add(disc, ring, box(.08, .01, .32, mat('#c9d8e6'), 0, 1.075, .36, .004));
  // controller box under the seat
  g.add(box(.72, .3, .5, dark, 0, .72, .05, .04));
  const tag = label('SEATRACK', .5, .12, { bg: '#16283c', fg: '#7dd3fc', size: 78 }); tag.position.set(0, .74, .302); g.add(tag);
  const power = new THREE.Mesh(new THREE.SphereGeometry(.018, 12, 10), new THREE.MeshBasicMaterial({ color: '#34d399' })); power.position.set(.29, .64, .3); g.add(power);
  const wire = (pts, c) => g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .013, 8), mat(c)));
  wire([V(.03, 1.07, .5), V(.03, 1.0, .56), V(.06, .9, .4), V(.06, .85, .2)], '#ffd23f');
  wire([V(.84, 1.64, .1), V(.86, 1.5, .1), V(.66, 1.1, .2), V(.45, .86, .1), V(.34, .76, .05)], '#7dd3fc');
  // seated student: a plain translucent figure
  const ghostMat = new THREE.MeshStandardMaterial({ color: '#38bdf8', transparent: true, opacity: 0, roughness: .5, depthWrite: false });
  const ghost = new THREE.Group();
  const cap = (a, b, r) => { const d = b.clone().sub(a), m = new THREE.Mesh(new THREE.CapsuleGeometry(r, d.length(), 8, 20), ghostMat); m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); ghost.add(m); };
  cap(V(0, 1.38, -.18), V(0, 1.98, -.24), .25);
  for (const x of [-.17, .17]) { cap(V(x, 1.22, -.05), V(x, 1.22, .58), .115); cap(V(x, 1.08, .66), V(x, .2, .7), .085); }
  cap(V(-.32, 2.02, -.2), V(-.3, 1.52, .16), .07); cap(V(.32, 2.02, -.2), V(.6, 1.76, .2), .07);
  const head = new THREE.Mesh(new THREE.SphereGeometry(.21, 28, 20), ghostMat); head.position.set(0, 2.56, -.2); ghost.add(head); g.add(ghost);
  const s = shadow(3.4); s.position.y = .005; g.add(s);
  g.position.set(-.16, -1.32, 0);
  const red = new THREE.Color('#ff4d4d'), green = new THREE.Color('#34d399'), a = V(1.0, 2.25, .75), b = V(.84, 1.74, .26);
  return { group: g, view: { yaw: -.5, pitch: .24, dist: 6 }, pose(card01, sit01, t) {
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
  const mats = { C: mat('#5f7f9e', { roughness: .3 }), O: mat('#f0524f', { roughness: .3 }), H: mat('#eef5fb', { roughness: .3 }) };
  const ohMats = { O: mats.O.clone(), H: mats.H.clone() }; const gold = new THREE.Color('#ffc21a');
  const bondMat = mat('#a9bccd', { roughness: .4 }), R = { C: .36, O: .37, H: .23 }, hyd = [], glow = [];
  for (const n in atoms) { const a = atoms[n]; a.p.sub(mid);
    const m = new THREE.Mesh(new THREE.SphereGeometry(R[a.el], 32, 24), (a.oh ? ohMats : mats)[a.el]); m.position.copy(a.p); inner.add(m);
    if (a.el === 'H') hyd.push(m); if (a.oh) glow.push(m); }
  for (const [x, y, k] of bonds) { const p = atoms[x].p, q = atoms[y].p, side = q.clone().sub(p).normalize().cross(V(0, 0, 1)).multiplyScalar(.12);
    (k === 2 ? [1, -1] : [0]).forEach(s => { const r = rod(p.clone().addScaledVector(side, s), q.clone().addScaledVector(side, s), k === 2 ? .065 : .09, bondMat); inner.add(r); if (atoms[y].el === 'H') hyd.push(r); }); }
  inner.scale.setScalar(.42); inner.rotation.z = -.3;
  return { group: g, view: { yaw: .5, pitch: .25, dist: 9.4 }, pose(h, hide) {
    for (const e in ohMats) ohMats[e].color.copy(mats[e].color).lerp(gold, h); glow.forEach(m => m.scale.setScalar(1 + h * .22)); hyd.forEach(m => { m.visible = !hide; });
  } };
}

// a shallot cut open: papery skin, layered flesh, roots and shoots. Each part can be picked.
function shallot() {
  const g = new THREE.Group(), parts = {}, mats = {}; for (const k of ['skin', 'flesh', 'roots', 'shoots']) { parts[k] = new THREE.Group(); parts[k].userData.part = k; mats[k] = []; g.add(parts[k]); }
  const own = (k, color, o) => { const m = mat(color, { transparent: true, side: THREE.DoubleSide, ...o }); m.userData.base = m.color.clone(); mats[k].push(m); return m; };
  const profile = (r, y0 = -1.18, y1 = 1.22) => new THREE.SplineCurve([[.05, 0], [.42, .035], [.84, .17], [1, .36], [.9, .55], [.56, .74], [.25, .89], [.13, 1]].map(([x, t]) => new THREE.Vector2(x * r, y0 + (y1 - y0) * t))).getPoints(48);
  // streaks that run up the skin
  const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#b4607c'; x.fillRect(0, 0, 1024, 256);
  for (let i = 0; i < 150; i++) { const u = i * 397 % 1024, w = 1 + i * 7 % 5; x.fillStyle = ['rgba(110,40,70,.35)', 'rgba(226,150,160,.3)', 'rgba(205,120,110,.28)'][i % 3]; x.beginPath(); x.moveTo(u, 0); x.quadraticCurveTo(u + (i % 9 - 4) * 3, 128, u + (i % 5 - 2) * 3, 256); x.lineTo(u + w, 256); x.quadraticCurveTo(u + w + (i % 9 - 4) * 3, 128, u + w, 0); x.fill(); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const open = 1.6, cut = 1.2;
  parts.skin.add(new THREE.Mesh(new THREE.LatheGeometry(profile(1.06, -1.22, 1.3), 96, open / 2, Math.PI * 2 - open), own('skin', '#ffffff', { map: tex, roughness: .42 })));
  const pale = own('flesh', '#f3dde6', { roughness: .38 }), line = own('flesh', '#c27c9c', { roughness: .5 });
  parts.flesh.add(new THREE.Mesh(new THREE.LatheGeometry(profile(1), 80, cut / 2, Math.PI * 2 - cut), own('flesh', '#e6bccd', { roughness: .34 })));
  // the two cut faces, with the layers drawn as nested outlines
  for (const s of [-1, 1]) { const face = new THREE.Group(); face.rotation.y = s * cut / 2 - Math.PI / 2;
    [1, .78, .57, .37, .19].forEach((k, i) => [line, pale].forEach((m, j) => { const f = k - j * .035, pts = profile(f, -.12 - 1.06 * f, -.12 + 1.34 * f), sh = new THREE.Shape(); sh.moveTo(0, pts[0].y); pts.forEach(p => sh.lineTo(p.x, p.y)); sh.lineTo(0, pts[pts.length - 1].y); const q = new THREE.Mesh(new THREE.ShapeGeometry(sh), m); q.position.z = s * (i * 2 + j) * .004; face.add(q); }));
    parts.flesh.add(face); }
  // a tube that gets thinner towards its end
  const taper = (pts, r0, r1, m, flat = 1) => { const n = 28, rs = 10, cv = new THREE.CatmullRomCurve3(pts), geo = new THREE.TubeGeometry(cv, n, 1, rs), a = geo.attributes.position, v = V(0, 0, 0); for (let i = 0; i <= n; i++) { const p = cv.getPointAt(i / n), r = (r0 + (r1 - r0) * Math.pow(i / n, 1.6)) * Math.min(1, .45 + i * .2); for (let j = 0; j <= rs; j++) { const id = i * (rs + 1) + j; v.fromBufferAttribute(a, id).sub(p).multiplyScalar(r); v.z *= flat; v.add(p); a.setXYZ(id, v.x, v.y, v.z); } } geo.computeVertexNormals(); return new THREE.Mesh(geo, m); };
  const greens = ['#6fae5c', '#86bf6c', '#5c9a50'].map(k => own('shoots', k, { roughness: .45 }));
  [[-.75, 1.5, .1], [.62, 1.75, -.1], [-.22, 1.95, -.3], [.3, 1.35, .35], [-.42, 1.2, -.25]].forEach(([dx, h, dz], i) => parts.shoots.add(taper([V(dx * .06, 1.0, dz * .1), V(dx * .16, 1.0 + h * .35, dz * .2), V(dx * .5, 1.0 + h * .75, dz * .6), V(dx, 1.0 + h, dz)], .105, .012, greens[i % 3], .75)));
  const tan = own('roots', '#cda677', { roughness: .7 });
  for (let i = 0; i < 16; i++) { const a = i * 2.4, r = .08 + i % 4 * .05, l = .55 + i * 5 % 7 * .07, sp = .28 + i * 3 % 5 * .1, X = Math.cos(a), Z = Math.sin(a); parts.roots.add(taper([V(X * r, -1.12, Z * r), V(X * (r + sp * .35), -1.12 - l * .4, Z * (r + sp * .35)), V(X * (r + sp * .55), -1.12 - l * .75, Z * (r + sp * .5)), V(X * (r + sp), -1.12 - l, Z * (r + sp * .8))], .036, .012, tan)); }
  // unseen, roomier targets so the thin parts are easy to tap
  const unseen = new THREE.MeshBasicMaterial({ visible: false }); [['roots', .7, .95, -1.68], ['shoots', .6, 1.7, 2.15]].forEach(([k, r, h, y]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 16), unseen); m.position.y = y; parts[k].add(m); });
  const s = shadow(2.3); s.position.y = -2.05; g.add(s); const top = new THREE.Group(); top.add(g); g.position.y = -.34;
  const gold = new THREE.Color('#ffd23f'), black = new THREE.Color(0);
  return { group: top, parts, view: { yaw: -.6, pitch: .16, dist: 10.3 }, pose(S) {
    const any = Math.max(S.skin, S.flesh, S.roots, S.shoots);
    for (const k in parts) { const on = S[k], fade = 1 - (any - on) * (k === 'skin' && S.flesh > .01 ? .8 : .45); mats[k].forEach(m => { m.opacity = fade; m.depthWrite = fade > .5; m.emissive.copy(black).lerp(gold, on * .13); }); }
    parts.shoots.position.y = S.shoots * .22; parts.roots.position.y = -S.roots * .2; parts.skin.scale.setScalar(1 + S.skin * .06); parts.flesh.scale.setScalar(1 + S.flesh * .04);
  } };
}

window.KurtLab = function (canvas, { still = false, onPart } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = .95;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, .1, 50);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .42; pm.dispose();
  const key = new THREE.DirectionalLight('#ffffff', 1.7); key.position.set(3, 5, 4); const rim = new THREE.DirectionalLight('#38bdf8', 1.6); rim.position.set(-4, 3, -4); scene.add(key, rim);
  const models = { seatrack: chair(), quercetin: molecule(), shallot: shallot() }, S = { card: 0, sit: 0, oh: 0, skin: 0, flesh: 0, roots: 0, shoots: 0 }, T = { ...S };
  let name = 'seatrack', hide = false, yaw = 0, pitch = 0, tYaw = 0, tPitch = 0, raf = 0, last = 0, shown = false, touched = false, W = 0, H = 0;
  for (const k in models) { models[k].group.visible = k === name; scene.add(models[k].group); }
  const reset = () => { const v = models[name].view; yaw = tYaw = v.yaw; pitch = tPitch = v.pitch; touched = false; };
  const paint = t => {
    const v = models[name].view, d = v.dist * Math.max(1, 1.02 / (W / H || 1));
    models.seatrack.pose(S.card, S.sit, still ? null : t); models.quercetin.pose(S.oh, hide); models.shallot.pose(S);
    cam.position.set(Math.sin(yaw) * Math.cos(pitch) * d, Math.sin(pitch) * d, Math.cos(yaw) * Math.cos(pitch) * d); cam.lookAt(0, 0, 0);
    renderer.render(scene, cam);
  };
  const frame = now => {
    raf = 0; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
    const k = 1 - Math.exp(-dt * 7);
    if (!touched) tYaw = name !== 'quercetin' ? models[name].view.yaw + Math.sin(now / 2600) * .32 : tYaw + dt * .35;
    for (const p in S) S[p] += (T[p] - S[p]) * k;
    yaw += (tYaw - yaw) * k; pitch += (tPitch - pitch) * k;
    paint(now / 1000); if (shown && !still) raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (!W) return; if (still) { Object.assign(S, T); yaw = tYaw; pitch = tPitch; paint(0); } else if (shown && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const size = () => { W = canvas.clientWidth; H = canvas.clientHeight; if (!W || !H) return; renderer.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); paint(0); kick(); };
  new ResizeObserver(size).observe(canvas);
  // on the shallot, a tap (not a drag) picks the part under the pointer
  const ray = new THREE.Raycaster(), partAt = e => { if (name !== 'shallot') return; const r = canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam); let o = ray.intersectObjects(Object.values(models.shallot.parts), true)[0]?.object; while (o && !o.userData.part) o = o.parent; return o?.userData.part; };
  let px = 0, py = 0, down = false, sx = 0, sy = 0;
  canvas.addEventListener('pointerdown', e => { down = touched = true; px = sx = e.clientX; py = sy = e.clientY; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => { if (!down) { if (e.pointerType === 'mouse') canvas.style.cursor = partAt(e) ? 'pointer' : ''; return; } tYaw -= (e.clientX - px) * .009; tPitch = Math.max(-.15, Math.min(1.1, tPitch + (e.clientY - py) * .006)); px = e.clientX; py = e.clientY; kick(); });
  const up = () => { down = false; }; canvas.addEventListener('pointerup', e => { if (down && Math.hypot(e.clientX - sx, e.clientY - sy) < 7) { const p = partAt(e); if (p) onPart?.(p); } up(); }); canvas.addEventListener('pointercancel', up);
  reset(); size();
  return {
    model(n) { name = n; for (const k in models) models[k].group.visible = k === n; reset(); kick(); },
    set(o) { Object.assign(T, o); if (o.skin + o.flesh + o.roots + o.shoots) { models.shallot.view.yaw = o.skin ? -1.75 : -.6; if (name === 'shallot') { touched = false; tPitch = models.shallot.view.pitch; if (still) tYaw = models.shallot.view.yaw; } } kick(); },   // picking the skin turns it to face you
    at(p) { const v = new THREE.Box3().setFromObject(models.shallot.parts[p]).getCenter(V(0, 0, 0)).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; },
    hydrogens(on) { hide = !on; kick(); },
    turn(d) { touched = true; tYaw += d; kick(); },
    still(v) { still = v; if (v) { cancelAnimationFrame(raf); raf = 0; } kick(); },
    show(v) { shown = v; if (!v) { cancelAnimationFrame(raf); raf = 0; } else kick(); }
  };
};
