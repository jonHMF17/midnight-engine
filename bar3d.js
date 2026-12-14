import * as THREE from './three.module.js';
export const RW = 540, RH = 960;
export const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(RW, RH);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
renderer.outputColorSpace = THREE.SRGBColorSpace;
export const scene = new THREE.Scene();
scene.background = new THREE.Color('#150c2b');
scene.fog = new THREE.FogExp2('#2a1650', 0.055);
export const cam = new THREE.PerspectiveCamera(56, RW / RH, 0.1, 200);

const tex = (w, h, fn, rx = 1, ry = 1) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const mat = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.8, metalness: 0 }, o));
const box = (w, h, d, m, x, y, z, cast = true) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = cast; b.receiveShadow = true; scene.add(b); return b; };
const cyl = (rt, rb, h, m, x, y, z, seg = 20) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m); c.position.set(x, y, z); c.castShadow = true; c.receiveShadow = true; scene.add(c); return c; };

// floor: dark herringbone wood
const floorT = tex(512, 512, (g, w, h) => { g.fillStyle = '#3a2318'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) for (let x = 0; x < w; x += 128) { g.fillStyle = ((x + y) / 32) % 2 ? '#43291c' : '#2f1c13'; g.fillRect(x + (y / 32 % 2) * 64, y, 124, 30); } }, 4, 4);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 16), mat('#fff', { map: floorT, roughness: 0.45, metalness: 0.1 }));
floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, 2); floor.receiveShadow = true; scene.add(floor);

// back wall: deep purple damask
const wallT = tex(256, 256, (g, w, h) => { g.fillStyle = '#2c1648'; g.fillRect(0, 0, w, h); g.fillStyle = '#371c5a'; for (let y = 0; y < h; y += 64) for (let x = 0; x < w; x += 64) { g.beginPath(); g.ellipse(x + 32 + (y / 64 % 2) * 32, y + 32, 12, 22, 0, 0, 7); g.fill(); } }, 6, 3);
box(20, 6, 0.2, mat('#fff', { map: wallT }), 0, 3, -3.2, false);
box(0.2, 6, 12, mat('#2a1444'), -5.5, 3, 2, false);
// wainscot
box(20, 1.1, 0.12, mat('#24130e', { roughness: 0.5 }), 0, 0.55, -3.08, false);

// back bar shelves with glowing bottles + mirror
box(5.4, 2.2, 0.05, mat('#0e0a18', { roughness: 0.08, metalness: 0.9 }), 0.2, 2.75, -3.05, false); // mirror
const shelfM = mat('#5a3418', { roughness: 0.4 });
const bottleCols = ['#e8b65a', '#7a3cff', '#3fd0a8', '#ff5a6a', '#f4e6c8', '#c9822a', '#9b6bff'];
for (let r = 0; r < 3; r++) {
  box(5.4, 0.06, 0.4, shelfM, 0.2, 1.85 + r * 0.72, -2.85, false);
  for (let i = 0; i < 13; i++) {
    const col = bottleCols[(i * 3 + r) % bottleCols.length];
    const bm = mat(col, { emissive: col, emissiveIntensity: 0.55, roughness: 0.15, transparent: true, opacity: 0.9 });
    const hgt = 0.34 + ((i * 7 + r * 3) % 5) * 0.05;
    cyl(0.07, 0.08, hgt, bm, -2.3 + i * 0.4, 1.88 + r * 0.72 + hgt / 2, -2.82, 12);
    cyl(0.025, 0.03, 0.12, bm, -2.3 + i * 0.4, 1.88 + r * 0.72 + hgt + 0.06, -2.82, 8);
  }
}
// bar counter
const barWood = mat('#3b1f12', { roughness: 0.35, metalness: 0.15 });
box(6.4, 1.15, 0.9, barWood, 0.2, 0.575, -1.1);
box(6.6, 0.08, 1.05, mat('#1c0f0a', { roughness: 0.15, metalness: 0.3 }), 0.2, 1.19, -1.1);
const brass = mat('#e8b65a', { roughness: 0.25, metalness: 0.9, emissive: '#5a3a10', emissiveIntensity: 0.3 });
const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 6.4, 12), brass); rail.rotation.z = Math.PI / 2; rail.position.set(0.2, 0.25, -0.6); scene.add(rail);
// glass case on bar (the Midnight Watch)
const caseG = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.36, 0.36), new THREE.MeshPhysicalMaterial({ color: '#cfe6ff', roughness: 0.05, transmission: 0.9, transparent: true, opacity: 0.35 }));
caseG.position.set(-1.9, 1.42, -1.1); scene.add(caseG);
box(0.56, 0.05, 0.42, brass, -1.9, 1.25, -1.1, false);
box(0.3, 0.07, 0.22, mat('#6a0f22', { roughness: 0.9 }), -1.9, 1.31, -1.1, false);
const plaqueT = tex(256, 64, (g, w, h) => { g.fillStyle = '#e8b65a'; g.fillRect(0, 0, w, h); g.fillStyle = '#3a2410'; g.font = 'bold 22px serif'; g.textAlign = 'center'; g.fillText('THE MIDNIGHT WATCH', w / 2, 40); });
const plaque = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.1), mat('#fff', { map: plaqueT, metalness: 0.6, roughness: 0.3 })); plaque.position.set(-1.9, 1.2, -0.64); scene.add(plaque);
const caseSpot = new THREE.SpotLight('#ffe2a8', 14, 4, 0.35, 0.5, 1.5); caseSpot.position.set(-1.9, 3.0, -0.6); caseSpot.target.position.set(-1.9, 1.3, -1.1); scene.add(caseSpot); scene.add(caseSpot.target);

