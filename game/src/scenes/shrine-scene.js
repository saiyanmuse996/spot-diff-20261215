// Scene: a sakura shrine at dawn. A vermilion torii, a five-storey
// pagoda, stone lanterns, a koi pond and drifting blossom petals.
// Painted into a 604x548 panel; `changed` names this panel's differences.

import {
  verticalGradient, radialGlow, fillCircle, fillEllipse, fillTriangle,
  strokeLine, drawLantern, drawBird, drawSign, seededRandom,
  fillRoundedRect,
} from '../scene-kit.js';

export const SHRINE_DIFFERENCES = [
  { id: 'pagoda-orb-gone', x: 478, y: 64, r: 34, label: 'The pagoda finial orb is missing' },
  { id: 'crane-gone', x: 178, y: 122, r: 38, label: 'The crane flew away' },
  { id: 'torii-banner', x: 302, y: 196, r: 38, label: 'The torii banner changed colour' },
  { id: 'shrine-bell-gone', x: 398, y: 276, r: 36, label: 'The shrine bell is missing' },
  { id: 'stone-lantern-dark', x: 96, y: 356, r: 36, label: 'A stone lantern went out' },
  { id: 'cat-gone', x: 512, y: 442, r: 36, label: 'The shrine cat wandered off' },
  { id: 'koi-gone', x: 196, y: 488, r: 38, label: 'A koi vanished from the pond' },
  { id: 'ema-plaque-gone', x: 442, y: 356, r: 34, label: 'A wish plaque is missing' },
  { id: 'parasol-colour', x: 152, y: 408, r: 38, label: 'The parasol changed colour' },
  { id: 'blossom-cluster-gone', x: 62, y: 206, r: 40, label: 'A blossom cluster fell' },
  { id: 'sign-number', x: 548, y: 502, r: 36, label: 'The shrine sign number changed' },
  { id: 'fox-bib-colour', x: 338, y: 456, r: 36, label: 'The fox statue bib changed colour' },
];

function blossomTree(ctx, x, baseY, h, seed, skipCluster) {
  const rand = seededRandom(seed);
  // Gnarled trunk splitting into three limbs.
  ctx.strokeStyle = '#4a2e22';
  ctx.lineCap = 'round';
  ctx.lineWidth = h * 0.09;
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.quadraticCurveTo(x - h * 0.06, baseY - h * 0.42, x + h * 0.04, baseY - h * 0.62);
  ctx.stroke();
  ctx.lineWidth = h * 0.05;
  for (const [dx, dy] of [[-0.34, -0.88], [0.02, -1.0], [0.36, -0.84]]) {
    ctx.beginPath();
    ctx.moveTo(x + h * 0.04, baseY - h * 0.6);
    ctx.quadraticCurveTo(x + dx * h * 0.6, baseY + dy * h * 0.78, x + dx * h, baseY + dy * h);
    ctx.stroke();
  }
  // Blossom canopy: layered pink puffs, darkest underneath.
  const puffs = [];
  for (let i = 0; i < 46; i++) {
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand());
    puffs.push({
      x: x + Math.cos(a) * d * h * 0.52,
      y: baseY - h * 0.92 + Math.sin(a) * d * h * 0.3,
      r: h * (0.1 + rand() * 0.11),
    });
  }
  puffs.sort((p, q) => p.y - q.y);
  for (const puff of puffs) {
    if (skipCluster && Math.hypot(puff.x - 62, puff.y - 206) < 70) continue;
    fillCircle(ctx, puff.x, puff.y + 5, puff.r, '#d97ba0');
    fillCircle(ctx, puff.x, puff.y, puff.r, '#f4b8cf');
    fillCircle(ctx, puff.x - puff.r * 0.3, puff.y - puff.r * 0.35, puff.r * 0.55, '#fcd9e6');
  }
}

