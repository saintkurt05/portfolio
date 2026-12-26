// Draws img/hero-robot.webp, the SaltTech robot that crosses the front page (hero.js). It uses the same model as the demos.
// The site only loads the finished picture: the whole robot, then eight turns of its brush in a row to the right.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { robot } from './salt-robot.src.js';
window.draw = () => {
  const W = 760, H = 520, N = 8, r = new THREE.WebGLRenderer({antialias:true, alpha:true, preserveDrawingBuffer:true}); r.setPixelRatio(1); r.setSize(W * 2, H * 2, false); r.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene(), pm = new THREE.PMREMGenerator(r); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .55;
  const key = new THREE.DirectionalLight('#fff', 2); key.position.set(3, 7, 3); scene.add(key, new THREE.HemisphereLight('#dbe8f7', '#0b1018', 1));
  const {bot, brush, waves, pile} = robot(); waves.forEach(w => w.visible = false); pile.visible = false; scene.add(bot);
  const k = 2.3, cam = new THREE.OrthographicCamera(-k / 2, k / 2, k * H / W / 2, -k * H / W / 2, .1, 50); cam.position.set(.04, 9, 4.2); cam.lookAt(.04, .2, 0);
  const x0 = 560, bw = W - x0, out = document.createElement('canvas'); out.width = W + bw * N; out.height = H; const x = out.getContext('2d'); x.imageSmoothingQuality = 'high';
  for (let i = 0; i < N; i++) { brush.rotation.z = -Math.PI * i / N; r.render(scene, cam); if (!i) x.drawImage(r.domElement, 0, 0, W, H); x.drawImage(r.domElement, x0 * 2, 0, bw * 2, H * 2, W + bw * i, 0, bw, H); }
  return out.toDataURL('image/webp', .84);
};
