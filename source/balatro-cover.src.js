// Draws img/balatro.webp, the 3D cover of the Balatro Assist project card. Not part of lab3d.js: the site only loads the finished picture.
// The cards and the joker are drawn here from scratch and don't use the game's artwork.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const W = 1280, H = 771, BLUE = '#3b82f6', INK = '#0b1f4d';
const CW = 1.5, CH = 2.1, R = .13;

const pic = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t; };
const pip = (g, s, x, y, z, color) => { g.save(); g.translate(x, y); g.scale(z, z); g.fillStyle = color; g.beginPath();
  if (s === 'd') { g.moveTo(0, -1); g.lineTo(.72, 0); g.lineTo(0, 1); g.lineTo(-.72, 0); }
  if (s === 'h' || s === 's') { const f = s === 'h' ? 1 : -1, o = s === 'h' ? 0 : -.12; g.moveTo(0, .95 * f + o); g.bezierCurveTo(-1.5 * 1, -.1 * f + o, -.75, -1.15 * f + o, 0, -.42 * f + o); g.bezierCurveTo(.75, -1.15 * f + o, 1.5, -.1 * f + o, 0, .95 * f + o); }
  if (s === 'c') { for (const [a, b] of [[0, -.5], [-.5, .16], [.5, .16]]) { g.moveTo(a + .43, b); g.arc(a, b, .43, 0, 7); } }
  g.fill(); if (s === 's' || s === 'c') { g.beginPath(); g.moveTo(0, .1); g.lineTo(.34, .98); g.lineTo(-.34, .98); g.fill(); } g.restore(); };
const card = (rank, suit, color, right) => pic(600, 840, (g, w, h) => {
  g.fillStyle = '#f1f5ff'; g.fillRect(0, 0, w, h); g.strokeStyle = color; g.globalAlpha = .3; g.lineWidth = 5; g.beginPath(); g.roundRect(26, 26, w - 52, h - 52, 34); g.stroke(); g.globalAlpha = 1;
  for (const turn of [0, 1]) { g.save(); if (turn) { g.translate(w, h); g.rotate(Math.PI); } g.fillStyle = color; g.font = '150px Anton'; g.textAlign = 'center'; const x = right ? w - 108 : 108; g.fillText(rank, x, 206); pip(g, suit, x, 276, 46, color); g.restore(); }
  pip(g, suit, w / 2, h / 2, 158, color);
});
const joker = () => pic(600, 840, (g, w, h) => {
  const b = g.createLinearGradient(0, 0, w, h); b.addColorStop(0, '#2563eb'); b.addColorStop(1, '#0b1f4d'); g.fillStyle = b; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#bfdbfe'; g.lineWidth = 7; g.beginPath(); g.roundRect(28, 28, w - 56, h - 56, 34); g.stroke();
  g.fillStyle = '#fff'; g.font = '92px Anton'; g.textAlign = 'center'; g.fillText('JOKER', w / 2, 158); g.save(); g.translate(w, h); g.rotate(Math.PI); g.fillText('JOKER', w / 2, 158); g.restore();
  g.save(); g.translate(w / 2, 440); g.lineJoin = 'round';                                        // jester hat, then face
  const horn = (c, pts) => { g.fillStyle = c; g.beginPath(); g.moveTo(...pts[0]); g.quadraticCurveTo(...pts[1]); g.quadraticCurveTo(...pts[2]); g.closePath(); g.fill(); };
  horn('#fff', [[-128, 10], [-150, -190, -222, -40], [-190, -250, 0, -90]]); horn('#93c5fd', [[128, 10], [150, -190, 222, -40], [190, -250, 0, -90]]); horn('#dbeafe', [[-96, 10], [-70, -170, 0, -226], [70, -170, 96, 10]]);
  g.fillStyle = '#fff'; for (const [x, y] of [[-222, -30], [222, -30], [0, -232]]) { g.beginPath(); g.arc(x, y, 24, 0, 7); g.fill(); }
  g.fillStyle = '#f8fbff'; g.beginPath(); g.ellipse(0, 78, 116, 124, 0, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.roundRect(-138, -8, 276, 40, 20); g.fill();
  pip(g, 'd', -46, 82, 24, '#2563eb'); pip(g, 'd', 46, 82, 24, '#2563eb'); g.strokeStyle = INK; g.lineWidth = 11; g.lineCap = 'round'; g.beginPath(); g.arc(0, 104, 58, .35, Math.PI - .35); g.stroke(); g.restore();
});
const terminal = () => pic(1400, 880, (g, w, h) => {
  g.fillStyle = '#080d18'; g.fillRect(0, 0, w, h); g.fillStyle = '#111a2e'; g.fillRect(0, 0, w, 88); ['#3b82f6', '#64748b', '#334155'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(52 + i * 44, 44, 13, 0, 7); g.fill(); });
  g.font = '34px "Space Mono"'; g.fillStyle = '#94a3b8'; g.fillText('./balatro_assist', 200, 56); g.fillStyle = '#60a5fa'; g.font = '39px "Space Mono"'; g.fillText('$ ./balatro_assist', 56, 174); g.fillStyle = '#1e3a8a'; for (let i = 0; i < 9; i++) for (let k = 0, x = 56; k < 4; k++) { const l = 90 + (i * 53 + k * 97) % 190; g.fillRect(x, 236 + i * 66, l, 16); x += l + 34; }
});

