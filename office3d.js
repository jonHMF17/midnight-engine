// Victor Crane's office, Soho — set for Case 1
import * as THREE from './three.module.js';
export const RW = 540, RH = 960;
export const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(RW, RH);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
renderer.outputColorSpace = THREE.SRGBColorSpace;
export const scene = new THREE.Scene();
scene.background = new THREE.Color('#0f0c24');
scene.fog = new THREE.FogExp2('#1c1640', 0.05);
export const cam = new THREE.PerspectiveCamera(56, RW / RH, 0.1, 200);

const tex = (w, h, fn, rx = 1, ry = 1) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const mat = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.8, metalness: 0 }, o));
const box = (w, h, d, m, x, y, z, cast = true) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = cast; b.receiveShadow = true; scene.add(b); return b; };
const cyl = (rt, rb, h, m, x, y, z, seg = 20, parent = scene) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m); c.position.set(x, y, z); c.castShadow = true; c.receiveShadow = true; parent.add(c); return c; };
const plane = (w, h, t, x, y, z, basic = false) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), basic ? new THREE.MeshBasicMaterial({ map: t, toneMapped: false }) : mat('#fff', { map: t, roughness: 0.7 })); p.position.set(x, y, z); scene.add(p); return p; };

// floor: worn oak boards + rug
const floorT = tex(512, 512, (g, w, h) => { g.fillStyle = '#4a2e1c'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 40) { g.fillStyle = (y / 40) % 2 ? '#52331f' : '#442a19'; g.fillRect(0, y, w, 38); g.fillStyle = '#2e1c10'; g.fillRect(((y * 37) % 300) + 60, y, 3, 38); } }, 4, 4);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 16), mat('#fff', { map: floorT, roughness: 0.5, metalness: 0.05 }));
floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, 2); floor.receiveShadow = true; scene.add(floor);
const rugT = tex(256, 160, (g, w, h) => { g.fillStyle = '#5a1420'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e8b65a'; g.lineWidth = 6; g.strokeRect(14, 14, w - 28, h - 28); g.lineWidth = 2; g.strokeRect(28, 28, w - 56, h - 56); g.fillStyle = '#7a2230'; g.beginPath(); g.ellipse(w / 2, h / 2, 60, 34, 0, 0, 7); g.fill(); });
const rug = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.6), mat('#fff', { map: rugT, roughness: 1 })); rug.rotation.x = -Math.PI / 2; rug.position.set(0.3, 0.005, -0.2); rug.receiveShadow = true; scene.add(rug);

// walls: deep teal-navy striped paper
const wallT = tex(256, 256, (g, w, h) => { g.fillStyle = '#16213f'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { g.fillStyle = '#1b2850'; g.fillRect(x, 0, 14, h); g.fillStyle = 'rgba(232,182,90,.10)'; g.fillRect(x + 15, 0, 2, h); } }, 7, 3);
box(20, 6, 0.2, mat('#fff', { map: wallT }), 0, 3, -3.2, false);
box(0.2, 6, 12, mat('#131b36'), -5.5, 3, 2, false);
box(0.2, 6, 12, mat('#131b36'), 4.2, 3, 2, false);
box(20, 1.0, 0.12, mat('#2a170d', { roughness: 0.5 }), 0, 0.5, -3.08, false);
box(20, 0.1, 0.16, mat('#3a2213', { roughness: 0.5 }), 0, 1.02, -3.06, false);

// window with Soho night (back wall, left)
const nightT = tex(1024, 1024, (g, w, h) => {
  const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#0c0826'); sky.addColorStop(0.7, '#2e1a5e'); sky.addColorStop(1, '#4b2a80'); g.fillStyle = sky; g.fillRect(0, 0, w, h);
  g.fillStyle = '#ffe9a8'; g.shadowColor = '#ffd36a'; g.shadowBlur = 50; g.beginPath(); g.arc(760, 170, 60, 0, 7); g.fill(); g.shadowBlur = 0; g.fillStyle = '#140c34'; g.beginPath(); g.arc(790, 152, 54, 0, 7); g.fill();
  // terrace across the street with a café sign
  g.fillStyle = '#0b0720'; g.fillRect(0, 430, w, h - 430);
  for (let i = 0; i < 6; i++) { const x = 40 + i * 170; for (let r = 0; r < 3; r++) { const lit = (i * 3 + r) % 4 !== 1; g.fillStyle = lit ? '#ffc45a' : '#1d1440'; g.fillRect(x, 480 + r * 150, 80, 100); g.fillStyle = '#0b0720'; g.fillRect(x + 38, 480 + r * 150, 4, 100); } }
  g.fillStyle = '#e8b65a'; g.font = 'bold 64px serif'; g.textAlign = 'center'; g.shadowColor = '#ffb84a'; g.shadowBlur = 24; g.fillText('CAFÉ  ROMA', w / 2, 455); g.shadowBlur = 0;
  g.globalAlpha = 0.28; g.fillStyle = '#9b6bff'; for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse((k * 210) % w, 760 + (k % 3) * 60, 260, 50, 0, 0, 7); g.fill(); }
});
plane(2.2, 2.9, nightT, -2.6, 2.55, -3.08, true);
const frameM = mat('#1a0f0a', { roughness: 0.5 });
box(0.12, 3.1, 0.14, frameM, -3.72, 2.55, -3.0); box(0.12, 3.1, 0.14, frameM, -1.48, 2.55, -3.0); box(2.36, 0.12, 0.14, frameM, -2.6, 4.06, -3.0); box(2.36, 0.16, 0.24, frameM, -2.6, 1.04, -2.94);
box(0.05, 2.9, 0.05, frameM, -2.6, 2.55, -2.98); box(2.2, 0.05, 0.05, frameM, -2.6, 2.9, -2.98);
const moonLight = new THREE.DirectionalLight('#8f7bff', 0.8); moonLight.position.set(-6, 6, -1); moonLight.target.position.set(0, 0, 0); scene.add(moonLight); scene.add(moonLight.target);

