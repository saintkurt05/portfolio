// The 3D TV room on the front page. Built with three.js and bundled into lab3d.js.
//
// The page's HTML decides where every screen goes and holds all the text and links.
// This file builds the main TV and, around it, a shelf with an object above each section's label.
// The HTML stays pinned in place, so text stays sharp and every object is a normal link. 1 unit here = 100 px on the page.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { makeIcons } from './icons3d.src.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), D2R = Math.PI / 180;
const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .5, metalness: .1, ...o });
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); return o; };
const box = (w, h, d, m, x, y, z, r = .05) => mesh(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m, x, y, z);
const cyl = (a, b, h, m, x, y, z, n = 32) => mesh(new THREE.CylinderGeometry(a, b, h, n), m, x, y, z);
const picture = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const ease = t => t * t * (3 - 2 * t);

// CSS matrix that puts a w × h box onto four screen points (clockwise from top left)
const pin = (w, h, [a, b, c, d]) => {
  const dx1 = b[0] - c[0], dy1 = b[1] - c[1], dx2 = d[0] - c[0], dy2 = d[1] - c[1], sx = a[0] - b[0] + c[0] - d[0], sy = a[1] - b[1] + c[1] - d[1], det = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / det, k = (dx1 * sy - sx * dy1) / det;
  return `matrix3d(${[(b[0] - a[0] + g * b[0]) / w, (b[1] - a[1] + g * b[1]) / w, 0, g / w, (d[0] - a[0] + k * d[0]) / h, (d[1] - a[1] + k * d[1]) / h, 0, k / h, 0, 0, 1, 0, a[0], a[1], 0, 1].map(n => +n.toFixed(7)).join()})`;
};