const shape = (w, h, r) => { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
const slab = (w, h, r, d, map, side, extra = {}) => {
  const g = new THREE.Group(), body = new THREE.Mesh(new THREE.ExtrudeGeometry(shape(w, h, r), {depth:d, bevelEnabled:true, bevelSize:.012, bevelThickness:.012, bevelSegments:3, curveSegments:20}), new THREE.MeshStandardMaterial({color:side, roughness:.45}));
  const geo = new THREE.ShapeGeometry(shape(w, h, r), 20), p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5);
  const face = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({map, roughness:.42, ...extra})); face.position.z = d + .0135; body.castShadow = true; face.receiveShadow = true; g.add(body, face); return g;
};
const chip = (color, edge) => {
  const g = new THREE.Group(), base = new THREE.Mesh(new THREE.CylinderGeometry(.4, .4, .105, 64), new THREE.MeshStandardMaterial({color, roughness:.38})); g.add(base);
  for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(new RoundedBoxGeometry(.13, .109, .07, 2, .01), new THREE.MeshStandardMaterial({color:edge, roughness:.4})), a = i * Math.PI / 4; m.position.set(Math.sin(a) * .368, 0, Math.cos(a) * .368); m.rotation.y = a; g.add(m); }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.24, .016, 12, 60), new THREE.MeshStandardMaterial({color:edge, roughness:.4})); ring.rotation.x = Math.PI / 2; ring.position.y = .054; g.add(ring); g.children.forEach(m => { m.castShadow = m.receiveShadow = true; }); return g;
};

window.render = async () => {
  await Promise.all([document.fonts.load('40px Anton'), document.fonts.load('40px "Space Mono"')]);
  const r = new THREE.WebGLRenderer({antialias:true, alpha:true, preserveDrawingBuffer:true}); r.setPixelRatio(2); r.setSize(W, H); r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = .95; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, W / H, .1, 50); cam.position.set(-1.9, 1.75, 8.6); cam.lookAt(0, .06, 0);
  const key = new THREE.DirectionalLight('#ffffff', 2.9); key.position.set(1.5, 4.5, 7); key.castShadow = true; key.shadow.mapSize.set(4096, 4096); Object.assign(key.shadow.camera, {left:-5, right:5, top:5, bottom:-5}); key.shadow.radius = 5; key.shadow.bias = -.001; key.shadow.normalBias = .03;
  const rim = new THREE.DirectionalLight(BLUE, 5); rim.position.set(-5, 3, -4); const rim2 = new THREE.DirectionalLight(BLUE, 3); rim2.position.set(5, -1, -3); const low = new THREE.PointLight(BLUE, 3.5, 9); low.position.set(-2.6, -1.2, 2.6);
  scene.add(new THREE.HemisphereLight('#c7dbff', '#0b1f4d', .95), key, rim, rim2, low);

  const term = slab(4.5, 2.83, .1, .12, terminal(), '#1b2740', {roughness:.6, emissive:'#ffffff', emissiveMap:terminal(), emissiveIntensity:.35}); term.position.set(.1, .38, -1.3); term.rotation.y = .06; scene.add(term);
  const hand = [['J', 's', '#0f172a'], ['Q', 'd', '#2563eb'], ['K', 'c', '#0f172a'], ['A', 'h', '#2563eb']];
  const deal = (map, turn, up, z) => { const m = slab(CW, CH, R, .022, map, '#dbe6fb'), pivot = new THREE.Group(); m.position.y = up; pivot.add(m); pivot.position.set(.02, -3.25, z); pivot.rotation.set(-.03, 0, turn); scene.add(pivot); };
  hand.forEach((c, i) => deal(card(...c, i > 1), [.62, .33, -.33, -.62][i], 3.32, [0, .09, .09, 0][i])); deal(joker(), 0, 3.52, .3);
  const stack = (x, y, z, n, a, b) => { for (let i = 0; i < n; i++) { const c = chip(i % 2 ? a : b, i % 2 ? b : a); c.position.set(x + Math.sin(i * 2.1) * .025, y + i * .112, z + Math.cos(i * 1.7) * .025); c.rotation.y = i * .5; scene.add(c); } };
  stack(1.72, -1.5, 1.15, 5, '#2563eb', '#f1f5ff'); stack(2.42, -1.5, .75, 3, '#0b1f4d', '#93c5fd');
  const loose = chip('#2563eb', '#f1f5ff'); loose.position.set(-1.95, -1.1, 1.2); loose.rotation.set(1.0, .3, .42); loose.scale.setScalar(.88); scene.add(loose);
  r.render(scene, cam);

  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.fillStyle = '#060607'; g.fillRect(0, 0, W, H); g.save(); g.translate(W / 2, H * .47); g.scale(1, .62); const b = g.createRadialGradient(0, 0, 0, 0, 0, 660); [[0, '#0f2660'], [.35, '#0b1a42'], [.7, '#070d1e'], [1, '#060607']].forEach(s => b.addColorStop(...s)); g.fillStyle = b; g.fillRect(-W, -H, 2 * W, 2 * H); g.restore();
  g.imageSmoothingQuality = 'high'; g.drawImage(r.domElement, 0, 0, W, H); document.body.replaceChildren(c); return c.toDataURL('image/webp', .9);
};