function paintSkyAndPagoda(ctx, changed) {
  verticalGradient(ctx, 0, 0, 604, 548, [
    [0, '#7d9cc4'], [0.32, '#c9b3cf'], [0.55, '#f2c4b8'], [0.78, '#f7ddba'], [1, '#e9e2c8'],
  ]);
  radialGlow(ctx, 96, 84, 110, 'rgba(255,214,170,0.85)', 0.8);
  fillCircle(ctx, 96, 84, 30, '#fff0d2');
  fillCircle(ctx, 96, 84, 24, '#fff8e6');
  // Dawn clouds, soft horizontal bands.
  const cloud = (x, y, w, tone, alpha) => {
    ctx.save();
    ctx.globalAlpha = alpha;
    fillEllipse(ctx, x, y, w, 13, tone);
    fillEllipse(ctx, x - w * 0.4, y + 7, w * 0.6, 10, tone);
    fillEllipse(ctx, x + w * 0.45, y + 6, w * 0.55, 9, tone);
    ctx.restore();
  };
  cloud(250, 64, 90, '#f7d9d4', 0.75);
  cloud(470, 118, 76, '#eec9d2', 0.65);
  cloud(140, 150, 66, '#f2cfc4', 0.55);

  if (!changed.has('crane-gone')) {
    // A crane crossing the dawn: long neck, trailing legs, black wingtips.
    const x = 178;
    const y = 122;
    strokeLine(ctx, x - 6, y + 2, x - 44, y - 20, '#f4f1ea', 7);
    strokeLine(ctx, x - 44, y - 20, x - 58, y - 26, '#2c2c34', 6);
    strokeLine(ctx, x + 4, y + 2, x + 48, y - 14, '#f4f1ea', 7);
    strokeLine(ctx, x + 48, y - 14, x + 62, y - 18, '#2c2c34', 6);
    fillEllipse(ctx, x, y + 4, 22, 8, '#faf7f0');
    strokeLine(ctx, x + 16, y, x + 38, y - 12, '#faf7f0', 5);
    fillCircle(ctx, x + 41, y - 13, 5.5, '#faf7f0');
    fillCircle(ctx, x + 41, y - 17, 3, '#c0392b');
    fillTriangle(ctx, x + 45, y - 15, x + 45, y - 10, x + 58, y - 12, '#3a3a42');
    strokeLine(ctx, x - 14, y + 8, x - 40, y + 16, '#3a3a42', 2.6);
    strokeLine(ctx, x - 10, y + 10, x - 34, y + 22, '#3a3a42', 2.6);
  }
  drawBird(ctx, 330, 70, 10, '#5a4a5e');
  drawBird(ctx, 372, 96, 8, '#6a5a6e', -1);

  // Distant snow-capped mountain behind the pagoda.
  fillTriangle(ctx, 268, 330, 604, 330, 478, 118, '#8d9dbd');
  fillTriangle(ctx, 478, 118, 604, 330, 512, 330, '#7a8cb0');
  ctx.fillStyle = '#f6f0f2';
  ctx.beginPath();
  ctx.moveTo(438, 176);
  ctx.lineTo(478, 118);
  ctx.lineTo(518, 176);
  ctx.lineTo(496, 162);
  ctx.lineTo(478, 184);
  ctx.lineTo(460, 160);
  ctx.closePath();
  ctx.fill();
  fillTriangle(ctx, -40, 340, 250, 340, 96, 196, '#9db0a4');
  fillTriangle(ctx, 96, 196, 250, 340, 150, 340, '#8aa294');

  // Five-storey pagoda on the right, roofs shrinking as they rise.
  const px = 478;
  ctx.fillStyle = 'rgba(90,70,80,0.35)';
  fillEllipse(ctx, px, 404, 74, 10, 'rgba(90,70,80,0.35)');
  for (let tier = 0; tier < 5; tier++) {
    const w = 92 - tier * 11;
    const y = 392 - tier * 58;
    ctx.fillStyle = tier % 2 ? '#a8433a' : '#b84c40';
    ctx.fillRect(px - w / 2 + 12, y - 42, w - 24, 42);
    ctx.fillStyle = '#f2e4ce';
    ctx.fillRect(px - w / 2 + 12, y - 42, 7, 42);
    ctx.fillRect(px + w / 2 - 19, y - 42, 7, 42);
    // Lit lattice window per storey.
    radialGlow(ctx, px, y - 21, 26, 'rgba(255,196,100,0.7)', 0.6);
    ctx.fillStyle = '#ffd98a';
    ctx.fillRect(px - 9, y - 33, 18, 24);
    ctx.strokeStyle = 'rgba(74,40,28,0.85)';
    ctx.lineWidth = 2;
    ctx.strokeRect(px - 9, y - 33, 18, 24);
    strokeLine(ctx, px, y - 33, px, y - 9, 'rgba(74,40,28,0.85)', 1.6);
    // Swept roof with upturned eaves.
    ctx.fillStyle = '#3d4457';
    ctx.beginPath();
    ctx.moveTo(px - w / 2 - 14, y - 40);
    ctx.quadraticCurveTo(px - w / 4, y - 56, px, y - 58);
    ctx.quadraticCurveTo(px + w / 4, y - 56, px + w / 2 + 14, y - 40);
    ctx.quadraticCurveTo(px + w / 2 + 4, y - 34, px + w / 2 - 6, y - 38);
    ctx.lineTo(px - w / 2 + 6, y - 38);
    ctx.quadraticCurveTo(px - w / 2 - 4, y - 34, px - w / 2 - 14, y - 40);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,220,200,0.28)';
    ctx.fillRect(px - w / 2 - 6, y - 44, w + 12, 3);
  }
  // Finial: stacked rings and the golden orb.
  strokeLine(ctx, px, 102, px, 58, '#8a6a34', 4);
  for (let i = 0; i < 4; i++) {
    ctx.strokeStyle = '#c9a24e';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(px, 92 - i * 9, 10 - i * 1.4, 3.4, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (!changed.has('pagoda-orb-gone')) {
    radialGlow(ctx, px, 52, 30, 'rgba(255,205,90,0.85)', 0.8);
    fillCircle(ctx, px, 52, 9, '#e8b84e');
    fillCircle(ctx, px - 3, 49, 3.4, '#ffe9a8');
  }
}

function paintShrineGrounds(ctx, changed) {
  // Mossy ground with a raked-gravel court.
  verticalGradient(ctx, 0, 330, 604, 218, [[0, '#7d9a68'], [0.5, '#68855a'], [1, '#4f6d49']]);
  ctx.fillStyle = '#e6dcc4';
  ctx.beginPath();
  ctx.moveTo(150, 548);
  ctx.lineTo(238, 392);
  ctx.lineTo(382, 392);
  ctx.lineTo(478, 548);
  ctx.closePath();
  ctx.fill();
  // Rake lines in the gravel.
  ctx.strokeStyle = 'rgba(160,145,110,0.55)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 9; i++) {
    const y = 404 + i * 17;
    const spread = 62 + i * 12;
    ctx.beginPath();
    ctx.moveTo(310 - spread, y);
    ctx.quadraticCurveTo(310, y + 8, 310 + spread, y);
    ctx.stroke();
  }
  // Stepping stones up the middle.
  for (let i = 0; i < 6; i++) {
    const y = 410 + i * 24;
    const w = 30 + i * 5;
    fillEllipse(ctx, 310 + (i % 2 ? 9 : -9), y, w, 8 + i, '#9aa0a4');
    fillEllipse(ctx, 310 + (i % 2 ? 9 : -9), y - 3, w * 0.82, 6 + i, '#b4babe');
  }

  blossomTree(ctx, 78, 396, 216, 5150, changed.has('blossom-cluster-gone'));
  blossomTree(ctx, 566, 410, 150, 9182, false);

  // The vermilion torii straddling the path.
  const torii = (x, topY, w, h) => {
    ctx.fillStyle = 'rgba(70,80,60,0.4)';
    fillEllipse(ctx, x - w / 2, topY + h + 6, 30, 6, 'rgba(70,80,60,0.4)');
    fillEllipse(ctx, x + w / 2, topY + h + 6, 30, 6, 'rgba(70,80,60,0.4)');
    for (const dx of [-w / 2, w / 2]) {
      ctx.fillStyle = '#c0392b';
      ctx.beginPath();
      ctx.moveTo(x + dx - 11, topY + h);
      ctx.lineTo(x + dx - 8, topY + 26);
      ctx.lineTo(x + dx + 8, topY + 26);
      ctx.lineTo(x + dx + 11, topY + h);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255,200,170,0.35)';
      ctx.fillRect(x + dx - 8, topY + 26, 5, h - 26);
      ctx.fillStyle = '#3d4457';
      ctx.fillRect(x + dx - 13, topY + h - 14, 26, 14);
    }
    // Double lintel, top one sweeping up at the ends.
    ctx.fillStyle = '#c0392b';
    ctx.beginPath();
    ctx.moveTo(x - w / 2 - 42, topY + 16);
    ctx.quadraticCurveTo(x, topY - 8, x + w / 2 + 42, topY + 16);
    ctx.lineTo(x + w / 2 + 36, topY + 34);
    ctx.quadraticCurveTo(x, topY + 12, x - w / 2 - 36, topY + 34);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#3d4457';
    ctx.beginPath();
    ctx.moveTo(x - w / 2 - 42, topY + 16);
    ctx.quadraticCurveTo(x, topY - 8, x + w / 2 + 42, topY + 16);
    ctx.lineTo(x + w / 2 + 38, topY + 22);
    ctx.quadraticCurveTo(x, topY, x - w / 2 - 38, topY + 22);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#a93226';
    ctx.fillRect(x - w / 2 - 16, topY + 62, w + 32, 13);
    ctx.fillRect(x - 7, topY + 26, 14, 40);
    fillCircle(ctx, x, topY + 46, 8, '#e8b84e');
    fillCircle(ctx, x, topY + 46, 4.6, '#c0392b');
  };
  torii(302, 158, 176, 238);

  // Sacred rope and banner hanging under the lintel.
  ctx.strokeStyle = '#d9c28c';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(232, 238);
  ctx.quadraticCurveTo(302, 262, 372, 238);
  ctx.stroke();
  for (const tx of [258, 302, 346]) {
    ctx.fillStyle = '#f7f2e4';
    ctx.beginPath();
    ctx.moveTo(tx - 6, 248 + (tx === 302 ? 6 : 0));
    ctx.lineTo(tx + 6, 248 + (tx === 302 ? 6 : 0));
    ctx.lineTo(tx + 2, 268 + (tx === 302 ? 6 : 0));
    ctx.lineTo(tx - 4, 262 + (tx === 302 ? 6 : 0));
    ctx.closePath();
    ctx.fill();
  }
  const banner = changed.has('torii-banner') ? '#2a7a8f' : '#7a3a8f';
  fillRoundedRect(ctx, 272, 176, 60, 40, 4, banner);
  ctx.strokeStyle = '#e8b84e';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(302, 196, 13, 0, Math.PI * 2);
  ctx.stroke();
  fillCircle(ctx, 302, 196, 4.6, '#f7f2e4');
  for (let i = 0; i < 5; i++) strokeLine(ctx, 278 + i * 12, 216, 278 + i * 12, 228, '#e8b84e', 2.4);

  // Bell pavilion just right of the path.
  const bx = 398;
  ctx.fillStyle = '#6e4a2e';
  ctx.fillRect(bx - 34, 300, 8, 92);
  ctx.fillRect(bx + 26, 300, 8, 92);
  ctx.fillStyle = '#3d4457';
  ctx.beginPath();
  ctx.moveTo(bx - 52, 304);
  ctx.quadraticCurveTo(bx, 272, bx + 52, 304);
  ctx.lineTo(bx + 42, 314);
  ctx.quadraticCurveTo(bx, 292, bx - 42, 314);
  ctx.closePath();
  ctx.fill();
  fillCircle(ctx, bx, 276, 5, '#e8b84e');
  if (!changed.has('shrine-bell-gone')) {
    strokeLine(ctx, bx, 300, bx, 312, '#4a3421', 4);
    const g = ctx.createLinearGradient(bx - 24, 312, bx + 24, 312);
    g.addColorStop(0, '#8a6a34');
    g.addColorStop(0.45, '#d9b25e');
    g.addColorStop(1, '#7a5a2c');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(bx - 13, 312);
    ctx.quadraticCurveTo(bx - 26, 330, bx - 24, 356);
    ctx.lineTo(bx + 24, 356);
    ctx.quadraticCurveTo(bx + 26, 330, bx + 13, 312);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(90,64,28,0.7)';
    ctx.lineWidth = 2;
    for (const dy of [330, 344]) {
      ctx.beginPath();
      ctx.moveTo(bx - 24, dy);
      ctx.quadraticCurveTo(bx, dy + 6, bx + 24, dy);
      ctx.stroke();
    }
    fillEllipse(ctx, bx, 358, 24, 5, '#6e5226');
    strokeLine(ctx, bx + 30, 318, bx + 44, 366, '#8a2f2a', 4);
    fillCircle(ctx, bx + 45, 370, 6, '#c0392b');
  }

  // Ema wish-plaque rack.
  const ex = 442;
  ctx.fillStyle = '#5a4028';
  ctx.fillRect(ex - 42, 330, 6, 74);
  ctx.fillRect(ex + 36, 330, 6, 74);
  ctx.fillRect(ex - 48, 326, 96, 7);
  ctx.fillRect(ex - 48, 362, 96, 5);
  const plaque = (x, y, tone) => {
    ctx.fillStyle = tone;
    ctx.beginPath();
    ctx.moveTo(x - 13, y + 8);
    ctx.lineTo(x, y - 4);
    ctx.lineTo(x + 13, y + 8);
    ctx.lineTo(x + 13, y + 24);
    ctx.lineTo(x - 13, y + 24);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(90,64,40,0.8)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    fillCircle(ctx, x, y + 12, 4.4, '#c0392b');
    strokeLine(ctx, x - 7, y + 19, x + 7, y + 19, 'rgba(58,44,30,0.7)', 1.6);
  };
  plaque(ex - 26, 334, '#e8cf9e');
  if (!changed.has('ema-plaque-gone')) plaque(ex, 334, '#f2ddae');
  plaque(ex + 26, 334, '#e2c48e');
  plaque(ex - 14, 368, '#ecd6a4');
  plaque(ex + 15, 368, '#e8cf9e');
}