// stools
for (let i = 0; i < 4; i++) { const x = -1.5 + i * 1.15; cyl(0.24, 0.24, 0.08, mat('#7a1f2e', { roughness: 0.6 }), x, 0.78, -0.2); cyl(0.03, 0.03, 0.75, brass, x, 0.38, -0.2, 8); cyl(0.2, 0.22, 0.03, brass, x, 0.02, -0.2); }

// side window with London night
const londonT = tex(1024, 768, (g, w, h) => {
  const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#120a2e'); sky.addColorStop(0.6, '#3b1d6e'); sky.addColorStop(1, '#5a2c8c'); g.fillStyle = sky; g.fillRect(0, 0, w, h);
  g.fillStyle = '#ffe9a8'; g.shadowColor = '#ffd36a'; g.shadowBlur = 40; g.beginPath(); g.arc(720, 170, 70, 0, 7); g.fill(); g.shadowBlur = 0; g.fillStyle = '#1a0f38'; g.beginPath(); g.arc(752, 150, 62, 0, 7); g.fill();
  g.fillStyle = '#0c0820';
  // big ben
  g.fillRect(500, 300, 70, 470); g.beginPath(); g.moveTo(492, 300); g.lineTo(535, 200); g.lineTo(578, 300); g.fill(); g.fillStyle = '#ffd36a'; g.beginPath(); g.arc(535, 345, 22, 0, 7); g.fill(); g.fillStyle = '#0c0820'; g.fillRect(533, 328, 4, 18);
  for (let i = 0; i < 12; i++) { const x = i * 90 - 20, hh = 120 + (i * 53) % 120; g.fillStyle = '#0c0820'; g.fillRect(x, h - hh, 86, hh); g.fillRect(x + 20, h - hh - 40, 14, 40); g.fillRect(x + 50, h - hh - 30, 12, 30); if (i % 3 === 1) { g.fillStyle = '#ffc45a'; g.fillRect(x + 30, h - hh + 30, 22, 30); } }
  g.globalAlpha = 0.35; g.fillStyle = '#9b6bff'; for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse((k * 210) % w, 560 + (k % 3) * 40, 220, 40, 0, 0, 7); g.fill(); }
});
const win = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.4), new THREE.MeshBasicMaterial({ map: londonT, toneMapped: false }));
win.position.set(-4.15, 2.75, -3.08); win.scale.set(0.75,0.85,1); scene.add(win);
const frameM = mat('#1a0f0a', { roughness: 0.5 });
box(0.12, 3.0, 0.12, frameM, -5.13, 2.75, -3.0); box(0.12, 3.0, 0.12, frameM, -3.17, 2.75, -3.0); box(2.1, 0.12, 0.12, frameM, -4.15, 4.2, -3.0); box(2.1, 0.12, 0.12, frameM, -4.15, 1.3, -3.0); box(0.06, 2.9, 0.06, frameM, -4.15, 2.75, -2.98); box(2.0, 0.06, 0.06, frameM, -4.15, 2.9, -2.98);
const moonLight = new THREE.DirectionalLight('#9b7bff', 0.9); moonLight.position.set(-9, 6, 1); moonLight.target.position.set(0, 0, 0); scene.add(moonLight); scene.add(moonLight.target);

// pendant lamps
export const lamps = [];
for (let i = 0; i < 3; i++) {
  const x = -1.4 + i * 1.6;
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.32, 28, 1, true), mat('#e8b65a', { side: THREE.DoubleSide, metalness: 0.8, roughness: 0.3, emissive: '#ffb84a', emissiveIntensity: 0.6 }));
  shade.position.set(x, 3.3, -0.9); scene.add(shade);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 8), new THREE.MeshBasicMaterial({ color: '#fff1c4' })); bulb.position.set(x, 3.16, -0.9); scene.add(bulb);
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 2.4, 6), mat('#111')); cord.position.set(x, 4.65, -0.9); scene.add(cord);
  const L = new THREE.PointLight('#ffb870', 6, 7, 1.7); L.position.set(x, 3.05, -0.9); L.castShadow = i === 1; scene.add(L); lamps.push(L);
}
scene.add(new THREE.HemisphereLight('#7a5bd0', '#2a140a', 0.9));
const barSpot = new THREE.SpotLight('#ffc27a', 22, 10, 0.7, 0.6, 1.5); barSpot.position.set(1.5, 3.6, 2.5); barSpot.target.position.set(0, 0.8, -1.1); scene.add(barSpot); scene.add(barSpot.target);
const bottleGlow = new THREE.PointLight('#9b6bff', 2.5, 6, 1.5); bottleGlow.position.set(0.2, 2.6, -2.3); scene.add(bottleGlow);

export function render3d(t) {
  const k = Math.min(1, t / 6);
  cam.position.set(1.0 - 0.3 * k, 1.8, 5.0 - 0.7 * k);
  cam.lookAt(-0.6, 1.6, -1.2);
  lamps.forEach((L, i) => { L.intensity = 6 + Math.sin(t * 7 + i * 2) * 0.25 + (Math.sin(t * 23 + i) > 0.97 ? -1.5 : 0); });
  renderer.render(scene, cam);
  return renderer.domElement;
}
// project a world point to output px (1080x1920)
export function proj(x, y, z) { const v = new THREE.Vector3(x, y, z).project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920, v.z]; }