// coat stand + floor lamp beside the window
const darkWood = mat('#2b170c', { roughness: 0.45 });
export const stand = new THREE.Group(); stand.position.set(-1.05, 0, -2.45); scene.add(stand);
cyl(0.035, 0.045, 1.9, darkWood, 0, 0.95, 0, 12, stand); cyl(0.26, 0.3, 0.05, darkWood, 0, 0.03, 0, 20, stand);
for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; const k = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.24, 6), darkWood); k.position.set(Math.cos(a) * 0.09, 1.78, Math.sin(a) * 0.09); k.rotation.set(Math.sin(a) * 0.7, 0, -Math.cos(a) * 0.7); stand.add(k); }
// the red top hat (toggled per scene)
const redM = mat('#b3122a', { roughness: 0.55, emissive: '#3a0610', emissiveIntensity: 0.4 });
export const hat = new THREE.Group(); hat.position.set(0, 1.92, 0); stand.add(hat);
cyl(0.25, 0.25, 0.02, redM, 0, 0, 0, 28, hat); cyl(0.15, 0.16, 0.32, redM, 0, 0.17, 0, 28, hat); cyl(0.162, 0.162, 0.05, mat('#2a0408'), 0, 0.05, 0, 28, hat);
hat.visible = false;
const lampPole = cyl(0.02, 0.02, 2.0, mat('#c9a04a', { metalness: 0.8, roughness: 0.3 }), -0.55, 1.0, -2.6, 8);
const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, 0.28, 24, 1, true), mat('#f1d9a0', { side: THREE.DoubleSide, emissive: '#ffcf7a', emissiveIntensity: 0.9 })); shade.position.set(-0.55, 2.05, -2.6); scene.add(shade);
export const standLamp = new THREE.PointLight('#ffcf8a', 5, 5, 1.6); standLamp.position.set(-0.6, 1.95, -2.5); standLamp.castShadow = true; scene.add(standLamp);

// desk with green banker's lamp, two cups, the watch, papers
const deskM = mat('#3d200f', { roughness: 0.4, metalness: 0.1 });
box(2.4, 0.08, 1.1, deskM, 1.0, 0.92, -1.6); box(0.7, 0.86, 1.0, deskM, 0.0, 0.45, -1.6); box(0.7, 0.86, 1.0, deskM, 2.0, 0.45, -1.6);
box(2.4, 0.02, 1.1, mat('#173a2a', { roughness: 0.9 }), 1.0, 0.965, -1.6, false);
const brass = mat('#e8b65a', { roughness: 0.25, metalness: 0.9, emissive: '#5a3a10', emissiveIntensity: 0.3 });
cyl(0.1, 0.12, 0.03, brass, 1.85, 0.99, -1.85); cyl(0.015, 0.015, 0.3, brass, 1.85, 1.14, -1.85, 8);
const bankShade = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.36, 20, 1, false, 0, Math.PI), mat('#1f7a4a', { emissive: '#0f5a30', emissiveIntensity: 0.6, roughness: 0.3, side: THREE.DoubleSide })); bankShade.rotation.z = Math.PI / 2; bankShade.position.set(1.85, 1.3, -1.8); scene.add(bankShade);
export const deskLamp = new THREE.PointLight('#ffe0a0', 5, 4, 1.6); deskLamp.position.set(1.85, 1.2, -1.6); deskLamp.castShadow = true; scene.add(deskLamp);
const china = mat('#f4efe4', { roughness: 0.3 });
cyl(0.06, 0.05, 0.08, china, 0.9, 1.01, -1.35, 16); cyl(0.1, 0.1, 0.012, china, 0.9, 0.975, -1.35, 20);
const tea = cyl(0.055, 0.055, 0.01, mat('#6b3a12', { roughness: 0.2 }), 0.9, 1.045, -1.35, 16);
// the watch, glowing
export const watch = new THREE.Group(); watch.position.set(0.45, 0.99, -1.3); scene.add(watch);
cyl(0.075, 0.075, 0.02, brass, 0, 0, 0, 24, watch);
const faceT = tex(128, 128, (g, w) => { g.fillStyle = '#fbf3df'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.strokeStyle = '#3a2410'; g.lineWidth = 4; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.beginPath(); g.moveTo(64 + Math.sin(a) * 48, 64 - Math.cos(a) * 48); g.lineTo(64 + Math.sin(a) * 56, 64 - Math.cos(a) * 56); g.stroke(); } g.lineWidth = 6; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 20); g.stroke(); g.lineWidth = 4; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 12); g.stroke(); });
const face = new THREE.Mesh(new THREE.CircleGeometry(0.068, 24), new THREE.MeshBasicMaterial({ map: faceT })); face.rotation.x = -Math.PI / 2; face.position.y = 0.012; watch.add(face);
const watchGlow = new THREE.PointLight('#ffc45a', 1.6, 1.2, 1.5); watchGlow.position.set(0.45, 1.15, -1.3); scene.add(watchGlow);
const paperM = mat('#efe6d2', { roughness: 0.95 });
[[1.35, -1.45, 0.3], [1.45, -1.5, -0.2], [0.2, -1.8, 0.1]].forEach(([x, z, r]) => { const p = box(0.34, 0.006, 0.46, paperM, x, 0.975, z, false); p.rotation.y = r; });
// leather chair behind the desk
const leather = mat('#4a1a14', { roughness: 0.55 });
box(0.7, 0.12, 0.6, leather, 1.0, 0.55, -2.35); box(0.7, 0.9, 0.14, leather, 1.0, 1.05, -2.66);

