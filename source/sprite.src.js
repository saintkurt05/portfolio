// Draws the picture of the eight objects (img/room-objects.webp) that shows before the 3D loads or where it can't run.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { makeIcons } from './icons3d.src.js';
window.makeSprite = photo => new Promise(ok => {
  const S = 176, names = ['projects', 'contact', 'research', 'background', 'about', 'credentials', 'playground', 'beyond'], r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setSize(S * 2, S * 2, false); r.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(14, 1, .1, 50), pm = new THREE.PMREMGenerator(r); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .45; const key = new THREE.DirectionalLight('#fff', 1.5); key.position.set(-3, 7, 9); scene.add(key, new THREE.HemisphereLight('#dbe8f7', '#0b1018', .9));
  const out = document.createElement('canvas'); out.width = S * 8; out.height = S; const x = out.getContext('2d'); x.imageSmoothingQuality = 'high';
  const icons = makeIcons(scene.environment, { photo, onReady: () => { names.forEach((n, i) => { const [o, rot] = icons[n]; o.rotation.set(...rot); scene.add(o); o.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(o, true), k = Math.min(.89 / (b.max.y - b.min.y), .99 / (b.max.x - b.min.x)); o.scale.setScalar(k); o.position.y = -.43 - b.min.y * k; cam.position.z = .5 / Math.tan(7 * Math.PI / 180); r.render(scene, cam); x.drawImage(r.domElement, i * S, 0, S, S); scene.remove(o); }); ok(out.toDataURL('image/webp', .86)); } });
});
