// The SaltTech robot model and its small helpers, shared by salt3d.src.js (the demos) and packet3d.src.js (Packet Mode).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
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
export { V, PW, PD, mat, mesh, box, cylZ, wire, robot };
