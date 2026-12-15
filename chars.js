// Bonequinhos 2D no estilo Will (cabeção redondo, corpo pílula, membros palito, contorno escuro)
export const INK = '#2a1d16';
export const GEMMA = { name: 'gemma', skin: ['#fbdcc0', '#eab894'], hair: '#a4472b', hair2: '#7a2f1b', style: 'bun', clip: '#f4c430', top: ['#2f4475', '#24345a', '#1a2644'], topInk: '#18223d', heart: '#ff5fa2', strings: true, w: 1.0, lace: '#ff5fa2' };
export const PRIYA = { name: 'priya', skin: ['#d39a6f', '#a96b45'], hair: '#21161a', hair2: '#3b2a30', style: 'long', top: ['#f6bf4a', '#e8a530', '#cc8a1c'], topInk: '#a86c12', heart: null, w: 0.8, lace: '#7b4dff', earring: '#ffd23f' };
export const NELL = { name: 'nell', skin: ['#f6d9c4', '#e2b399'], hair: '#7a2e1f', hair2: '#4e1a12', style: 'bun', clip: '#e8b65a', top: ['#4a4652', '#35323d', '#24222b'], topInk: '#17151c', heart: null, w: 0.92, lace: '#e8b65a', coat: true, shoe: '#1c1a20' };
export const OSCAR = { name: 'oscar', skin: ['#e9b892', '#c98c66'], hair: '#2b1c14', hair2: '#1a100b', style: 'short', top: ['#f4f1ea', '#e4dfd5', '#cfc8bb'], topInk: '#9e978a', heart: null, w: 1.18, lace: '#e8b65a', vest: '#1f1b24', beard: '#2b1c14', shoe: '#1c1a20' };
export const PRIYA_N = { name: 'priyan', skin: ['#c98d63', '#a56b44'], hair: '#1a1114', hair2: '#3b2a30', style: 'long', top: ['#3d3656', '#2f2944', '#231e35'], topInk: '#17142a', heart: null, w: 0.86, lace: '#e8b65a', glasses: true, scarf: '#e0a52c', earring: '#e8b65a', shoe: '#2a1f1a' };
export const TEDDY = { name: 'teddy', skin: ['#f8dcc4', '#e5b597'], hair: '#e9c25e', hair2: '#b98d2e', style: 'short', top: ['#f6f3ec', '#e7e2d8', '#d2cbbd'], topInk: '#9e978a', heart: null, w: 0.98, lace: '#2f8a4a', vest: '#2f8a4a', tie: '#9a1f2e', shoe: '#3a2a1a' };
export const MARGOT = { name: 'margot', skin: ['#f7dccb', '#e3b8a0'], hair: '#d9d2c4', hair2: '#a59c8a', style: 'bun', clip: '#c95a8a', top: ['#9b86c9', '#806bb0', '#655393'], topInk: '#4a3c70', heart: null, w: 1.02, lace: '#c95a8a', earring: '#f4efe4', scarf: '#c95a8a', shoe: '#3a2430' };
export const DANNY = { name: 'danny', skin: ['#f0c4a2', '#d49b78'], hair: '#3a2a1e', hair2: '#21160f', style: 'short', top: ['#4a6a4a', '#3a573c', '#2b432d'], topInk: '#1e2f20', heart: null, w: 1.14, lace: '#e8463a', beard: '#4a3626', shoe: '#f4f1ea' };
export const LUCY = { name: 'lucy', skin: ['#fde2cf', '#ecbfa2'], hair: '#8a4a2a', hair2: '#5e2e18', style: 'pony', top: ['#e8b65a', '#d49e3e', '#b8842a'], topInk: '#8a5e14', heart: null, w: 0.9, lace: '#3fd0a8', shoe: '#2a1f1a' };
export const SIMON = { name: 'simon', skin: ['#f4d3bc', '#dcac8e'], hair: '#b9b4ab', hair2: '#8a857c', style: 'short', top: ['#8a6a48', '#73563a', '#5c442c'], topInk: '#3e2c1a', heart: null, w: 1.04, lace: '#e8b65a', glasses: true, tie: '#7a1f2e', coat: true, shoe: '#1c1a20' };
export const CHLOE = { name: 'chloe', skin: ['#ffe4d2', '#f0c0a0'], hair: '#f2cf6a', hair2: '#c99a30', style: 'pony', top: ['#ff9cc4', '#ff6fa3', '#df4e88'], topInk: '#b83a6e', heart: null, w: 0.98, lace: '#3fd0a8' };

const EXPR = {
  neutral: { eyes: 'wide', brows: 'flat', mouth: 'smile' },
  shock: { eyes: 'wide', brows: 'up', mouth: 'o' },
  angry: { eyes: 'wide', brows: 'angry', mouth: 'frown' },
  laugh: { eyes: 'happy', brows: 'up', mouth: 'grin' },
  happy: { eyes: 'wide', brows: 'up', mouth: 'grin' },
  smile: { eyes: 'wide', brows: 'flat', mouth: 'smile' },
  guilty: { eyes: 'side', brows: 'worried', mouth: 'wavy' },
  curious: { eyes: 'wide', brows: 'tilt', mouth: 'small' },
  smug: { eyes: 'smug', brows: 'smug', mouth: 'smirk' },
  sad: { eyes: 'wide', brows: 'worried', mouth: 'frown' },
  excited: { eyes: 'star', brows: 'up', mouth: 'grin' },
};

