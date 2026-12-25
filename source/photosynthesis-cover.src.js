// Draws img/photosynthesis.webp, the 3D cover of the PHOTOSYNTHESIS project card. Not part of lab3d.js: the site only loads the finished picture.
// The booth, the strip and the people on it are drawn here from scratch. No guest photos or frame designs from the real booth are used.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const W = 1280, H = 771, BLUE = '#3b82f6';

/* ---------- the four pictures on the strip ---------- */
const PW = 640, PH = 470;
// a simple person: head and shoulders, with a small pose
const person = (g, x, y, z, skin, shirt, pose = 0) => {
  g.save(); g.translate(x, y); g.scale(z, z); g.rotate([0, -.12, .12, 0][pose]);
  g.fillStyle = shirt; g.beginPath(); g.moveTo(-78, 130); g.quadraticCurveTo(-76, 44, 0, 40); g.quadraticCurveTo(76, 44, 78, 130); g.fill();
  g.fillStyle = skin; g.beginPath(); g.arc(0, 0, 44, 0, 7); g.fill();
  g.fillStyle = '#0b1f4d'; g.beginPath(); g.arc(0, -3, 47, Math.PI * 1.06, Math.PI * 1.94); g.quadraticCurveTo(16, -40, -14, -34); g.quadraticCurveTo(-34, -32, -46, -12); g.fill();
  for (const x of [-15, 15]) { g.beginPath(); g.arc(x, -4, 5.5, 0, 7); g.fill(); }
  g.lineWidth = 7; g.lineCap = 'round'; g.strokeStyle = '#0b1f4d'; g.beginPath(); g.arc(0, 10, 15, .3, Math.PI - .3); g.stroke();
  if (pose === 3) { g.strokeStyle = skin; g.lineWidth = 17; g.beginPath(); g.moveTo(66, 104); g.lineTo(88, 24); g.moveTo(88, 24); g.lineTo(76, -18); g.moveTo(88, 24); g.lineTo(106, -14); g.stroke(); }
  g.restore();
};
const room = (g, x, y, w, h, a = '#2563eb', b = '#0b1f4d') => { const f = g.createLinearGradient(x, y, x + w, y + h); f.addColorStop(0, a); f.addColorStop(1, b); g.fillStyle = f; g.fillRect(x, y, w, h); };
const shot = (g, x, y, w, h, i) => { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); room(g, x, y, w, h, i % 2 ? '#60a5fa' : '#3b82f6', '#1e3a8a'); person(g, x + w / 2, y + h * .46, h / 175, '#eaf1fd', i % 2 ? '#0b1f4d' : '#fff', i % 4); g.restore(); };
const number = (g, n) => { g.fillStyle = '#070b16'; g.beginPath(); g.roundRect(0, 0, 150, 172, [0, 0, 26, 0]); g.fill(); g.fillStyle = '#fff'; g.font = '150px Anton'; g.textAlign = 'center'; g.fillText(n, 74, 150); };
const PICS = [
  g => { room(g, 0, 0, PW, PH, '#10275c', '#070d1e'); for (let i = 0; i < 6; i++) shot(g, 176 + (i % 3) * 150, 44 + (i / 3 | 0) * 196, 136, 182, i); },                  // six photos
  g => { room(g, 0, 0, PW, PH, '#10275c', '#070d1e'); for (let i = 0; i < 6; i++) { const x = 176 + (i % 3) * 150, y = 44 + (i / 3 | 0) * 196, on = ![1, 5].includes(i); g.globalAlpha = on ? 1 : .22; shot(g, x, y, 136, 182, i); g.globalAlpha = 1; if (!on) continue;
    g.strokeStyle = '#fff'; g.lineWidth = 7; g.strokeRect(x, y, 136, 182); g.fillStyle = '#2563eb'; g.beginPath(); g.arc(x + 108, y + 152, 25, 0, 7); g.fill(); g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + 97, y + 153); g.lineTo(x + 105, y + 162); g.lineTo(x + 120, y + 143); g.stroke(); } },   // four of them picked
  g => { room(g, 0, 0, PW, PH, '#93c5fd', '#2563eb'); person(g, 366, 212, 2, '#eaf1fd', '#0b1f4d', 3); g.strokeStyle = '#fff'; g.lineWidth = 26; g.strokeRect(13, 13, PW - 26, PH - 26); g.strokeStyle = '#0b1f4d'; g.lineWidth = 6; g.strokeRect(40, 40, PW - 80, PH - 80);
    for (const [x, y] of [[PW - 58, 58], [PW - 58, PH - 58], [58, PH - 58]]) { g.save(); g.translate(x, y); g.fillStyle = '#fff'; g.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? 13 : 38, a = k * Math.PI / 4; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); g.restore(); } },   // a frame
  g => { room(g, 0, 0, PW, PH, '#1d4ed8', '#0b1f4d'); [[-.13, 290], [.1, 462]].forEach(([a, x], k) => { g.save(); g.translate(x, 238); g.rotate(a); g.shadowColor = 'rgb(0 0 0/.5)'; g.shadowBlur = 26; g.fillStyle = '#fff'; g.fillRect(-66, -200, 132, 400); g.shadowBlur = 0; for (let i = 0; i < 4; i++) shot(g, -54, -188 + i * 91, 108, 82, i + k); g.restore(); }); }   // the finished strips
];
const SW = 760, SH = 2480, GAP = 48;   // the strip as one long picture
const stripArt = () => { const c = document.createElement('canvas'); c.width = SW; c.height = SH; const g = c.getContext('2d'); g.fillStyle = '#f4f7ff'; g.fillRect(0, 0, SW, SH);
  PICS.forEach((draw, i) => { g.save(); g.translate((SW - PW) / 2, 300 + i * (PH + GAP)); g.beginPath(); g.rect(0, 0, PW, PH); g.clip(); draw(g); number(g, i + 1); g.restore(); });
  g.fillStyle = '#1d4ed8'; g.font = '52px Anton'; g.textAlign = 'center'; g.fillText('PHOTOSYNTHESIS', SW / 2, SH - 62);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t; };