// bookshelf on the right + cupboard
const shelfM = mat('#3a2010', { roughness: 0.5 });
box(1.4, 2.8, 0.4, shelfM, 3.2, 1.4, -2.9);
const bookCols = ['#7a2230', '#1f4a7a', '#e8b65a', '#2f6a4a', '#5a3a8a', '#b35a2a', '#d8cfb8'];
for (let r = 0; r < 4; r++) { box(1.32, 0.04, 0.36, shelfM, 3.2, 0.3 + r * 0.65, -2.85, false); for (let i = 0; i < 9; i++) { const hgt = 0.38 + ((i * 7 + r * 5) % 4) * 0.05; box(0.11, hgt, 0.26, mat(bookCols[(i + r * 2) % bookCols.length], { roughness: 0.7 }), 2.6 + i * 0.14, 0.32 + r * 0.65 + hgt / 2, -2.82, false); } }
box(0.9, 1.9, 0.5, mat('#2e1a0d', { roughness: 0.5 }), 2.35, 0.95, -2.85); box(0.02, 1.7, 0.02, brass, 2.35, 0.95, -2.59, false);

// book poster on the back wall: THE RED HAT FILES
const posterT = tex(360, 520, (g, w, h) => {
  const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#1a0f2a'); bg.addColorStop(1, '#0a0614'); g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#e8b65a'; g.lineWidth = 6; g.strokeRect(12, 12, w - 24, h - 24);
  g.fillStyle = '#e8b65a'; g.font = 'bold 44px serif'; g.textAlign = 'center'; g.fillText('THE RED HAT', w / 2, 80); g.fillText('FILES', w / 2, 128);
  g.fillStyle = '#c9b8e8'; g.beginPath(); g.ellipse(w / 2, 300, 62, 70, 0, 0, 7); g.fill();
  g.fillStyle = '#0a0614'; g.fillRect(w / 2 - 70, 380, 140, 100); g.fillStyle = '#b3122a'; g.fillRect(w / 2 - 52, 150, 104, 110); g.fillRect(w / 2 - 92, 250, 184, 18);
  g.fillStyle = '#fff6e4'; g.font = 'bold 26px sans-serif'; g.fillText('SIMON HALE', w / 2, 470); g.font = '18px sans-serif'; g.fillStyle = '#c9b8e8'; g.fillText('The true story', w / 2, 496);
});
plane(0.72, 1.04, posterT, 0.9, 2.65, -3.08);
const posterSpot = new THREE.SpotLight('#ffe2a8', 6, 4, 0.4, 0.6, 1.5); posterSpot.position.set(0.9, 3.9, -2.2); posterSpot.target.position.set(0.9, 2.6, -3.1); scene.add(posterSpot); scene.add(posterSpot.target);
// framed photo of the old team
const photoT = tex(200, 150, (g, w, h) => { g.fillStyle = '#c9b48a'; g.fillRect(0, 0, w, h); g.fillStyle = '#5a4a32'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(50 + i * 50, 60, 16, 0, 7); g.fill(); g.fillRect(34 + i * 50, 78, 32, 60); } });
plane(0.5, 0.38, photoT, 2.2, 2.6, -3.08);

scene.add(new THREE.HemisphereLight('#6a5bd0', '#2a140a', 0.85));
const keySpot = new THREE.SpotLight('#ffc89a', 18, 10, 0.75, 0.6, 1.5); keySpot.position.set(1.2, 3.8, 2.6); keySpot.target.position.set(0.2, 0.8, -1.2); scene.add(keySpot); scene.add(keySpot.target);
export const lamps = [standLamp, deskLamp];
export function proj(x, y, z) { const v = new THREE.Vector3(x, y, z).project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920, v.z]; }