export function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

export function drawPhone(g, x, y, S, rot, screen, t = 0) {
  g.save(); g.translate(x, y); g.rotate(rot);
  if (screen === 'penfree' || screen === 'notify') { g.save(); g.shadowColor = '#7dffe0'; g.shadowBlur = 0.6 * S; g.fillStyle = 'rgba(125,255,224,.35)'; rr(g, -0.3 * S, -0.46 * S, 0.6 * S, 0.92 * S, 0.12 * S); g.fill(); g.restore(); }
  g.fillStyle = '#1b1b1f'; g.strokeStyle = INK; g.lineWidth = 0.035 * S; rr(g, -0.2 * S, -0.36 * S, 0.4 * S, 0.72 * S, 0.06 * S); g.fill(); g.stroke();
  g.textAlign = 'center';
  if (screen === 'pharmacy') {
    g.fillStyle = '#f4f6f8'; rr(g, -0.17 * S, -0.32 * S, 0.34 * S, 0.62 * S, 0.04 * S); g.fill();
    g.fillStyle = '#1e5bd6'; g.fillRect(-0.17 * S, -0.3 * S, 0.34 * S, 0.1 * S); g.fillStyle = '#fff'; g.font = `800 ${0.05 * S}px Mont`; g.fillText('PHARMACY', 0, -0.235 * S);
    g.fillStyle = '#222'; g.font = `800 ${0.045 * S}px Mont`; g.fillText('NEXT ORDER', 0, -0.11 * S); g.fillStyle = '#e8463a'; g.font = `900 ${0.085 * S}px Mont`; g.fillText('£330', 0, -0.01 * S);
    g.fillStyle = '#e8463a'; rr(g, -0.13 * S, 0.06 * S, 0.26 * S, 0.08 * S, 0.02 * S); g.fill(); g.fillStyle = '#fff'; g.font = `800 ${0.04 * S}px Mont`; g.fillText('PAY NOW', 0, 0.115 * S);
  } else if (screen === 'penfree' || screen === 'notify') {
    const gr = g.createLinearGradient(0, -0.32 * S, 0, 0.3 * S); gr.addColorStop(0, '#16736b'); gr.addColorStop(1, '#0d3f44'); g.fillStyle = gr; rr(g, -0.17 * S, -0.32 * S, 0.34 * S, 0.62 * S, 0.04 * S); g.fill();
    logo(g, 0, -0.12 * S, 0.16 * S);
    g.fillStyle = '#fff'; g.font = `900 ${0.06 * S}px Mont`; g.fillText('PENFREE', 0, 0.04 * S);
    g.fillStyle = '#9ff5e0'; g.font = `800 ${0.032 * S}px Mont`; g.fillText('LIFE AFTER THE JAB', 0, 0.1 * S);
  } else if (screen === 'call') { g.fillStyle = '#10241a'; rr(g, -0.17 * S, -0.32 * S, 0.34 * S, 0.62 * S, 0.04 * S); g.fill(); g.fillStyle = '#fff'; g.font = `800 ${0.05 * S}px Mont`; g.fillText('ARTHUR', 0, -0.15 * S); g.fillStyle = '#2fd27a'; g.beginPath(); g.arc(0, 0.12 * S, (0.07 + 0.015 * Math.sin(t * 12)) * S, 0, 7); g.fill(); } else { g.fillStyle = '#20232b'; rr(g, -0.17 * S, -0.32 * S, 0.34 * S, 0.62 * S, 0.04 * S); g.fill(); }
  g.restore();
}
export function logo(g, x, y, s) {
  g.save(); g.translate(x, y);
  const gr = g.createLinearGradient(-s / 2, -s / 2, s / 2, s / 2); gr.addColorStop(0, '#5ff0c8'); gr.addColorStop(1, '#2ec4a6');
  g.fillStyle = gr; rr(g, -s / 2, -s / 2, s, s, s * 0.26); g.fill(); g.strokeStyle = INK; g.lineWidth = s * 0.06; g.stroke();
  g.fillStyle = '#fff'; g.font = `900 ${s * 0.72}px Mont`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('P', -s * 0.02, s * 0.04); g.textBaseline = 'alphabetic';
  g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(s * 0.27, -s * 0.24, s * 0.1, 0, 7); g.fill(); g.restore();
}
function drawCake(g, x, y, S) {
  g.save(); g.translate(x, y);
  g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 0.03 * S; g.beginPath(); g.ellipse(0, 0.05 * S, 0.34 * S, 0.08 * S, 0, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-0.24 * S, 0.02 * S); g.lineTo(0.24 * S, 0.02 * S); g.lineTo(0.24 * S, -0.16 * S); g.lineTo(-0.24 * S, -0.3 * S); g.closePath();
  g.fillStyle = '#f7d79a'; g.fill(); g.stroke();
  g.fillStyle = '#ff8ab5'; g.fillRect(-0.23 * S, -0.1 * S, 0.46 * S, 0.035 * S);
  g.beginPath(); g.moveTo(-0.26 * S, -0.3 * S); g.lineTo(0.26 * S, -0.16 * S); g.lineTo(0.26 * S, -0.2 * S); g.quadraticCurveTo(0, -0.36 * S, -0.26 * S, -0.36 * S); g.closePath(); g.fillStyle = '#ff9cc2'; g.fill(); g.stroke();
  g.fillStyle = '#e8263b'; g.beginPath(); g.arc(-0.02 * S, -0.33 * S, 0.06 * S, 0, 7); g.fill(); g.stroke();
  g.restore();
}
function drawPen(g, x, y, S, rot) {
  g.save(); g.translate(x, y); g.rotate(rot); g.strokeStyle = INK; g.lineWidth = 0.03 * S;
  g.fillStyle = '#f4f6f8'; rr(g, -0.06 * S, -0.42 * S, 0.12 * S, 0.7 * S, 0.05 * S); g.fill(); g.stroke();
  g.fillStyle = '#7b4dff'; rr(g, -0.065 * S, -0.48 * S, 0.13 * S, 0.12 * S, 0.04 * S); g.fill(); g.stroke();
  g.fillStyle = '#9fd3ff'; g.fillRect(-0.035 * S, -0.15 * S, 0.07 * S, 0.16 * S); g.restore();
}