function paintForeground(ctx, changed) {
  // Stone lanterns flanking the court.
  const stoneLantern = (x, y, lit) => {
    fillEllipse(ctx, x, y + 58, 26, 6, 'rgba(60,80,55,0.45)');
    ctx.fillStyle = '#8d9499';
    ctx.fillRect(x - 16, y + 46, 32, 12);
    ctx.fillRect(x - 6, y + 18, 12, 30);
    ctx.fillRect(x - 18, y + 12, 36, 8);
    if (lit) radialGlow(ctx, x, y, 44, 'rgba(255,190,90,0.85)', 0.85);
    ctx.fillStyle = lit ? '#ffcf7d' : '#4a5058';
    ctx.fillRect(x - 13, y - 12, 26, 24);
    ctx.strokeStyle = '#6e757b';
    ctx.lineWidth = 3;
    ctx.strokeRect(x - 13, y - 12, 26, 24);
    strokeLine(ctx, x, y - 12, x, y + 12, '#6e757b', 2.4);
    ctx.fillStyle = '#7d848a';
    ctx.beginPath();
    ctx.moveTo(x - 26, y - 12);
    ctx.quadraticCurveTo(x, y - 34, x + 26, y - 12);
    ctx.lineTo(x + 18, y - 8);
    ctx.lineTo(x - 18, y - 8);
    ctx.closePath();
    ctx.fill();
    fillCircle(ctx, x, y - 32, 6, '#8d9499');
  };
  stoneLantern(96, 356, !changed.has('stone-lantern-dark'));
  stoneLantern(512, 372, true);

  // A visitor's parasol left open by the path.
  const parasol = changed.has('parasol-colour') ? '#2a8a8f' : '#c0392b';
  const parasolDark = changed.has('parasol-colour') ? '#1e6b6e' : '#96281f';
  strokeLine(ctx, 152, 408, 168, 478, '#5a4028', 4);
  ctx.fillStyle = parasol;
  ctx.beginPath();
  ctx.moveTo(88, 414);
  ctx.quadraticCurveTo(152, 356, 216, 414);
  ctx.quadraticCurveTo(184, 400, 152, 412);
  ctx.quadraticCurveTo(120, 400, 88, 414);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = parasolDark;
  ctx.lineWidth = 2.2;
  for (const dx of [-44, -22, 0, 22, 44]) {
    ctx.beginPath();
    ctx.moveTo(152, 376);
    ctx.quadraticCurveTo(152 + dx * 0.7, 392, 152 + dx * 1.42, 410);
    ctx.stroke();
  }
  fillCircle(ctx, 152, 408, 15, '#f7d9e2');
  fillCircle(ctx, 152, 408, 6, '#e8b84e');
  strokeLine(ctx, 152, 376, 152, 362, '#5a4028', 3.4);

  // Fox statue with a votive bib, guarding the steps.
  const fx = 338;
  const fy = 470;
  ctx.fillStyle = '#8d9499';
  ctx.fillRect(fx - 26, fy + 26, 52, 18);
  ctx.fillRect(fx - 20, fy + 16, 40, 12);
  fillEllipse(ctx, fx, fy + 44, 34, 6, 'rgba(60,80,55,0.45)');
  ctx.fillStyle = '#a8aeb3';
  ctx.beginPath();
  ctx.moveTo(fx - 18, fy + 18);
  ctx.quadraticCurveTo(fx - 24, fy - 16, fx - 6, fy - 26);
  ctx.lineTo(fx + 12, fy - 26);
  ctx.quadraticCurveTo(fx + 24, fy - 6, fx + 18, fy + 18);
  ctx.closePath();
  ctx.fill();
  // Tail curling round the side.
  ctx.strokeStyle = '#9aa1a6';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(fx + 16, fy + 14);
  ctx.quadraticCurveTo(fx + 38, fy + 2, fx + 30, fy - 24);
  ctx.stroke();
  fillCircle(ctx, fx + 30, fy - 27, 7, '#c6ccd1');
  // Head, ears, muzzle.
  fillCircle(ctx, fx + 2, fy - 36, 15, '#aeb4ba');
  fillTriangle(ctx, fx - 12, fy - 44, fx - 4, fy - 62, fx + 2, fy - 46, '#aeb4ba');
  fillTriangle(ctx, fx + 6, fy - 46, fx + 14, fy - 62, fx + 17, fy - 43, '#aeb4ba');
  fillTriangle(ctx, fx - 8, fy - 46, fx - 4, fy - 56, fx, fy - 47, '#6e757b');
  fillTriangle(ctx, fx + 9, fy - 47, fx + 13, fy - 56, fx + 15, fy - 45, '#6e757b');
  fillEllipse(ctx, fx + 4, fy - 28, 9, 6.5, '#c6ccd1');
  fillCircle(ctx, fx + 4, fy - 31, 2.6, '#3a3f45');
  fillCircle(ctx, fx - 4, fy - 38, 2.4, '#3a3f45');
  fillCircle(ctx, fx + 11, fy - 38, 2.4, '#3a3f45');
  const bib = changed.has('fox-bib-colour') ? '#2a6ba8' : '#c0392b';
  ctx.fillStyle = bib;
  ctx.beginPath();
  ctx.moveTo(fx - 11, fy - 22);
  ctx.lineTo(fx + 15, fy - 22);
  ctx.lineTo(fx + 2, fy + 6);
  ctx.closePath();
  ctx.fill();
  fillCircle(ctx, fx + 2, fy - 12, 4, '#f7f2e4');

  // Koi pond, lower left.
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(150, 502, 142, 40, 0, 0, Math.PI * 2);
  ctx.clip();
  verticalGradient(ctx, 8, 462, 284, 80, [[0, '#5e8f96'], [1, '#38636e']]);
  ctx.strokeStyle = 'rgba(255,255,255,0.4)';
  ctx.lineWidth = 1.6;
  const ripples = seededRandom(3311);
  for (let i = 0; i < 12; i++) {
    ctx.beginPath();
    ctx.arc(30 + ripples() * 240, 476 + ripples() * 48, 8 + ripples() * 18, ripples() * 3, ripples() * 3 + 1.6);
    ctx.stroke();
  }
  const koi = (x, y, tone, flip) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip, 1);
    fillEllipse(ctx, 0, 0, 24, 8, tone);
    fillTriangle(ctx, -22, 0, -36, -10, -36, 10, tone);
    fillCircle(ctx, 6, -2, 6, 'rgba(255,255,255,0.75)');
    fillCircle(ctx, 16, -2, 2, '#20242e');
    ctx.restore();
  };
  if (!changed.has('koi-gone')) koi(196, 488, '#e8862e', 1);
  koi(96, 514, '#f2ede2', -1);
  koi(238, 522, '#d64541', 1);
  // Lily pads and one lotus.
  for (const [lx, ly, lr] of [[62, 486, 17], [262, 492, 14], [140, 528, 15]]) {
    ctx.fillStyle = '#3e7a4e';
    ctx.beginPath();
    ctx.arc(lx, ly, lr, 0.5, Math.PI * 2 - 0.5);
    ctx.lineTo(lx, ly);
    ctx.closePath();
    ctx.fill();
  }
  for (let i = -1; i <= 1; i++) {
    fillEllipse(ctx, 62 + i * 8, 478 - Math.abs(i) * -3, 6, 10, '#f4a8c4');
  }
  fillCircle(ctx, 62, 480, 4, '#ffd93d');
  ctx.restore();
  ctx.strokeStyle = '#7d848a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(150, 502, 142, 40, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Shrine cat sitting by the sign, tail curled.
  if (!changed.has('cat-gone')) {
    const cx = 512;
    const cy = 452;
    fillEllipse(ctx, cx, cy + 26, 30, 6, 'rgba(60,80,55,0.45)');
    ctx.strokeStyle = '#e8e2d4';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx + 16, cy + 20);
    ctx.quadraticCurveTo(cx + 42, cy + 22, cx + 38, cy - 4);
    ctx.stroke();
    ctx.strokeStyle = '#c96a3a';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(cx + 39, cy + 6);
    ctx.quadraticCurveTo(cx + 40, cy - 1, cx + 38, cy - 4);
    ctx.stroke();
    fillEllipse(ctx, cx, cy + 8, 20, 19, '#f2ede2');
    fillCircle(ctx, cx - 8, cy - 2, 9, '#e0a05a');
    fillCircle(ctx, cx, cy - 18, 14, '#f2ede2');
    fillTriangle(ctx, cx - 12, cy - 26, cx - 10, cy - 40, cx - 2, cy - 29, '#f2ede2');
    fillTriangle(ctx, cx + 3, cy - 29, cx + 11, cy - 40, cx + 13, cy - 25, '#f2ede2');
    fillTriangle(ctx, cx - 9, cy - 28, cx - 8, cy - 36, cx - 4, cy - 29, '#f4a8c4');
    fillTriangle(ctx, cx + 6, cy - 29, cx + 10, cy - 36, cx + 11, cy - 27, '#f4a8c4');
    fillCircle(ctx, cx - 5, cy - 19, 2.2, '#20242e');
    fillCircle(ctx, cx + 6, cy - 19, 2.2, '#20242e');
    fillTriangle(ctx, cx - 2, cy - 14, cx + 3, cy - 14, cx, cy - 11, '#e56b8c');
    ctx.strokeStyle = '#c0392b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy - 8, 11, 0.25, Math.PI - 0.25);
    ctx.stroke();
    fillCircle(ctx, cx, cy + 1, 4.4, '#e8b84e');
    fillEllipse(ctx, cx - 10, cy + 25, 8, 4.4, '#f2ede2');
    fillEllipse(ctx, cx + 10, cy + 25, 8, 4.4, '#f2ede2');
  }

  // Wooden sign by the pond path.
  strokeLine(ctx, 548, 502, 548, 536, '#5a4028', 6);
  drawSign(ctx, 502, 488, 90, 28, changed.has('sign-number') ? 'SHRINE 2' : 'SHRINE 5', '#4a3421', '#ffe9b8', 13.5);

  // Drifting petals, seeded so both panels match petal for petal.
  const petals = seededRandom(2026);
  ctx.save();
  for (let i = 0; i < 90; i++) {
    const x = petals() * 604;
    const y = petals() * 548;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(petals() * Math.PI);
    ctx.globalAlpha = 0.45 + petals() * 0.55;
    fillEllipse(ctx, 0, 0, 4.6, 2.6, petals() > 0.5 ? '#fcd9e6' : '#f4b8cf');
    ctx.restore();
  }
  ctx.restore();
}

export function paintShrineScene(ctx, changed) {
  paintSkyAndPagoda(ctx, changed);
  paintShrineGrounds(ctx, changed);
  paintForeground(ctx, changed);
}
