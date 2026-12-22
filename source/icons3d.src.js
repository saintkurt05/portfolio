// The eight collectible-style objects around the main TV, one for each section, each made to stand on a pedestal.
// Each is about 1 unit wide. Parts that share a material are merged, so an object costs only a few draw calls.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const PI = Math.PI;
export function makeIcons(env, { photo, onReady }) {
  const M = (color, metalness, roughness, o = {}) => new THREE.MeshStandardMaterial({ color, metalness, roughness, envMap: env, envMapIntensity: 1, ...o });
  const navy = M('#23508f', .45, .32), deep = M('#10264a', .4, .4), silver = M('#d5dee8', .85, .24), steel = M('#8d9db0', .8, .34), blue = M('#2b8dff', .35, .28, { emissive: '#0f5fd0', emissiveIntensity: .55 }), glow = M('#4fb0ff', .1, .25, { emissive: '#1f8cff', emissiveIntensity: .6 }), gold = M('#ffcb5c', .72, .27, { emissive: '#7a4a00', emissiveIntensity: .38 }), goldIn = M('#c98f2a', .85, .36, { side: THREE.DoubleSide }), pearl = M('#f4f7fb', .15, .3);
  const mats = [navy, deep, silver, steel, blue, glow, gold, goldIn, pearl];

  // ---- small building helpers: add(geometry, material, position, rotation, scale)
  const kit = () => {
    const parts = new Map(), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    return {
      add(g, m, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) {
        g = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
        g.applyMatrix4(m4.compose(new THREE.Vector3(...p), q.setFromEuler(e.set(...r)), new THREE.Vector3(...s))); (parts.get(m) || parts.set(m, []).get(m)).push(g); return this;
      },
      done() { const o = new THREE.Group(); parts.forEach((gs, m) => { o.add(new THREE.Mesh(mergeGeometries(gs), m)); gs.forEach(g => g.dispose()); }); return o; }
    };
  };
  const rbox = (w, h, d, r = .04) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), cyl = (a, b, h, n = 36) => new THREE.CylinderGeometry(a, b, h, n), ball = (r, n = 24) => new THREE.SphereGeometry(r, n, n * .7 | 0), ring = (r, t, arc = PI * 2) => new THREE.TorusGeometry(r, t, 12, 48, arc);
  const solid = (pts, d, bevel = .02) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3 }); g.translate(0, 0, -d / 2); return g; };
  const Z = [PI / 2, 0, 0];     // lay a cylinder down so it faces the visitor

  // a robotic arm holding a glowing cube
  const projects = () => {
    const k = kit(), bar = (a, b, w, m) => { const dx = b[0] - a[0], dy = b[1] - a[1]; k.add(rbox(w, Math.hypot(dx, dy) + w * .5, w * .95, .045), m, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0], [0, 0, -Math.atan2(dx, dy)]); };
    const A = [-.17, -.22], B = [-.27, .2], C = [.14, .33];
    k.add(cyl(.27, .31, .1), deep, [-.17, -.45, 0]).add(cyl(.275, .275, .025), gold, [-.17, -.39, 0]).add(cyl(.17, .22, .15), navy, [-.17, -.32, 0]);
    bar(A, B, .15, navy); bar(B, C, .125, silver);
    for (const [p, r] of [[A, .125], [B, .125], [C, .095]]) k.add(cyl(r, r, .24), steel, [...p, 0], Z).add(cyl(r * .62, r * .62, .27), gold, [...p, 0], Z);
    k.add(rbox(.1, .15, .1, .03), steel, [.2, .23, 0], [0, 0, .25]).add(rbox(.32, .065, .13, .025), silver, [.23, .15, 0]);
    for (const x of [-1, 1]) k.add(rbox(.06, .24, .11, .025), silver, [.23 + x * .15, .03, 0], [0, 0, x * .08]);
    k.add(rbox(.21, .21, .21, .035), glow, [.23, -.045, 0], [.25, .6, 0]);
    return k.done();
  };
  // a microscope
  const research = () => {
    const k = kit(), t = .42;     // the tube leans back towards the arm
    k.add(rbox(.62, .1, .44, .045), navy, [0, -.45, 0]).add(rbox(.5, .02, .34, .01), gold, [0, -.395, 0]);
    k.add(ring(.31, .065, PI * 1.02), silver, [-.01, -.08, 0], [0, 0, -PI * .5]).add(rbox(.14, .14, .16, .04), steel, [.05, -.36, 0]);
    k.add(rbox(.42, .05, .34, .02), deep, [-.13, -.17, 0]).add(rbox(.17, .018, .12, .008), glow, [-.17, -.138, 0]).add(cyl(.05, .07, .09), steel, [-.17, -.235, 0]);
    const at = d => [-.055 + Math.sin(t) * d, .17 + Math.cos(t) * d, 0], T = [0, 0, -t];
    k.add(cyl(.105, .105, .36), navy, at(.04), T).add(cyl(.112, .112, .03), gold, at(.19), T).add(cyl(.112, .112, .03), gold, at(-.12), T).add(cyl(.075, .075, .15), silver, at(.27), T).add(cyl(.1, .085, .06), steel, at(.36), T).add(cyl(.07, .045, .13), silver, at(-.205), T).add(cyl(.035, .03, .06), glow, at(-.285), T);
    k.add(cyl(.085, .085, .3), gold, [.25, -.02, 0], Z).add(cyl(.05, .05, .34), steel, [.25, -.02, 0], Z);
    return k.done();
  };
  // an ID card on a lanyard, with Kurt's portrait
  const about = () => {
    const k = kit(); k.add(rbox(.66, .82, .05, .05), silver, [0, -.09, 0]).add(rbox(.2, .05, .06, .02), deep, [0, .27, .003]);
    k.add(rbox(.12, .12, .04, .02), steel, [0, .36, 0]).add(ring(.045, .016), gold, [0, .425, 0]);
    k.add(rbox(.085, .32, .018, .008), blue, [-.075, .53, -.02], [0, 0, .42]).add(rbox(.085, .32, .018, .008), navy, [.075, .53, -.035], [0, 0, -.42]);
    k.add(rbox(.5, .09, .27, .03), deep, [0, -.52, 0]).add(rbox(.505, .014, .275, .006), gold, [0, -.5, 0]);
    const o = k.done(), c = document.createElement('canvas'), w = c.width = 372, h = c.height = 468, x = c.getContext('2d'), tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const draw = im => {
      const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#1d4a8c'); g.addColorStop(1, '#0d2145'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#2b8dff'; x.fillRect(0, 0, w, 62);
      x.save(); x.beginPath(); x.arc(w / 2, 212, 116, 0, 7); x.fillStyle = '#dce8f5'; x.fill(); x.clip();
      if (im) x.drawImage(im, w / 2 - 116, 96, 232, 232); else { x.fillStyle = '#6f8db3'; x.beginPath(); x.arc(w / 2, 180, 46, 0, 7); x.fill(); x.beginPath(); x.ellipse(w / 2, 318, 88, 82, 0, 0, 7); x.fill(); }
      x.restore(); x.lineWidth = 11; x.strokeStyle = '#f2bd4a'; x.beginPath(); x.arc(w / 2, 212, 118, 0, 7); x.stroke();
      x.fillStyle = '#f4f8fc'; x.font = '800 50px system-ui,sans-serif'; x.textAlign = 'center'; x.fillText('KURT', w / 2, 392); x.fillStyle = '#7cc4ff'; x.fillRect(w / 2 - 88, 414, 176, 14); tex.needsUpdate = true;
    };
    draw(); if (photo) { const im = new Image(); im.onload = () => { draw(im); onReady(); }; im.src = photo; }
    const face = new THREE.Mesh(new THREE.PlaneGeometry(.59, .742), new THREE.MeshStandardMaterial({ map: tex, roughness: .35, metalness: .05, envMap: env, envMapIntensity: .5 })); face.position.set(0, -.1, .0265); o.add(face); return o;
  };
  // a retro game controller
  const playground = () => {
    const k = kit(), s = new THREE.Shape(); s.moveTo(-.28, .2); s.lineTo(.28, .2); s.bezierCurveTo(.5, .2, .56, -.1, .5, -.24); s.bezierCurveTo(.45, -.35, .32, -.3, .24, -.14); s.lineTo(-.24, -.14); s.bezierCurveTo(-.32, -.3, -.45, -.35, -.5, -.24); s.bezierCurveTo(-.56, -.1, -.5, .2, -.28, .2);
    const g = new THREE.ExtrudeGeometry(s, { depth: .1, bevelEnabled: true, bevelSize: .035, bevelThickness: .05, bevelSegments: 5, curveSegments: 16 }); g.translate(0, 0, -.05); k.add(g, silver);
    k.add(rbox(.46, .19, .03, .014), navy, [0, .06, .098]); for (const x of [-1, 1]) k.add(rbox(.2, .055, .1, .025), blue, [x * .27, .235, -.01]).add(cyl(.135, .135, .03), deep, [x * .3, .03, .1], Z);
    k.add(rbox(.2, .068, .06, .015), pearl, [-.3, .03, .13]).add(rbox(.068, .2, .06, .015), pearl, [-.3, .03, .13]);
    for (const [x, y, m] of [[.062, 0, gold], [-.062, 0, blue], [0, .062, blue], [0, -.062, gold]]) k.add(cyl(.036, .036, .06, 24), m, [.3 + x, .03 + y, .125], Z);
    for (const x of [-.055, .055]) k.add(rbox(.075, .028, .03, .012), silver, [x, .03, .115], [0, 0, .4]);
    k.add(ball(.02, 12), glow, [0, .115, .112]); k.add(rbox(.1, .3, .06, .02), steel, [0, -.27, -.02]).add(rbox(.5, .08, .3, .03), deep, [0, -.44, 0]).add(rbox(.505, .014, .305, .006), gold, [0, -.425, 0]); return k.done();
  };
  // an envelope sealed with a gold padlock
  const contact = () => {
    const k = kit(); k.add(rbox(.98, .66, .11, .045), silver, [0, 0, 0]);
    k.add(solid([[-.43, -.275], [.43, -.275], [.06, .06], [-.06, .06]], .012, .012), pearl, [0, 0, .06]);
    k.add(solid([[-.45, .295], [.45, .295], [.05, -.045], [-.05, -.045]], .02, .014), navy, [0, 0, .078]);
    k.add(solid([[-.33, .262], [.33, .262], [0, -.012]], .008, .006), blue, [0, 0, .102]);
    k.add(rbox(.29, .23, .12, .045), gold, [0, -.1, .16]).add(ring(.09, .026, PI), silver, [0, .045, .16]); for (const x of [-.09, .09]) k.add(cyl(.026, .026, .07, 16), silver, [x, .02, .16]);
    k.add(cyl(.032, .032, .02, 20), deep, [0, -.08, .218], Z).add(rbox(.024, .075, .02, .006), deep, [0, -.12, .218]); k.add(rbox(.66, .1, .3, .03), deep, [0, -.35, 0]).add(rbox(.665, .014, .305, .006), gold, [0, -.33, 0]); return k.done();
  };
  // a graduation cap on a rolled diploma
  const background = () => {
    const k = kit(), tilt = [.42, 0, 0];
    const cap = [[rbox(.7, .05, .7, .018), navy, [0, .06, 0], [0, PI / 4, 0]], [cyl(.27, .25, .2), navy, [0, -.06, 0]], [cyl(.273, .262, .04), gold, [0, -.14, 0]], [cyl(.04, .04, .03, 20), gold, [0, .095, 0]], [rbox(.4, .014, .022, .006), gold, [.2, .092, .05], [0, -.25, 0]], [cyl(.012, .012, .24, 10), gold, [.395, -.03, .1]], [cyl(.022, .042, .13, 16), gold, [.395, -.2, .1]], [ball(.03, 14), gold, [.395, -.13, .1]]];
    const R = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...tilt)).setPosition(0, .07, 0), m = new THREE.Matrix4(), q = new THREE.Quaternion();
    for (const [g, mt, p, r = [0, 0, 0]] of cap) { g.applyMatrix4(m.compose(new THREE.Vector3(...p), q.setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(1, 1, 1))).applyMatrix4(R); k.add(g, mt); }
    const y = -.33, a = PI / 2 - .12; k.add(cyl(.105, .105, .78), pearl, [0, y, .1], [0, 0, a]);
    for (const x of [-1, 1]) k.add(ring(.06, .013), steel, [x * .39, y + x * .047, .1], [0, PI / 2, 0]).add(ring(.095, .014), silver, [x * .385, y + x * .047, .1], [0, PI / 2, 0]);
    k.add(cyl(.113, .113, .1), blue, [0, y, .1], [0, 0, a]).add(cyl(.062, .062, .03, 28), gold, [0, y, .215], Z); return k.done();
  };
  // a gold medal with a star
  const credentials = () => {
    const k = kit(), star = []; for (let i = 0; i < 10; i++) { const a = PI / 2 + i * PI / 5, r = i % 2 ? .072 : .165; star.push([Math.cos(a) * r, Math.sin(a) * r]); }
    k.add(rbox(.17, .5, .03, .01), blue, [-.13, .3, -.03], [0, 0, .42]).add(rbox(.17, .5, .03, .01), navy, [.13, .3, -.01], [0, 0, -.42]).add(rbox(.045, .5, .034, .01), pearl, [-.13, .3, -.03], [0, 0, .42]).add(rbox(.045, .5, .034, .01), pearl, [.13, .3, -.01], [0, 0, -.42]);
    k.add(rbox(.2, .07, .07, .025), silver, [0, .13, 0]);
    k.add(cyl(.33, .33, .075, 64), gold, [0, -.18, 0], Z).add(ring(.31, .038), gold, [0, -.18, .035]).add(cyl(.262, .262, .02, 48), deep, [0, -.18, .036], Z).add(ring(.258, .01), silver, [0, -.18, .05]).add(solid(star, .04, .014), gold, [0, -.185, .07]); k.add(rbox(.46, .1, .28, .03), deep, [0, -.54, 0]).add(rbox(.465, .014, .285, .006), silver, [0, -.52, 0]); return k.done();
  };
  // the crown: curved gold peaks, blue stones and pearls
  const beyond = () => {
    const k = kit(), n = 7, R = .4, wall = (r, m) => {
      const g = new THREE.CylinderGeometry(r, r, 1, n * 20, 8, true), p = g.attributes.position;
      for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getX(i), p.getZ(i)), v = p.getY(i) + .5, c = Math.abs(Math.cos(a * n / 2)), front = .5 + .5 * Math.cos(a), top = .15 + Math.pow(c, 2.6) * (.26 + .12 * front), y = v * top, f = 1 + y * .42; p.setXYZ(i, Math.sin(a) * r * f, y - .22, Math.cos(a) * r * f); }
      g.computeVertexNormals(); k.add(g, m);
    };
    wall(R, gold); wall(R - .022, goldIn);
    k.add(rbox(.86, .15, .78, .072), navy, [0, -.315, 0]); for (const x of [-1, 1]) for (const z of [-1, 1]) k.add(ball(.032, 12), gold, [x * .41, -.315, z * .37]);     // a cushion
    k.add(ring(R + .004, .034), gold, [0, -.215, 0], Z).add(ring(R * 1.045, .02), gold, [0, -.105, 0], Z).add(cyl(R - .03, R - .03, .02, 40), deep, [0, -.2, 0]);
    for (let i = 0; i < n; i++) { const a = i / n * PI * 2, front = .5 + .5 * Math.cos(a), top = .15 + .26 + .12 * front, r = R * (1 + top * .42), b = a + PI / n, at = (r, y, a) => [Math.sin(a) * r, y, Math.cos(a) * r];
      k.add(ball(i ? .038 : .052, 16), i ? pearl : gold, at(r, top - .2, a)).add(new THREE.OctahedronGeometry(i ? .052 : .075, i ? 0 : 1), blue, at(R * 1.1 + .01, i ? .02 : .06, a), [0, a, 0], [.8, 1.25, .5]).add(ball(.026, 12), pearl, at(R + .035, -.16, b)).add(new THREE.OctahedronGeometry(.036, 0), glow, at(R + .035, -.16, a), [0, a, 0], [1, 1, .6]); }
    return k.done();
  };
  // resting angle of each object, picked to show its best side: [x, y, z] turn
  return {
    mats,
    projects: [projects(), [.06, -.36, 0]], contact: [contact(), [0, -.34, 0]], research: [research(), [.06, .4, 0]], background: [background(), [.06, -.24, 0]], about: [about(), [0, .34, 0]],
    credentials: [credentials(), [0, -.34, 0]], playground: [playground(), [0, .32, 0]], beyond: [beyond(), [.1, -.2, 0]]
  };
}