// c = spec, cx, footY, S, p = pose {expr, talk, armL, armR, hold, holdSide, screen, headset, t, look, w}
export function character(g, c, cx, footY, S, p = {}) {
  const t = p.t || 0, ex = EXPR[p.expr || 'neutral'];
  const breath = Math.sin(t * 2.4 + cx) * 0.012 * S;
  const wmul = (p.w || 1) * c.w;
  const headR = 0.62 * S, headY = footY - 2.55 * S - breath * 1.5 + (p.bob || 0);
  const bw = 0.82 * S * wmul, bTop = footY - 2.1 * S - breath, bBot = footY - 0.62 * S;
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  if (!p.noShadow) { g.fillStyle = 'rgba(30,15,5,.28)'; g.beginPath(); g.ellipse(cx + 0.1 * S, footY + 0.02 * S, 0.75 * S * Math.max(1, wmul * 0.95), 0.12 * S, 0, 0, 7); g.fill(); }
  // cabelo de trás
  if (c.style === 'long') { g.fillStyle = c.hair; g.strokeStyle = INK; g.lineWidth = 0.06 * S; g.beginPath(); g.moveTo(cx - headR * 1.12, headY); g.lineTo(cx - headR * 1.2, headY + headR * 1.55); g.quadraticCurveTo(cx, headY + headR * 1.85, cx + headR * 1.2, headY + headR * 1.55); g.lineTo(cx + headR * 1.12, headY); g.arc(cx, headY, headR * 1.12, 0, Math.PI, true); g.closePath(); g.fill(); g.stroke(); }
  if (c.style === 'pony') { const sw = Math.sin(t * 3) * 0.08; g.save(); g.translate(cx + headR * 0.95, headY - headR * 0.35); g.rotate(0.5 + sw); g.fillStyle = c.hair; g.strokeStyle = INK; g.lineWidth = 0.06 * S; g.beginPath(); g.ellipse(headR * 0.55, headR * 0.15, headR * 0.6, headR * 0.3, 0.3, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#3fd0a8'; g.beginPath(); g.arc(0, 0, headR * 0.13, 0, 7); g.fill(); g.stroke(); g.restore(); }
  // pernas
  const leg = (x) => { g.strokeStyle = INK; g.lineWidth = 0.17 * S; g.beginPath(); g.moveTo(x, footY - 0.75 * S); g.lineTo(x, footY - 0.08 * S); g.stroke(); g.strokeStyle = '#26262e'; g.lineWidth = 0.1 * S; g.stroke(); };
  leg(cx - 0.26 * S * Math.min(1.2, wmul)); leg(cx + 0.26 * S * Math.min(1.2, wmul));
  const shoe = (x, dir) => { g.fillStyle = c.shoe || '#fff'; g.strokeStyle = INK; g.lineWidth = 0.045 * S; g.beginPath(); g.ellipse(x + dir * 0.08 * S, footY - 0.05 * S, 0.2 * S, 0.1 * S, 0, 0, 7); g.fill(); g.stroke(); g.strokeStyle = c.lace; g.lineWidth = 0.025 * S; g.beginPath(); g.moveTo(x - 0.02 * S + dir * 0.04 * S, footY - 0.1 * S); g.lineTo(x + 0.1 * S + dir * 0.04 * S, footY - 0.1 * S); g.stroke(); };
  shoe(cx - 0.26 * S * Math.min(1.2, wmul), -1); shoe(cx + 0.26 * S * Math.min(1.2, wmul), 1);
  if (c.coat) { const tw = bw * 0.98; g.fillStyle = c.top[2]; g.strokeStyle = INK; g.lineWidth = 0.06 * S; g.beginPath(); g.moveTo(cx - tw * 0.9, bBot - 0.2 * S); g.lineTo(cx - tw * 1.02, footY - 0.32 * S); g.quadraticCurveTo(cx, footY - 0.22 * S, cx + tw * 1.02, footY - 0.32 * S); g.lineTo(cx + tw * 0.9, bBot - 0.2 * S); g.closePath(); g.fill(); g.stroke(); g.strokeStyle = c.topInk; g.lineWidth = 0.03 * S; g.beginPath(); g.moveTo(cx, bBot); g.lineTo(cx, footY - 0.25 * S); g.stroke(); }
  // corpo
  const body = new Path2D(); body.moveTo(cx - bw * 0.55, bTop + 0.15 * S);
  body.bezierCurveTo(cx - bw * 1.05, bTop + 0.25 * S, cx - bw * 1.12, bBot - 0.1 * S, cx - bw * 0.85, bBot);
  body.quadraticCurveTo(cx, bBot + 0.2 * S, cx + bw * 0.85, bBot);
  body.bezierCurveTo(cx + bw * 1.12, bBot - 0.1 * S, cx + bw * 1.05, bTop + 0.25 * S, cx + bw * 0.55, bTop + 0.15 * S);
  body.quadraticCurveTo(cx, bTop - 0.05 * S, cx - bw * 0.55, bTop + 0.15 * S); body.closePath();
  const bg = g.createLinearGradient(cx - bw, 0, cx + bw, 0); bg.addColorStop(0, c.top[0]); bg.addColorStop(0.55, c.top[1]); bg.addColorStop(1, c.top[2]);
  g.fillStyle = bg; g.fill(body); g.strokeStyle = INK; g.lineWidth = 0.06 * S; g.stroke(body);
  if (c.vest) { g.save(); g.clip(body); g.fillStyle = c.vest; g.beginPath(); g.moveTo(cx - bw * 0.78, bTop + 0.1 * S); g.lineTo(cx - 0.14 * S, bTop + 0.05 * S); g.lineTo(cx, bTop + 0.75 * S); g.lineTo(cx + 0.14 * S, bTop + 0.05 * S); g.lineTo(cx + bw * 0.78, bTop + 0.1 * S); g.lineTo(cx + bw * 0.86, bBot + S); g.lineTo(cx - bw * 0.86, bBot + S); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 0.035 * S; g.stroke(); g.fillStyle = '#e8b65a'; [0.95, 1.2].forEach(yy => { g.beginPath(); g.arc(cx, bTop + yy * S, 0.04 * S, 0, 7); g.fill(); }); g.restore(); g.strokeStyle = INK; g.lineWidth = 0.06 * S; g.stroke(body); }
  if (c.tie) { g.fillStyle = c.tie; g.strokeStyle = INK; g.lineWidth = 0.03 * S; g.beginPath(); g.moveTo(cx - 0.07 * S, bTop + 0.12 * S); g.lineTo(cx + 0.07 * S, bTop + 0.12 * S); g.lineTo(cx + 0.1 * S, bTop + 0.62 * S); g.lineTo(cx, bTop + 0.72 * S); g.lineTo(cx - 0.1 * S, bTop + 0.62 * S); g.closePath(); g.fill(); g.stroke(); }
  if (c.scarf) { g.fillStyle = c.scarf; g.strokeStyle = INK; g.lineWidth = 0.04 * S; g.beginPath(); g.ellipse(cx, bTop + 0.12 * S, bw * 0.62, 0.17 * S, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(cx + 0.12 * S, bTop + 0.2 * S); g.lineTo(cx + 0.34 * S, bTop + 0.22 * S); g.lineTo(cx + 0.3 * S, bTop + 0.95 * S); g.lineTo(cx + 0.1 * S, bTop + 0.92 * S); g.closePath(); g.fill(); g.stroke(); }
  if (c.coat) {
    g.fillStyle = '#efe9e0'; g.strokeStyle = INK; g.lineWidth = 0.035 * S; g.beginPath(); g.moveTo(cx - 0.2 * S, bTop + 0.12 * S); g.lineTo(cx, bTop + 0.55 * S); g.lineTo(cx + 0.2 * S, bTop + 0.12 * S); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = c.top[0]; [-1, 1].forEach(s2 => { g.beginPath(); g.moveTo(cx + s2 * 0.16 * S, bTop + 0.12 * S); g.lineTo(cx + s2 * 0.46 * S * wmul, bTop + 0.1 * S); g.lineTo(cx + s2 * 0.36 * S * wmul, bTop + 0.5 * S); g.lineTo(cx + s2 * 0.04 * S, bTop + 0.62 * S); g.closePath(); g.fill(); g.stroke(); });
    g.fillStyle = '#e8b65a'; [0.85, 1.15].forEach(yy => { g.beginPath(); g.arc(cx - 0.1 * S, bTop + yy * S, 0.045 * S, 0, 7); g.fill(); g.stroke(); });
    g.strokeStyle = '#f3c86a'; g.lineWidth = 0.028 * S; g.beginPath(); g.moveTo(cx - 0.1 * S, bTop + 0.85 * S); g.quadraticCurveTo(cx + 0.15 * S, bTop + 1.1 * S, cx + 0.42 * S * wmul, bTop + 0.92 * S); g.stroke();
  }
  g.strokeStyle = c.topInk; g.lineWidth = 0.035 * S; g.beginPath(); g.moveTo(cx - 0.45 * S * wmul, bBot - 0.35 * S); g.quadraticCurveTo(cx, bBot - 0.47 * S, cx + 0.45 * S * wmul, bBot - 0.35 * S); g.stroke();
  if (c.strings) { g.strokeStyle = '#f4f0e6'; g.beginPath(); g.moveTo(cx - 0.14 * S, bTop + 0.12 * S); g.lineTo(cx - 0.16 * S, bTop + 0.55 * S); g.moveTo(cx + 0.14 * S, bTop + 0.12 * S); g.lineTo(cx + 0.16 * S, bTop + 0.55 * S); g.stroke(); }
  if (c.style === 'long') { g.strokeStyle = c.topInk; g.lineWidth = 0.03 * S; g.beginPath(); g.moveTo(cx, bTop + 0.1 * S); g.lineTo(cx, bBot - 0.05 * S); g.stroke(); [0.5, 0.85, 1.2].forEach(yy => { g.fillStyle = '#fff'; g.beginPath(); g.arc(cx + 0.06 * S, bTop + yy * S, 0.035 * S, 0, 7); g.fill(); }); }
  if (c.heart) { g.save(); g.translate(cx + 0.32 * S * wmul, bTop + 0.62 * S); g.scale(S / 100, S / 100); g.fillStyle = c.heart; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 6); g.bezierCurveTo(-14, -10, -28, 4, 0, 22); g.bezierCurveTo(28, 4, 14, -10, 0, 6); g.fill(); g.stroke(); g.restore(); }
  if (c.name === 'chloe') { g.fillStyle = '#fff'; g.font = `900 ${0.22 * S}px Mont`; g.textAlign = 'center'; g.fillText('★', cx + 0.05 * S, bTop + 0.85 * S); }
  // braços
  const hands = [];
  const arm = (side, preset) => {
    const sx = cx + side * bw * 0.86, sy = bTop + 0.45 * S;
    let hx, hy, kx, ky;
    const out = (x, y) => [x, y];
    switch (preset) {
      case 'hip': hx = cx + side * bw * 0.95; hy = footY - 1.05 * S; kx = cx + side * (bw + 0.65 * S); ky = footY - 1.55 * S; break;
      case 'phone': hx = cx + side * 1.05 * S * Math.max(1, wmul * 0.95); hy = headY + 0.45 * S; break;
      case 'phoneLow': hx = cx + side * 0.75 * S; hy = bTop + 0.55 * S; break;
      case 'face': hx = cx + side * 0.7 * S; hy = headY + 0.55 * S; kx = cx + side * (bw + 0.35 * S); ky = bTop + 0.9 * S; break;
      case 'chest': hx = cx + side * 0.55 * S; hy = bTop + 0.95 * S; kx = cx + side * (bw + 0.4 * S); ky = bTop + 0.9 * S; break;
      case 'up': hx = cx + side * 1.4 * S; hy = headY - 0.35 * S; break;
      case 'wave': hx = cx + side * (1.35 + Math.sin(t * 11) * 0.18) * S; hy = headY - 0.3 * S; break;
      case 'cross': hx = cx - side * 0.35 * S; hy = bTop + 0.8 * S; kx = cx + side * (bw + 0.25 * S); ky = bTop + 1.0 * S; break;
      case 'hold': hx = cx + side * (bw + 0.25 * S); hy = footY - 1.65 * S; kx = cx + side * (bw + 0.35 * S); ky = bTop + 1.1 * S; break;
      case 'point': hx = cx + side * (bw + 0.85 * S); hy = bTop + 0.25 * S; break;
      case 'mouth': hx = cx + side * 0.35 * S; hy = headY + 0.65 * S; kx = cx + side * (bw + 0.3 * S); ky = bTop + 0.9 * S; break;
      default: hx = cx + side * (bw + 0.12 * S); hy = footY - 0.95 * S;
    }
    if (kx === undefined) { kx = (sx + hx) / 2 + side * 0.35 * S; ky = (sy + hy) / 2 + 0.12 * S; }
    g.strokeStyle = INK; g.lineWidth = 0.17 * S; g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(kx, ky, hx, hy); g.stroke();
    g.strokeStyle = c.top[1]; g.lineWidth = 0.1 * S; g.stroke();
    hands.push([hx, hy, side, preset]);
  };
  arm(-1, p.armL || 'down'); arm(1, p.armR || 'down');
  // itens
  for (const [hx, hy, side, pr] of hands) {
    const hs = side === 1 ? 'R' : 'L';
    if (p.hold === 'phone' && (p.holdSide || 'R') === hs) drawPhone(g, hx, hy - 0.3 * S, S, -0.18 * side, p.screen || 'pharmacy', t);
    if (p.hold === 'cake' && (p.holdSide || 'L') === hs) drawCake(g, hx, hy - 0.05 * S, S * 1.1);
    if (p.hold === 'watch' && (p.holdSide || 'R') === hs) { g.save(); g.translate(hx, hy - 0.22 * S); const gl = g.createRadialGradient(0, 0, 0, 0, 0, 0.6 * S); gl.addColorStop(0, 'rgba(255,200,90,.55)'); gl.addColorStop(1, 'rgba(255,200,90,0)'); g.fillStyle = gl; g.fillRect(-0.6 * S, -0.6 * S, 1.2 * S, 1.2 * S); g.fillStyle = '#f0b94e'; g.strokeStyle = INK; g.lineWidth = 0.04 * S; g.beginPath(); g.arc(0, 0, 0.22 * S, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#fff6e0'; g.beginPath(); g.arc(0, 0, 0.16 * S, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 0.03 * S; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -0.13 * S); g.moveTo(0, 0); g.lineTo(0.01 * S, -0.1 * S); g.stroke(); g.fillStyle = '#f0b94e'; g.beginPath(); g.arc(0, -0.27 * S, 0.05 * S, 0, 7); g.fill(); g.stroke(); g.restore(); }
    if (p.hold === 'pen' && (p.holdSide || 'R') === hs) drawPen(g, hx, hy - 0.2 * S, S, 0.3 * side);
  }
  for (const [hx, hy] of hands) { g.fillStyle = c.skin[0]; g.strokeStyle = INK; g.lineWidth = 0.045 * S; g.beginPath(); g.arc(hx, hy, 0.13 * S, 0, 7); g.fill(); g.stroke(); }
  // ---- cabeça ----
  if (c.style === 'bun') { g.fillStyle = c.hair; g.strokeStyle = INK; g.lineWidth = 0.05 * S; g.beginPath(); g.arc(cx + 0.12 * S, headY - headR * 0.98, 0.26 * S, 0, 7); g.fill(); g.stroke();
    g.fillStyle = c.clip; g.save(); g.translate(cx - 0.06 * S, headY - headR * 0.88); g.rotate(-0.5); rr(g, -0.13 * S, -0.05 * S, 0.26 * S, 0.1 * S, 0.04 * S); g.fill(); g.stroke(); g.restore(); }
  const fg = g.createRadialGradient(cx - headR * 0.35, headY - headR * 0.35, headR * 0.2, cx, headY, headR * 1.05); fg.addColorStop(0, c.skin[0]); fg.addColorStop(1, c.skin[1]);
  g.fillStyle = fg; g.strokeStyle = INK; g.beginPath(); g.ellipse(cx, headY, headR * 1.06, headR, 0, 0, 7); g.fill(); g.lineWidth = 0.06 * S; g.stroke();
  if (c.earring) { g.fillStyle = c.earring; g.strokeStyle = INK; g.lineWidth = 0.025 * S; [-1, 1].forEach(s => { g.beginPath(); g.arc(cx + s * headR * 1.05, headY + headR * 0.45, 0.06 * S, 0, 7); g.fill(); g.stroke(); }); }
  // franja / topo do cabelo
  g.fillStyle = c.hair; g.strokeStyle = INK; g.beginPath();
  g.ellipse(cx, headY, headR * 1.06, headR, 0, Math.PI * 1.04, Math.PI * 1.96);
  if (c.style === 'long') { g.quadraticCurveTo(cx + headR * 0.6, headY - headR * 0.35, cx + headR * 0.05, headY - headR * 0.62); g.quadraticCurveTo(cx - headR * 0.6, headY - headR * 0.35, cx - headR * 1.05, headY - headR * 0.12); }
  else if (c.style === 'pony') { g.quadraticCurveTo(cx + headR * 0.4, headY - headR * 0.6, cx - headR * 0.1, headY - headR * 0.42); g.quadraticCurveTo(cx - headR * 0.5, headY - headR * 0.25, cx - headR * 0.75, headY - headR * 0.35); g.quadraticCurveTo(cx - headR * 0.95, headY - headR * 0.3, cx - headR * 1.05, headY - headR * 0.12); }
  else { g.quadraticCurveTo(cx + headR * 0.7, headY - headR * 0.5, cx + headR * 0.1, headY - headR * 0.55); g.quadraticCurveTo(cx - headR * 0.25, headY - headR * 0.35, cx - headR * 0.55, headY - headR * 0.5); g.quadraticCurveTo(cx - headR * 0.85, headY - headR * 0.4, cx - headR * 1.05, headY - headR * 0.12); }
  g.closePath(); g.fill(); g.lineWidth = 0.06 * S; g.stroke();
  g.strokeStyle = c.hair2; g.lineWidth = 0.025 * S; g.beginPath(); g.moveTo(cx - headR * 0.2, headY - headR * 0.9); g.quadraticCurveTo(cx + headR * 0.2, headY - headR * 0.75, cx + headR * 0.55, headY - headR * 0.72); g.stroke();
  // rosto
  const lk = (p.look || 0) * headR * 0.06, blink = ((t + cx * 0.01) % 3.3) < 0.11;
  const ey = headY + headR * 0.08;
  const eye = (x, side) => {
    g.strokeStyle = INK; g.fillStyle = INK;
    const kind = blink && (ex.eyes === 'wide' || ex.eyes === 'side') ? 'closed' : ex.eyes;
    if (kind === 'wide' || kind === 'side' || kind === 'smug') {
      g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, ey, headR * 0.17, headR * 0.2, 0, 0, 7); g.fill(); g.lineWidth = 0.03 * S; g.stroke();
      const px = kind === 'side' ? headR * 0.08 : lk + headR * 0.02; g.fillStyle = INK; g.beginPath(); g.arc(x + px, ey + headR * 0.03, headR * 0.075, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(x + px + headR * 0.03, ey - headR * 0.01, headR * 0.025, 0, 7); g.fill();
      if (kind === 'smug') { g.fillStyle = c.skin[1]; g.beginPath(); g.ellipse(x, ey, headR * 0.19, headR * 0.22, 0, Math.PI, Math.PI * 2); g.fill(); g.lineWidth = 0.035 * S; g.beginPath(); g.moveTo(x - headR * 0.18, ey); g.lineTo(x + headR * 0.18, ey); g.stroke(); }
    } else if (kind === 'happy') { g.lineWidth = 0.05 * S; g.beginPath(); g.arc(x, ey + headR * 0.08, headR * 0.14, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
    else if (kind === 'star') { g.fillStyle = '#ffd23f'; g.lineWidth = 0.03 * S; g.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 - Math.PI / 2, r = (i % 2 ? 0.09 : 0.21) * headR; g.lineTo(x + Math.cos(a) * r, ey + Math.sin(a) * r); } g.closePath(); g.fill(); g.stroke(); }
    else { g.lineWidth = 0.04 * S; g.beginPath(); g.moveTo(x - headR * 0.14, ey + headR * 0.04); g.lineTo(x + headR * 0.14, ey + headR * 0.04); g.stroke(); }
  };
  eye(cx - headR * 0.33, -1); eye(cx + headR * 0.33, 1);
  if (c.glasses) { g.strokeStyle = INK; g.lineWidth = 0.035 * S; [-1, 1].forEach(sd => { g.beginPath(); g.arc(cx + sd * headR * 0.33, ey, headR * 0.25, 0, 7); g.stroke(); }); g.beginPath(); g.moveTo(cx - headR * 0.08, ey); g.lineTo(cx + headR * 0.08, ey); g.stroke(); }
  g.strokeStyle = INK; g.lineWidth = 0.05 * S; g.beginPath();
  const bY = headY - headR * 0.24;
  const brow = (s) => { const x0 = cx + s * headR * 0.15, x1 = cx + s * headR * 0.52, mx = cx + s * headR * 0.33;
    switch (ex.brows) {
      case 'up': g.moveTo(x1, bY - headR * 0.04); g.quadraticCurveTo(mx, bY - headR * 0.16, x0, bY - headR * 0.06); break;
      case 'angry': g.moveTo(x1, bY - headR * 0.08); g.lineTo(x0, bY + headR * 0.04); break;
      case 'worried': g.moveTo(x1, bY + headR * 0.02); g.lineTo(x0, bY - headR * 0.08); break;
      case 'smug': if (s < 0) { g.moveTo(x1, bY + headR * 0.04); g.lineTo(x0, bY + headR * 0.04); } else { g.moveTo(x0, bY - headR * 0.02); g.quadraticCurveTo(mx, bY - headR * 0.14, x1, bY - headR * 0.06); } break;
      case 'tilt': if (s < 0) { g.moveTo(x1, bY - headR * 0.1); g.quadraticCurveTo(mx, bY - headR * 0.2, x0, bY - headR * 0.08); } else { g.moveTo(x0, bY); g.lineTo(x1, bY); } break;
      default: g.moveTo(x1, bY); g.lineTo(x0, bY - headR * 0.02);
    } };
  brow(-1); brow(1); g.stroke();
  g.fillStyle = 'rgba(255,110,110,.45)'; g.beginPath(); g.ellipse(cx - headR * 0.62, headY + headR * 0.38, headR * 0.17, headR * 0.1, 0, 0, 7); g.ellipse(cx + headR * 0.62, headY + headR * 0.38, headR * 0.17, headR * 0.1, 0, 0, 7); g.fill();
  if (c.beard) { g.fillStyle = c.beard; g.strokeStyle = INK; g.lineWidth = 0.035 * S; g.beginPath(); g.moveTo(cx - headR * 0.98, headY + headR * 0.15); g.quadraticCurveTo(cx - headR * 0.85, headY + headR * 1.12, cx, headY + headR * 1.12); g.quadraticCurveTo(cx + headR * 0.85, headY + headR * 1.12, cx + headR * 0.98, headY + headR * 0.15); g.quadraticCurveTo(cx + headR * 0.7, headY + headR * 0.55, cx + headR * 0.35, headY + headR * 0.42); g.quadraticCurveTo(cx, headY + headR * 0.36, cx - headR * 0.35, headY + headR * 0.42); g.quadraticCurveTo(cx - headR * 0.7, headY + headR * 0.55, cx - headR * 0.98, headY + headR * 0.15); g.closePath(); g.fill(); g.stroke(); }
  // boca
  const my = headY + headR * 0.55, talk = p.talk || 0;
  g.strokeStyle = INK; g.lineWidth = 0.035 * S;
  const openMouth = (w, h) => { g.fillStyle = '#6e1f26'; g.beginPath(); g.moveTo(cx - w, my - h * 0.3); g.quadraticCurveTo(cx, my - h * 0.55, cx + w, my - h * 0.3); g.quadraticCurveTo(cx + w * 0.9, my + h, cx, my + h); g.quadraticCurveTo(cx - w * 0.9, my + h, cx - w, my - h * 0.3); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#ff8a9c'; g.beginPath(); g.ellipse(cx, my + h * 0.65, w * 0.45, h * 0.25, 0, 0, 7); g.fill(); };
  if (talk > 0.12) {
    const base = ex.mouth === 'grin' ? 0.33 : 0.2; openMouth(headR * (base + 0.06 * talk), headR * (0.08 + 0.28 * talk));
  } else switch (ex.mouth) {
    case 'o': g.fillStyle = '#6e1f26'; g.beginPath(); g.ellipse(cx, my, headR * 0.16, headR * 0.2, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#ff8a9c'; g.beginPath(); g.ellipse(cx, my + headR * 0.11, headR * 0.09, headR * 0.06, 0, 0, 7); g.fill(); break;
    case 'grin': openMouth(headR * 0.33, headR * 0.26); g.fillStyle = '#fff'; g.fillRect(cx - headR * 0.22, my - headR * 0.11, headR * 0.44, headR * 0.06); break;
    case 'smile': g.lineWidth = 0.045 * S; g.beginPath(); g.arc(cx, my - headR * 0.1, headR * 0.22, Math.PI * 0.2, Math.PI * 0.8); g.stroke(); break;
    case 'frown': g.lineWidth = 0.045 * S; g.beginPath(); g.arc(cx, my + headR * 0.2, headR * 0.2, Math.PI * 1.2, Math.PI * 1.8); g.stroke(); break;
    case 'wavy': g.lineWidth = 0.045 * S; g.beginPath(); g.moveTo(cx - headR * 0.22, my); g.quadraticCurveTo(cx - headR * 0.11, my - headR * 0.08, cx, my); g.quadraticCurveTo(cx + headR * 0.11, my + headR * 0.08, cx + headR * 0.22, my); g.stroke(); break;
    case 'small': g.fillStyle = '#6e1f26'; g.beginPath(); g.ellipse(cx, my, headR * 0.08, headR * 0.1, 0, 0, 7); g.fill(); g.stroke(); break;
    case 'smirk': g.lineWidth = 0.045 * S; g.beginPath(); g.moveTo(cx - headR * 0.2, my + headR * 0.02); g.quadraticCurveTo(cx + headR * 0.05, my + headR * 0.08, cx + headR * 0.24, my - headR * 0.1); g.stroke(); break;
    default: g.lineWidth = 0.045 * S; g.beginPath(); g.moveTo(cx - headR * 0.18, my); g.lineTo(cx + headR * 0.18, my); g.stroke();
  }
  if (p.headset) { g.strokeStyle = '#1b1b1f'; g.lineWidth = 0.07 * S; g.beginPath(); g.ellipse(cx, headY, headR * 1.12, headR * 1.1, 0, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
    g.fillStyle = '#2b2b33'; g.strokeStyle = INK; g.lineWidth = 0.035 * S; [-1, 1].forEach(s => { g.beginPath(); g.ellipse(cx + s * headR * 1.08, headY + headR * 0.05, headR * 0.16, headR * 0.26, 0, 0, 7); g.fill(); g.stroke(); });
    g.strokeStyle = '#1b1b1f'; g.lineWidth = 0.035 * S; g.beginPath(); g.moveTo(cx - headR * 1.08, headY + headR * 0.25); g.quadraticCurveTo(cx - headR * 0.9, headY + headR * 0.75, cx - headR * 0.42, headY + headR * 0.68); g.stroke(); g.fillStyle = '#2b2b33'; g.beginPath(); g.arc(cx - headR * 0.4, headY + headR * 0.68, headR * 0.07, 0, 7); g.fill(); }
  if (p.tophat) { const hw = headR * 0.78, hh = headR * 1.15, hy = headY - headR * 0.72; g.fillStyle = '#b3122a'; g.strokeStyle = INK; g.lineWidth = 0.05 * S; g.beginPath(); g.ellipse(cx, hy, headR * 1.25, headR * 0.2, 0, 0, 7); g.fill(); g.stroke(); rr(g, cx - hw, hy - hh, hw * 2, hh, 0.06 * S); g.fill(); g.stroke(); g.fillStyle = '#3a0610'; g.fillRect(cx - hw, hy - hh * 0.32, hw * 2, hh * 0.2); }
  if (p.glow) { const gg = g.createRadialGradient(cx, headY + headR * 0.4, 0, cx, headY + headR * 0.4, headR * 1.6); gg.addColorStop(0, `rgba(125,255,224,${0.35 * p.glow})`); gg.addColorStop(1, 'rgba(125,255,224,0)'); g.fillStyle = gg; g.fillRect(cx - headR * 2, headY - headR * 2, headR * 4, headR * 4); }
  g.restore();
  return { headY, headR };
}