window.KurtRoom = function (cv, { screens, phone, photo, still = false, onLamp, onSay, onFx, onFail }) {
  // screens: [{el, main, accent, icon}], the first one is the main TV; icon names an object in icons3d.src.js, shown on a shelf where the page's .ico box is
  const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: phone ? 'default' : 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, phone ? 1.75 : 2)); renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(34, 1, .05, 80); let FOV = 34;
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; pm.dispose();
  const hemi = new THREE.HemisphereLight('#dbe8f7', '#0b1018', 1), key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-3, 7, 9); scene.add(hemi, key);

  // room shell: one wall with a soft pool of light behind the main TV, one floor
  const wallMat = new THREE.MeshBasicMaterial({ toneMapped: false }), floorMat = new THREE.MeshBasicMaterial({ toneMapped: false }), wall = mesh(new THREE.PlaneGeometry(1, 1), wallMat), floor = mesh(new THREE.PlaneGeometry(1, 1), floorMat); floor.rotation.x = -Math.PI / 2; scene.add(wall, floor);
  const shades = ['dark', 'light'].map(k => {
    const [edge, mid, near, far] = k === 'dark' ? ['#0c131d', '#22344b', '#0a1018', '#1a2838'] : ['#b9c6d4', '#eef3f8', '#93a3b5', '#c9d4df'];
    return [
      picture(1024, 512, (x, w, h) => { x.fillStyle = edge; x.fillRect(0, 0, w, h); const g = x.createRadialGradient(w / 2, h * .42, 0, w / 2, h * .42, w * .42); g.addColorStop(0, mid); g.addColorStop(1, edge); x.fillStyle = g; x.fillRect(0, 0, w, h);
        x.strokeStyle = x.fillStyle = k === 'dark' ? 'rgba(74,168,255,.13)' : 'rgba(30,90,150,.13)'; x.lineWidth = 1.6;
        for (let i = 0; i < 22; i++) { const side = i % 2 ? 1 : -1, y = 30 + i * 21, dy = (i % 4 < 2 ? 1 : -1) * (14 + i * 7 % 26), x0 = w / 2 + side * (150 + i * 37 % 120), x1 = x0 + side * (60 + i * 53 % 90), x2 = x1 + side * Math.abs(dy); x.beginPath(); x.moveTo(x0, y); x.lineTo(x1, y); x.lineTo(x2, y + dy); x.lineTo(w / 2 + side * w * .5, y + dy); x.stroke(); x.beginPath(); x.arc(x0, y, 3.2, 0, 7); x.fill(); }
        // stage lights: soft gold beams from above, either side of the main TV
        for (const [sx, a, b] of [[.3, -.02, .2], [.7, .8, 1.02], [.38, .24, .4], [.62, .6, .76]]) { const g = x.createLinearGradient(0, 0, 0, h * .95), c = k === 'dark' ? '255,178,62' : '255,236,180'; g.addColorStop(0, `rgba(${c},${k === 'dark' ? .2 : .6})`); g.addColorStop(1, `rgba(${c},0)`); x.fillStyle = g; x.filter = 'blur(7px)'; x.beginPath(); x.moveTo(w * sx - 5, -10); x.lineTo(w * sx + 5, -10); x.lineTo(w * b, h); x.lineTo(w * a, h); x.fill(); x.filter = 'none'; } }),
      picture(256, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, far); g.addColorStop(1, near); x.fillStyle = g; x.fillRect(0, 0, w, h); })
    ];
  });

  // materials
  const shell = mat('#4a586a', { roughness: .34, metalness: .35 }), bezelC = new THREE.Color('#0a0f16'), gold = new THREE.Color('#f5c542'), blue = new THREE.Color('#4aa8ff'), metal = mat('#9fb0c0', { metalness: .8, roughness: .3 });
  const glassTex = picture(256, 192, (x, w, h) => { const g = x.createRadialGradient(w / 2, h * .36, 0, w / 2, h / 2, w * .66); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#a9b3c1'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  const goldTex = picture(128, 128, (x, w, h) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(245,205,120,.8)'); g.addColorStop(.55, 'rgba(245,200,110,.26)'); g.addColorStop(1, 'rgba(245,200,110,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  const trim = mat('#e3b34c', { metalness: .85, roughness: .28 });
  const glowTex = picture(128, 128, (x, w, h) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(74,168,255,.85)'); g.addColorStop(.55, 'rgba(74,168,255,.3)'); g.addColorStop(1, 'rgba(74,168,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  const lineMat = new THREE.LineBasicMaterial({ color: '#4aa8ff', transparent: true, toneMapped: false }), nodeMat = new THREE.MeshBasicMaterial({ color: '#4aa8ff', toneMapped: false }), pulseMat = new THREE.MeshBasicMaterial({ color: '#b9deff', toneMapped: false }), portMat = new THREE.MeshBasicMaterial({ color: '#3d8fdd', toneMapped: false }), portGold = new THREE.MeshBasicMaterial({ color: '#f5c542', toneMapped: false });
  const glowMat = m => new THREE.MeshBasicMaterial({ map: m ? goldTex : glowTex, transparent: true, depthWrite: false, toneMapped: false, opacity: 0 });
  const softTex = picture(128, 128, (x, w, h) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  const shadowMat = new THREE.MeshBasicMaterial({ map: softTex, transparent: true, depthWrite: false, toneMapped: false });

  let W = 0, H = 0, D = 10, props = null, light = false;
  const sets = screens.map(s => ({ ...s, g: new THREE.Group(), hov: 0, want: 0, base: new THREE.Color(s.main ? '#1d3250' : '#1c2f47'), hot: new THREE.Color('#2d5782'), bezel: mat('#0a0f16', { roughness: .4 }), glass: new THREE.MeshBasicMaterial({ map: glassTex, toneMapped: false }), led: new THREE.MeshBasicMaterial({ toneMapped: false }), glow: glowMat(s.main) }));
  sets.forEach(s => scene.add(s.g));
  const icons = makeIcons(scene.environment, { photo, onReady: () => { if (W && !raf) place(); } });
  sets.forEach((s, i) => { if (!icons[s.icon]) return; const [o, rot] = icons[s.icon], bb = new THREE.Box3(); o.rotation.set(...rot); o.updateMatrixWorld(true); bb.setFromObject(o, true); s.ob = { o, rot, i, bb, box: s.el.querySelector('.ico'), hold: new THREE.Group(), t: 0 }; });
  const shelf = mat('#35577f', { roughness: .36, metalness: .45 });
  const furniture = new THREE.Group(), wires = new THREE.Group(), pulses = []; scene.add(furniture, wires);
  const clear = g => { g.traverse(o => o.geometry?.dispose()); g.clear(); };

  // small things on the console: the lamp switches light/dark, the padlock opens
  const yellow = mat('#f5c542', { roughness: .4 }), dark = mat('#151d28', { roughness: .5 }), bulb = new THREE.MeshBasicMaterial({ toneMapped: false }), beam = new THREE.MeshBasicMaterial({ color: '#ffe9a8', transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
  const lamp = new THREE.Group(), lock = new THREE.Group(), shackle = new THREE.Group();
  lamp.add(cyl(.17, .19, .04, dark, 0, .02, 0), cyl(.015, .015, .56, metal, 0, .3, 0, 12), cyl(.12, .22, .22, dark, 0, .62, 0), mesh(new THREE.SphereGeometry(.07, 16, 12), bulb, 0, .54, 0), mesh(new THREE.CylinderGeometry(.2, .4, .5, 32, 1, true), beam, 0, .26, 0));
  lock.add(box(.4, .32, .17, yellow, 0, .16, 0, .06), shackle); shackle.position.set(-.11, .3, 0);
  shackle.add(mesh(new THREE.TorusGeometry(.11, .03, 12, 28, Math.PI), metal, .11, .1, 0), cyl(.03, .03, .12, metal, 0, .05, 0, 14), cyl(.03, .03, .12, metal, .22, .05, 0, 14));
  const hole = cyl(.035, .035, .01, dark, 0, .19, .087, 18); hole.rotation.x = Math.PI / 2; lock.add(hole, box(.022, .08, .01, dark, 0, .145, .087, .004));
  const picks = [lamp, lock]; let open = 0, openT = 0;

  const build = () => {
    const view = cv.getBoundingClientRect(); W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return false;
    FOV = W < 900 ? Math.min(34, 2 * Math.atan(.3 * H / W) / D2R) : 34; cam.fov = FOV;   // step back on phones held sideways, or perspective hides the outer frames
    D = H / 200 / Math.tan(FOV / 2 * D2R); renderer.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix();
    const wallZ = -D - 3.2, wide = (D + 3.2) / D, fy = -H / 200 * 1.08;
    wall.scale.set(W / 100 * wide * 1.5, H / 100 * wide * 1.5, 1); wall.position.set(0, 0, wallZ); floor.scale.set(W / 100 * wide * 1.5, 14, 1); floor.position.set(0, fy, wallZ + 7);
    for (const s of sets) {
      const el = s.el; s.w = el.offsetWidth; s.h = el.offsetHeight; s.left = el.offsetLeft; s.top = el.offsetTop; s.ob?.hold.remove(s.ob.o); clear(s.g);
      const w = s.w / 100, h = s.h / 100, b = (parseFloat(getComputedStyle(el).getPropertyValue('--bz')) || 10) / 100, cx = (s.left + s.w / 2 - W / 2) / 100, cy = (H / 2 - s.top - s.h / 2) / 100, d = s.main ? .34 : .24;
      s.at = V(cx, cy, -D); if (!s.main) continue;
      s.g.add(box(w + 2 * b, h + 2 * b, d, shell, 0, 0, -d / 2 - .012, Math.min(.2, b * 1.7)), box(w * .8, h * .8, d * 1.3, shell, 0, 0, -d * 1.4, .16), box(w + b * .5, h + b * .5, .05, s.bezel, 0, 0, -.026, b * .9), mesh(new THREE.PlaneGeometry(w, h), s.glass), box(s.main ? .26 : .16, .028, .01, s.led, 0, -h / 2 - b * .62, .0, .004));
      if (s.main) s.g.add(box(w + b * .5 + .045, h + b * .5 + .045, .05, trim, 0, 0, -.032, b));
      s.g.add(mesh(new THREE.PlaneGeometry(w * 1.5 + .6, h * 1.6 + .6), shadowMat, 0, -.25, -1.6), mesh(new THREE.PlaneGeometry(w + (s.main ? 2.6 : 1.5), h + (s.main ? 2.2 : 1.5)), s.glow, 0, 0, -d * 2.2));
    }
    // each section: a slim shelf where the page keeps a space for it, with the object standing on top
    for (const s of sets) { const { g, ob } = s, w = s.w / 100, h = s.h / 100; if (!ob) continue; const b = ob.box, bw = b.offsetWidth / 100, bh = b.offsetHeight / 100, n = Math.min(bw, bh); ob.n = n; ob.hold.clear(); if (n < .1) continue;
      const x = b.offsetLeft / 100 + bw / 2 - w / 2, y = h / 2 - b.offsetTop / 100 - bh, th = Math.max(.045, n * .075), z = n * .5, sw = Math.min(bw, n * 1.9), dp = n * .9; ob.th = th; ob.sy = y + th / 2;
      ob.k = Math.min((n - th) * .97 / (ob.bb.max.y - ob.bb.min.y), Math.min(bw, n * 1.2) / (ob.bb.max.x - ob.bb.min.x)); ob.hold.position.set(x - (s.at.x + x) / D * z, y - (s.at.y + y) / D * z, z);     // moved in a little, so standing nearer doesn't shift it on the page
      const sh = mesh(new THREE.PlaneGeometry(n * 1.35, n * .85), shadowMat, 0, th + .003, 0); sh.rotation.x = -Math.PI / 2; s.glow.opacity = 0;
      ob.hold.add(box(sw, th, dp, shelf, 0, th / 2, 0, .02), box(sw * .97, Math.max(.012, th * .24), .012, s.led, 0, th / 2, dp / 2, .004), sh, ob.o, mesh(new THREE.PlaneGeometry(n * 2.5, n * 2.1), s.glow, 0, n * .5, -dp * .6)); g.add(ob.hold); }
    // network traces from the main TV to every shelf, each with one small signal
    clear(wires); pulses.length = 0; { const m = sets[0], mx = m.w / 200, my = m.h / 200, zz = -D - .3; if (W >= 900) sets.slice(1).forEach((s, i) => {
      const a = V(s.at.x, s.at.y + (s.ob?.sy || 0), 0), pts = (() => { const q = Math.sign(a.x), x0 = m.at.x + q * mx, x1 = a.x - q * Math.min(s.w / 200, (s.ob?.n || 1) * .95), dy = [.45, .15, -.15, -.45][i >> 1], mid = (x0 + x1) / 2; return [V(x0, a.y - dy, zz), V(mid - q * .12, a.y - dy, zz), V(mid + q * .12, a.y, zz), V(x1, a.y, zz)]; })();
      wires.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lineMat)); wires.add(mesh(new THREE.SphereGeometry(.035, 12, 8), nodeMat, pts[1].x, pts[1].y, zz));
      const p = mesh(new THREE.SphereGeometry(.045, 12, 8), pulseMat); p.visible = false; wires.add(p); pulses.push({ p, pts });
    }); }
    // console under the main TV, only where the page leaves room for it
    clear(furniture); props = null; const m = sets[0], mw = m.w / 100, bz = .16, top = m.at.y - m.h / 200 - bz - .1;
    if (W >= 900 && top - fy > .7) {
      const cw = mw + 1.5, depth = 2.4, z = -D + .55, wood = mat(light ? '#7a8898' : '#33445a', { roughness: .55, metalness: .1 }), face = mat(light ? '#8b98a7' : '#253448', { roughness: .6 });
      furniture.add(box(cw, .09, depth, wood, 0, top - .045, z, .03), box(cw - .14, top - fy, depth - .16, face, 0, (top + fy) / 2 - .09, z - .02, .03), box(mw * .36, .1, .6, shell, 0, top + .05, -D - .1, .04));
      for (let i = 0; i < 8; i++) furniture.add(box(.05, .022, .01, i === 7 ? portGold : portMat, (i - 3.5) * .11, top + .05, -D + .203, .004));
      { const c = new THREE.Group(), n = 7; c.position.set(m.at.x, m.at.y + m.h / 200 + bz, -D - .2); c.scale.set(1.15, 1, .8);   // a small crown on top of the main TV
        c.add(cyl(.25, .235, .075, trim, 0, .04, 0)); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + Math.PI / 2, r = .235, t = i ? .15 : .2, p = mesh(new THREE.ConeGeometry(.07, t, 4), trim, Math.cos(a) * r, .075 + t / 2, Math.sin(a) * r); p.rotation.y = -a; c.add(p, mesh(new THREE.SphereGeometry(i ? .024 : .032, 14, 10), trim, Math.cos(a) * r, .085 + t, Math.sin(a) * r)); }
        furniture.add(c); }
      for (const x of [-1, 1]) furniture.add(box(.012, top - fy - .3, .02, wood, x * cw / 6, (top + fy) / 2 - .15, z + depth / 2 - .09, .004));
      const pz = z + depth / 2 - .42; for (const [o, x] of [[lamp, -1], [lock, 1]]) { o.position.set(x * (mw / 2 - .2), top, pz); o.scale.setScalar(.88); furniture.add(o); const s = mesh(new THREE.PlaneGeometry(.8, .4), shadowMat, o.position.x, top + .004, pz); s.rotation.x = -Math.PI / 2; furniture.add(s); }
      // leave out an object that a button or note along the bottom would cover
      scene.updateMatrixWorld(true); cam.position.set(0, 0, 0); cam.quaternion.identity(); cam.updateMatrixWorld();
      const boxes = [...cv.parentElement.querySelectorAll('.room-foot>*')].map(e => e.getBoundingClientRect()).filter(r => r.width);
      for (const o of picks) { const a = V(o.position.x - .24, o.position.y + .5, pz + .2).project(cam), b = V(o.position.x + .24, o.position.y, pz + .2).project(cam), px = p => view.left + (p.x + 1) / 2 * W, py = p => view.top + (1 - p.y) / 2 * H; o.visible = !boxes.some(r => px(a) < r.right + 4 && px(b) > r.left - 4 && py(a) < r.bottom && py(b) > r.top); }
      props = true;
    }
    return true;
  };

  // ---- drawing: only while something moves
  let raf = 0, last = 0, shown = false, px = 0, py = 0, cx = 0, cy = 0, back = 0, dive = null, beat = 0, timer = 0; const p3 = V(0, 0, 0);
  const pose = s => {      // resting angle, a turn towards you on hover, a slow sway that fades out, and a small nod when a signal arrives
    const b = s.ob, h = still ? 0 : s.hov, sway = Math.sin(b.t * 1.9) * Math.max(0, 1 - b.t / 7) * .3 * h, nod = beat && !still ? Math.sin(Math.min(1, Math.max(0, beat * 1.5 - (b.i - 1) % 3 * .2 - .55) * 1.6) * Math.PI) : 0;
    b.o.rotation.set(b.rot[0], b.rot[1] * (1 - h * 1.2) + sway + nod * .3 * -Math.sign(b.rot[1]), b.rot[2]); b.o.scale.setScalar(b.k * (1 + h * .07)); b.o.position.set(0, b.th - b.bb.min.y * b.k * (1 + h * .07) + h * b.n * .035, 0);
  };
  const place = () => {
    const e = dive ? ease(dive.p) : 0; cam.position.set(cx * .22, cy * .12, -back * 1.4); cam.quaternion.identity();
    for (const s of sets) { s.g.position.copy(s.at); s.glass.color.copy(s.base).lerp(s.hot, s.hov); s.bezel.color.copy(bezelC).lerp(blue, s.main ? 0 : s.hov * .9); s.led.color.set(s.accent || s.main ? '#f5c542' : '#4aa8ff').multiplyScalar(s.main ? 1 : .72 + s.hov * .28); s.glow.opacity = s.main ? (light ? .3 : .42) : s.hov * (light ? .3 : .38); if (s.ob?.n) pose(s); s.g.updateMatrixWorld(); }
    if (dive) { const s = dive.s, fill = Math.max(.9, Math.min(s.w / 100 / cam.aspect, s.h / 100) / 2 / Math.tan(FOV / 2 * D2R)), goal = s.ob ? s.ob.hold.localToWorld(V(0, s.ob.n * .5, s.ob.n * 2.2)) : s.g.localToWorld(V(0, 0, fill)); cam.position.lerp(goal, e); cam.quaternion.slerp(s.g.quaternion, e); }
    cam.updateMatrixWorld(); lock.children[0] && (shackle.position.y = .3 + openT * .08, shackle.rotation.y = openT * 1.1);
    for (const s of sets) {
      const quad = []; let behind = false;
      for (const [x, y] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) { p3.set(x * s.w / 200, y * s.h / 200, 0).applyMatrix4(s.g.matrixWorld).applyMatrix4(cam.matrixWorldInverse); if (p3.z > -.12) behind = true; p3.applyMatrix4(cam.projectionMatrix); quad.push([(p3.x + 1) / 2 * W - s.left, (1 - p3.y) / 2 * H - s.top]); }
      const off = Math.max(Math.abs(quad[0][0]), Math.abs(quad[0][1]), Math.abs(quad[2][0] - s.w), Math.abs(quad[2][1] - s.h));
      s.el.style.visibility = behind ? 'hidden' : ''; s.el.style.transform = behind || off < .15 ? 'none' : pin(s.w, s.h, quad);
    }
    renderer.render(scene, cam);
  };
  const land = () => { const f = dive?.cb; if (f) { dive.cb = null; f(); } };
  const step = (v, to, k, eps = .002) => Math.abs(to - v) < eps ? to : v + (to - v) * k;
  const frame = now => {
    raf = 0; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; const k = 1 - Math.exp(-dt * 9), slow = 1 - Math.exp(-dt * 4.5);
    cx = step(cx, px, slow); cy = step(cy, py, slow); back = step(back, 0, slow); openT = step(openT, open, k); sets.forEach(s => { s.hov = step(s.hov, s.want, k); if (s.ob) s.ob.t = s.want || s.hov ? s.ob.t + dt : 0; });
    if (dive && dive.p < 1) dive.p = Math.min(1, Math.max(0, now - dive.t0) / 600);
    if (beat) { beat = Math.min(1, beat + dt / 1.7); pulses.forEach((q, i) => { const t = beat * 1.5 - (i % 3) * .2; q.p.visible = t > 0 && t < 1; if (q.p.visible) { const n = q.pts.length - 1, f = ease(t) * n, j = Math.min(n - 1, f | 0); q.p.position.lerpVectors(q.pts[j], q.pts[j + 1], f - j); } }); if (beat === 1) { beat = 0; pulses.forEach(q => { q.p.visible = false; }); } }
    place(); if (dive && dive.p > .72) land();
    if (shown && (beat || cx !== px || cy !== py || back || openT !== open || sets.some(s => s.hov !== s.want || (s.ob && s.want && s.ob.t < 7)) || (dive && dive.p < 1))) raf = requestAnimationFrame(frame);
  };
  const settle = () => { beat = 0; pulses.forEach(q => { q.p.visible = false; }); cx = px = cy = py = back = 0; openT = open; sets.forEach(s => { s.hov = s.want; }); };
  const kick = () => { if (!W) return; if (still) { settle(); place(); } else if (shown && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };

  // now and then a signal runs along the traces; between runs nothing is drawn
  const tick = () => { clearTimeout(timer); if (shown && !still) timer = setTimeout(() => { if (!dive && W) { beat = .001; kick(); } tick(); }, 5200); };
  const theme = l => {
    light = l; [wallMat.map, floorMat.map] = shades[+l]; wallMat.needsUpdate = floorMat.needsUpdate = true; scene.environmentIntensity = l ? .75 : .45; hemi.intensity = l ? 1.5 : .9; key.intensity = l ? 1.8 : 1.5;
    shadowMat.opacity = l ? .4 : .8; bulb.color.set(l ? '#fff3c9' : '#5b564a'); beam.opacity = l ? .28 : 0; lineMat.opacity = l ? .75 : .5; lineMat.color.set(l ? '#2f7fc4' : '#4aa8ff'); icons.mats.forEach(m => { m.envMapIntensity = l ? 1.15 : .95; }); if (build()) place();
  };

  // ---- pointer: a slight shift with the mouse, plus the two objects. No dragging.
  const ray = new THREE.Raycaster(), hit = e => { if (!props) return null; const r = cv.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam); let o = ray.intersectObjects(picks.filter(o => o.visible), true)[0]?.object; while (o && !picks.includes(o)) o = o.parent; return o; };
  const host = cv.parentElement;
  host.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || still || dive) return; const r = cv.getBoundingClientRect(); px = (e.clientX - r.left) / r.width * 2 - 1; py = 1 - (e.clientY - r.top) / r.height * 2; if (e.target === cv) cv.style.cursor = hit(e) ? 'pointer' : ''; kick(); });
  host.addEventListener('pointerleave', () => { px = py = 0; kick(); });
  cv.addEventListener('click', e => { const o = hit(e); if (o === lamp) onLamp(); else if (o === lock) { open = open ? 0 : 1; onFx('lock'); onSay(open ? 'Unlocked' : 'Locked'); kick(); } });
  const drop = () => { shown = false; clearTimeout(timer); cancelAnimationFrame(raf); raf = 0; sets.forEach(s => { s.el.style.transform = s.el.style.visibility = ''; }); };
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); drop(); onFail(); });
  let size = ''; new ResizeObserver(() => { const n = [cv.clientWidth, cv.clientHeight] + ''; if (n !== size) { size = n; if (build()) place(); } }).observe(cv);
  const refit = () => { if (build()) place(); }; document.fonts?.ready.then(refit);
  return {
    theme, refit,
    show(v) { shown = v; tick(); if (v) kick(); else { cancelAnimationFrame(raf); raf = 0; } },
    still(v) { still = v; tick(); refit(); kick(); },
    hover(i, on) { sets[i].want = on ? 1 : 0; kick(); },
    dive(i, cb) { if (still) return cb(); if (dive) return; dive = { s: sets[i], p: 0, cb, t0: performance.now() }; setTimeout(land, 800); kick(); },   // the timer opens the section even if drawing is slow
    reset() { dive = null; sets.forEach(s => { s.want = 0; }); back = still ? 0 : 1; px = py = 0; if (W) { place(); kick(); } },
    info: () => ({ shown: picks.map(o => o.visible), moving: !!raf, calls: renderer.info.render.calls, tris: renderer.info.render.triangles, props, at: n => { const v = (n === 'lamp' ? lamp : lock).getWorldPosition(V(0, 0, 0)); v.y += .15; v.project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; } })
  };
};