/* ---------- 3D ---------- */
const mat = (color, roughness = .45, extra = {}) => new THREE.MeshStandardMaterial({color, roughness, ...extra});
const add = (to, geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; to.add(o); return o; };
const disc = (to, r, d, m, x, y, z, r2 = r) => { const o = add(to, new THREE.CylinderGeometry(r, r2, d, 96), m, x, y, z); o.rotation.x = Math.PI / 2; return o; };
// the strip follows a curve: out of the slot, down, then lifting at the end
const strip = (w, l, map) => {
  const n = 80, curve = new THREE.CatmullRomCurve3([[0, 0, -.25], [0, -.1, .3], [0, -l * .3, .86], [0, -l * .64, 1.12], [0, -l * .96, 1.62]].map(p => new THREE.Vector3(...p))), pts = curve.getSpacedPoints(n), pos = [], uv = [], idx = [], back = [];
  pts.forEach((p, i) => { for (const s of [-1, 1]) { pos.push(s * w / 2, p.y, p.z); uv.push((s + 1) / 2, 1 - i / n); } if (i < n) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); back.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } });
  const make = (index, m, dz) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos.map((v, i) => i % 3 === 2 ? v - dz : v), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(index); g.computeVertexNormals(); const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; return o; };
  const g = new THREE.Group(); g.add(make(idx, mat('#ffffff', .4, {map}), 0), make(back, mat('#93b4ea', .6), .018)); return g;
};
const booth = () => {
  const g = new THREE.Group(), shell = mat('#1a2338', .38, {metalness:.25}), dark = mat('#0a0f1c', .5), trim = mat('#2563eb', .32), glow = c => new THREE.MeshBasicMaterial({color:c});
  add(g, new RoundedBoxGeometry(3.5, 2.05, 1.35, 8, .2), shell);
  add(g, new RoundedBoxGeometry(3.52, .3, 1.37, 6, .1), trim, 0, -.42, 0);
  add(g, new RoundedBoxGeometry(1.75, .34, .9, 6, .12), dark, 0, 1.1, -.05);
  // lens
  disc(g, .72, .2, dark, 0, .27, .74); disc(g, .62, .24, mat('#2b3a5c', .28, {metalness:.5}), 0, .27, .84); disc(g, .5, .1, mat('#050914', .2), 0, .27, .94);
  const glass = add(g, new THREE.SphereGeometry(.47, 64, 32, 0, 7, 0, 1.05), new THREE.MeshPhysicalMaterial({color:'#1e40af', roughness:.08, metalness:.2, clearcoat:1, emissive:'#1d4ed8', emissiveIntensity:.55}), 0, .27, .76); glass.rotation.x = Math.PI / 2;
  const ring = add(g, new THREE.TorusGeometry(.66, .026, 16, 120), glow('#60a5fa'), 0, .27, .955); ring.castShadow = false;
  add(g, new THREE.CircleGeometry(.09, 40), glow('#dbeafe'), -.17, .47, 1.235).rotation.set(-.35, -.3, 0);
  // flash, viewfinder, light, shutter
  add(g, new RoundedBoxGeometry(.72, .42, .08, 4, .06), mat('#e8f0ff', .25, {emissive:'#bfdbfe', emissiveIntensity:.55}), -1.2, .56, .69);
  add(g, new RoundedBoxGeometry(.46, .34, .08, 4, .06), mat('#050914', .15), 1.22, .6, .69); disc(g, .06, .06, glow('#60a5fa'), 1.22, .2, .7);
  add(g, new THREE.CylinderGeometry(.2, .22, .16, 48), trim, 1.22, 1.08, .1);
  // slot
  add(g, new RoundedBoxGeometry(1.9, .3, .2, 4, .08), dark, 0, -.78, .68); add(g, new RoundedBoxGeometry(1.62, .1, .05, 3, .02), mat('#010204', 1), 0, -.78, .785);
  return g;
};

window.render = async (o = {}) => {
  await document.fonts.load('40px Anton');
  const r = new THREE.WebGLRenderer({antialias:true, alpha:true, preserveDrawingBuffer:true}); r.setPixelRatio(2); r.setSize(W, H); r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = .95; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, W / H, .1, 60); cam.position.set(...(o.cam || [2.6, 3, 12.8])); cam.lookAt(...(o.at || [0, 0, .4]));
  const key = new THREE.DirectionalLight('#ffffff', 2.8); key.position.set(3, 6, 8); key.castShadow = true; key.shadow.mapSize.set(4096, 4096); Object.assign(key.shadow.camera, {left:-6, right:6, top:6, bottom:-6}); key.shadow.radius = 5; key.shadow.bias = -.001; key.shadow.normalBias = .03;
  const rim = new THREE.DirectionalLight(BLUE, 7); rim.position.set(-6, 3, -4); const rim2 = new THREE.DirectionalLight(BLUE, 5); rim2.position.set(6, 1, -3); const low = new THREE.PointLight(BLUE, 6, 10); low.position.set(-3, -2, 3);
  scene.add(new THREE.HemisphereLight('#c7dbff', '#0b1f4d', .95), key, rim, rim2, low);
  const all = new THREE.Group(), s = strip(1.5, 4.85, stripArt()); s.position.set(0, -.78, .72); all.add(booth(), s);
  all.position.set(...(o.pos || [-1.6, 1.16, 0])); all.rotation.set(...(o.rot || [-.6, .3, .85])); scene.add(all);
  r.render(scene, cam);

  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.fillStyle = '#060607'; g.fillRect(0, 0, W, H); g.save(); g.translate(W / 2, H * .47); g.scale(1, .62); const b = g.createRadialGradient(0, 0, 0, 0, 0, 660); [[0, '#0f2660'], [.35, '#0b1a42'], [.7, '#070d1e'], [1, '#060607']].forEach(s => b.addColorStop(...s)); g.fillStyle = b; g.fillRect(-W, -H, 2 * W, 2 * H); g.restore();
  g.imageSmoothingQuality = 'high'; g.drawImage(r.domElement, 0, 0, W, H); r.dispose(); document.body.replaceChildren(c); return c.toDataURL('image/webp', .9);
};
