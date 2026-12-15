// Scene: an autumn maple town at golden hour. A church spire, gabled
// houses, a stone bridge over the river, pumpkins and falling leaves.
// Painted into a 604x548 panel; `changed` names this panel's differences.

import {
  verticalGradient, radialGlow, fillCircle, fillEllipse, fillTriangle,
  strokeLine, drawWindow, drawLantern, drawBird, drawSign, seededRandom,
  fillRoundedRect, drawCrate,
} from '../scene-kit.js';

export const MAPLE_DIFFERENCES = [
  { id: 'weathervane-gone', x: 492, y: 78, r: 36, label: 'The church weathervane is missing' },
  { id: 'crow-gone', x: 92, y: 198, r: 38, label: 'The crow left its branch' },
  { id: 'kite-gone', x: 226, y: 84, r: 38, label: 'The kite is gone from the sky' },
  { id: 'house-window-dark', x: 150, y: 300, r: 34, label: 'A house window went dark' },
  { id: 'smoke-gone', x: 288, y: 208, r: 38, label: 'The chimney smoke stopped' },
  { id: 'awning-colour', x: 398, y: 318, r: 38, label: 'The shop awning changed colour' },
  { id: 'pumpkin-gone', x: 88, y: 464, r: 38, label: 'The big pumpkin is missing' },
  { id: 'bicycle-gone', x: 456, y: 472, r: 40, label: 'The bicycle is missing' },
  { id: 'bridge-lantern-dark', x: 302, y: 424, r: 34, label: 'A bridge lantern went out' },
  { id: 'duck-gone', x: 188, y: 504, r: 36, label: 'The duck left the river' },
  { id: 'sign-number', x: 552, y: 382, r: 36, label: 'The town sign number changed' },
  { id: 'scarecrow-hat-colour', x: 356, y: 462, r: 36, label: 'The scarecrow changed its hat' },
];

function mapleTree(ctx, x, baseY, h, seed, tones) {
  const rand = seededRandom(seed);
  ctx.strokeStyle = '#4a3220';
  ctx.lineCap = 'round';
  ctx.lineWidth = h * 0.08;
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.quadraticCurveTo(x + h * 0.05, baseY - h * 0.4, x, baseY - h * 0.58);
  ctx.stroke();
  ctx.lineWidth = h * 0.045;
  for (const [dx, dy] of [[-0.36, -0.86], [-0.08, -1.0], [0.3, -0.9], [0.42, -0.68]]) {
    ctx.beginPath();
    ctx.moveTo(x, baseY - h * 0.55);
    ctx.quadraticCurveTo(x + dx * h * 0.55, baseY + dy * h * 0.8, x + dx * h, baseY + dy * h);
    ctx.stroke();
  }
  const puffs = [];
  for (let i = 0; i < 52; i++) {
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand());
    puffs.push({
      x: x + Math.cos(a) * d * h * 0.55,
      y: baseY - h * 0.88 + Math.sin(a) * d * h * 0.32,
      r: h * (0.1 + rand() * 0.12),
      tone: tones[Math.floor(rand() * tones.length)],
    });
  }
  puffs.sort((p, q) => p.y - q.y);
  for (const puff of puffs) {
    fillCircle(ctx, puff.x, puff.y + 5, puff.r, 'rgba(120,50,20,0.55)');
    fillCircle(ctx, puff.x, puff.y, puff.r, puff.tone);
    fillCircle(ctx, puff.x - puff.r * 0.3, puff.y - puff.r * 0.35, puff.r * 0.5, 'rgba(255,220,160,0.5)');
  }
}

function paintSkyAndHills(ctx, changed) {
  verticalGradient(ctx, 0, 0, 604, 548, [
    [0, '#5a6fae'], [0.3, '#b07a8e'], [0.52, '#e89a6a'], [0.74, '#f7c98a'], [1, '#f2ddae'],
  ]);
  radialGlow(ctx, 150, 236, 150, 'rgba(255,190,110,0.9)', 0.85);
  fillCircle(ctx, 150, 236, 40, '#ffdf9e');
  fillCircle(ctx, 150, 236, 32, '#fff3cf');
  const cloud = (x, y, w, tone, alpha) => {
    ctx.save();
    ctx.globalAlpha = alpha;
    fillEllipse(ctx, x, y, w, 12, tone);
    fillEllipse(ctx, x - w * 0.42, y + 7, w * 0.58, 9, tone);
    fillEllipse(ctx, x + w * 0.46, y + 6, w * 0.52, 8, tone);
    ctx.restore();
  };
  cloud(360, 58, 96, '#e8b4a8', 0.7);
  cloud(96, 96, 70, '#d9a8b4', 0.6);
  cloud(520, 150, 64, '#f2c49b', 0.6);

  if (!changed.has('kite-gone')) {
    // A diamond kite with a bow tail, string running off-frame.
    const kx = 226;
    const ky = 84;
    ctx.strokeStyle = 'rgba(60,44,40,0.65)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(kx, ky + 10);
    ctx.quadraticCurveTo(kx - 60, ky + 90, kx - 130, ky + 190);
    ctx.stroke();
    fillTriangle(ctx, kx, ky - 34, kx - 26, ky, kx, ky, '#d64541');
    fillTriangle(ctx, kx, ky - 34, kx + 26, ky, kx, ky, '#f2b84e');
    fillTriangle(ctx, kx - 26, ky, kx, ky + 40, kx, ky, '#2a8a8f');
    fillTriangle(ctx, kx + 26, ky, kx, ky + 40, kx, ky, '#7a3a8f');
    strokeLine(ctx, kx, ky - 34, kx, ky + 40, 'rgba(60,40,30,0.6)', 2);
    strokeLine(ctx, kx - 26, ky, kx + 26, ky, 'rgba(60,40,30,0.6)', 2);
    ctx.strokeStyle = 'rgba(60,44,40,0.7)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(kx, ky + 40);
    ctx.quadraticCurveTo(kx + 22, ky + 74, kx + 4, ky + 108);
    ctx.stroke();
    for (let i = 0; i < 4; i++) {
      const bx = kx + 12 - i * 3 + Math.sin(i * 1.7) * 8;
      const by = ky + 56 + i * 17;
      const tone = ['#d64541', '#f2b84e', '#2a8a8f', '#e56b9c'][i];
      fillTriangle(ctx, bx, by, bx - 11, by - 6, bx - 11, by + 7, tone);
      fillTriangle(ctx, bx, by, bx + 11, by - 6, bx + 11, by + 7, tone);
    }
  }
  drawBird(ctx, 420, 96, 10, '#4a3a4e');
  drawBird(ctx, 462, 122, 8, '#5a4652', -1);
  drawBird(ctx, 60, 170, 9, '#4a3a4e');

  // Layered autumn hills.
  const hill = (baseY, tone, seed, amp) => {
    const rand = seededRandom(seed);
    ctx.fillStyle = tone;
    ctx.beginPath();
    ctx.moveTo(0, baseY);
    for (let x = 0; x <= 604; x += 76) {
      ctx.quadraticCurveTo(x + 38, baseY - amp * (0.5 + rand()), x + 76, baseY - amp * rand() * 0.5);
    }
    ctx.lineTo(604, 548);
    ctx.lineTo(0, 548);
    ctx.closePath();
    ctx.fill();
  };
  hill(318, '#a85a4a', 7101, 64);
  hill(356, '#8f5a3e', 7102, 48);
  // Speckled foliage on the far hill.
  const speckle = seededRandom(7103);
  const tones = ['#c96a3a', '#d98a3a', '#a83a2e', '#e8b84e', '#8f4a2e'];
  for (let i = 0; i < 130; i++) {
    ctx.save();
    ctx.globalAlpha = 0.5 + speckle() * 0.5;
    fillCircle(ctx, speckle() * 604, 262 + speckle() * 96, 3 + speckle() * 6, tones[Math.floor(speckle() * tones.length)]);
    ctx.restore();
  }
}

function paintTown(ctx, changed) {
  verticalGradient(ctx, 0, 348, 604, 200, [[0, '#9a7a4a'], [0.45, '#7d6a42'], [1, '#5e5638']]);
  // Cobbled main street running to the bridge.
  ctx.fillStyle = '#a89880';
  ctx.beginPath();
  ctx.moveTo(196, 548);
  ctx.lineTo(262, 408);
  ctx.lineTo(352, 408);
  ctx.lineTo(428, 548);
  ctx.closePath();
  ctx.fill();
  const cobbles = seededRandom(4404);
  for (let i = 0; i < 90; i++) {
    const t = cobbles();
    const y = 416 + t * 126;
    const half = 40 + t * 66;
    const x = 307 + (cobbles() * 2 - 1) * half;
    fillEllipse(ctx, x, y, 7 + t * 8, 3.4 + t * 3, cobbles() > 0.5 ? '#b8a88e' : '#96876e');
  }

  const house = (x, y, w, h, wall, roof, windows) => {
    fillEllipse(ctx, x + w / 2, y + h + 7, w * 0.62, 8, 'rgba(70,55,35,0.4)');
    ctx.fillStyle = wall;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(255,230,190,0.16)';
    ctx.fillRect(x, y, w * 0.3, h);
    ctx.strokeStyle = 'rgba(74,50,30,0.5)';
    ctx.lineWidth = 2.6;
    ctx.strokeRect(x + 1.5, y + 1.5, w - 3, h - 3);
    fillTriangle(ctx, x - 12, y + 4, x + w + 12, y + 4, x + w / 2, y - h * 0.66, roof);
    ctx.fillStyle = 'rgba(255,220,180,0.3)';
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y - h * 0.66);
    ctx.lineTo(x + w + 12, y + 4);
    ctx.lineTo(x + w * 0.72, y + 4);
    ctx.closePath();
    ctx.fill();
    windows.forEach(([wx, wy, lit]) => drawWindow(ctx, x + wx, y + wy, 16, 20, lit));
    ctx.fillStyle = '#4a3220';
    ctx.fillRect(x + w / 2 - 10, y + h - 38, 20, 38);
    fillCircle(ctx, x + w / 2 + 6, y + h - 19, 2.2, '#ffd98a');
    // Flower box under the door-side window.
    ctx.fillStyle = '#6e4a2a';
    ctx.fillRect(x + 8, y + h - 44, 30, 8);
    for (let i = 0; i < 5; i++) fillCircle(ctx, x + 13 + i * 6, y + h - 47, 3.6, ['#d64541', '#e8b84e', '#e56b9c'][i % 3]);
  };

  const tones = ['#d96a2e', '#e8862e', '#c0392b', '#e8b84e', '#b84c2e'];
  mapleTree(ctx, 46, 424, 196, 6101, tones);
  mapleTree(ctx, 572, 430, 158, 6102, tones);
  mapleTree(ctx, 222, 416, 112, 6103, tones);

  house(84, 282, 116, 96, '#e8d3ae', '#8f3a2e', [
    [52, 16, !changed.has('house-window-dark')], [86, 16, true],
  ]);
  house(228, 296, 108, 88, '#dcc39a', '#6e4a3a', [[14, 16, true], [78, 16, false]]);
  // Shop with a striped awning.
  house(352, 290, 104, 92, '#e2cfae', '#7a3a3a', [[12, 14, true], [76, 14, true]]);
  const awning = changed.has('awning-colour') ? '#2a7a8f' : '#c0392b';
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? '#f7f2e4' : awning;
    ctx.beginPath();
    ctx.moveTo(360 + i * 15, 318);
    ctx.lineTo(375 + i * 15, 318);
    ctx.lineTo(379 + i * 15, 340);
    ctx.lineTo(356 + i * 15, 340);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(90,50,30,0.35)';
  ctx.fillRect(356, 340, 96, 5);
  // Shop window with jars.
  ctx.fillStyle = '#2a2118';
  ctx.fillRect(372, 348, 64, 30);
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(375, 351, 58, 24);
  for (let i = 0; i < 4; i++) {
    fillRoundedRect(ctx, 380 + i * 14, 358, 9, 14, 3, ['#c96a3a', '#8f3a2e', '#e8b84e', '#6e8a4e'][i]);
  }
  drawCrate(ctx, 436, 356, 26);
  drawCrate(ctx, 442, 332, 22, '#966e48');

  // Chimney smoke on the middle house.
  ctx.fillStyle = '#8a5a48';
  ctx.fillRect(280, 238, 17, 34);
  ctx.fillStyle = '#6e4636';
  ctx.fillRect(277, 233, 23, 7);
  if (!changed.has('smoke-gone')) {
    ctx.save();
    ctx.globalAlpha = 0.55;
    fillEllipse(ctx, 288, 220, 10, 7, '#f7ead8');
    fillEllipse(ctx, 300, 202, 14, 9, '#f7ead8');
    fillEllipse(ctx, 316, 182, 19, 12, '#f7ead8');
    ctx.restore();
  }

  // Church with a tall spire on the right.
  const cx = 492;
  fillEllipse(ctx, cx, 402, 62, 9, 'rgba(70,55,35,0.4)');
  ctx.fillStyle = '#efe4d0';
  ctx.fillRect(cx - 44, 300, 88, 98);
  ctx.fillStyle = 'rgba(160,120,90,0.25)';
  ctx.fillRect(cx + 18, 300, 26, 98);
  fillTriangle(ctx, cx - 54, 302, cx + 54, 302, cx, 252, '#5a4a5e');
  // Arched stained window.
  radialGlow(ctx, cx, 336, 40, 'rgba(255,190,90,0.65)', 0.6);
  ctx.fillStyle = '#3a2c1c';
  ctx.beginPath();
  ctx.arc(cx, 322, 15, Math.PI, 0);
  ctx.rect(cx - 15, 322, 30, 34);
  ctx.fill();
  ctx.fillStyle = '#e8a94e';
  ctx.beginPath();
  ctx.arc(cx, 322, 11.5, Math.PI, 0);
  ctx.rect(cx - 11.5, 322, 23, 30);
  ctx.fill();
  ctx.fillStyle = '#b84c6e';
  fillCircle(ctx, cx, 326, 6, '#b84c6e');
  strokeLine(ctx, cx, 312, cx, 352, 'rgba(58,44,28,0.8)', 2.2);
  ctx.fillStyle = '#4a3220';
  ctx.beginPath();
  ctx.arc(cx, 372, 12, Math.PI, 0);
  ctx.rect(cx - 12, 372, 24, 26);
  ctx.fill();
  // Spire tower.
  ctx.fillStyle = '#e6d8c2';
  ctx.fillRect(cx - 17, 196, 34, 66);
  drawWindow(ctx, cx - 7, 214, 14, 20, true);
  fillTriangle(ctx, cx - 24, 198, cx + 24, 198, cx, 104, '#4a3f52');
  ctx.fillStyle = 'rgba(255,220,180,0.25)';
  fillTriangle(ctx, cx, 104, cx + 24, 198, cx + 8, 198, 'rgba(255,220,180,0.25)');
  if (!changed.has('weathervane-gone')) {
    strokeLine(ctx, cx, 104, cx, 66, '#2c2438', 3);
    fillCircle(ctx, cx, 88, 4, '#e8b84e');
    // Rooster silhouette.
    ctx.fillStyle = '#2c2438';
    fillEllipse(ctx, cx + 2, 74, 13, 7, '#2c2438');
    fillCircle(ctx, cx + 14, 66, 5.5, '#2c2438');
    fillTriangle(ctx, cx + 18, 64, cx + 18, 69, cx + 27, 67, '#2c2438');
    fillCircle(ctx, cx + 13, 60, 3, '#c0392b');
    ctx.strokeStyle = '#2c2438';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    for (const [dx, dy] of [[-20, -14], [-24, -6], [-21, 2]]) {
      ctx.beginPath();
      ctx.moveTo(cx - 8, 72);
      ctx.quadraticCurveTo(cx + dx, 72 + dy * 0.5, cx + dx - 4, 72 + dy);
      ctx.stroke();
    }
    strokeLine(ctx, cx - 20, 92, cx + 20, 92, '#2c2438', 2.4);
    fillTriangle(ctx, cx + 20, 92, cx + 12, 88, cx + 12, 96, '#2c2438');
  }


  // Crow perched on the big maple's limb.
  if (!changed.has('crow-gone')) {
    const x = 92;
    const y = 198;
    strokeLine(ctx, x - 34, y + 22, x + 30, y + 14, '#4a3220', 5);
    fillEllipse(ctx, x, y, 19, 12, '#24242e');
    fillCircle(ctx, x + 16, y - 10, 9, '#24242e');
    fillTriangle(ctx, x + 23, y - 13, x + 23, y - 6, x + 38, y - 9, '#3a3a42');
    fillCircle(ctx, x + 18, y - 12, 2.2, '#ffd93d');
    ctx.fillStyle = '#34343f';
    ctx.beginPath();
    ctx.moveTo(x - 14, y - 6);
    ctx.quadraticCurveTo(x + 2, y - 14, x + 12, y - 2);
    ctx.quadraticCurveTo(x, y + 8, x - 12, y + 6);
    ctx.closePath();
    ctx.fill();
    fillTriangle(ctx, x - 16, y + 2, x - 40, y + 16, x - 14, y + 12, '#1c1c24');
    strokeLine(ctx, x - 4, y + 11, x - 4, y + 19, '#3a3a42', 2.6);
    strokeLine(ctx, x + 6, y + 11, x + 6, y + 18, '#3a3a42', 2.6);
  }
}

function paintForeground(ctx, changed) {
  // River across the bottom with sunset reflections.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 462);
  ctx.quadraticCurveTo(200, 446, 400, 458);
  ctx.quadraticCurveTo(520, 466, 604, 456);
  ctx.lineTo(604, 548);
  ctx.lineTo(0, 548);
  ctx.closePath();
  ctx.clip();
  verticalGradient(ctx, 0, 446, 604, 102, [[0, '#7a9ab8'], [0.4, '#5e84a8'], [1, '#3e6288']]);
  const sparkle = seededRandom(9902);
  for (let i = 0; i < 70; i++) {
    ctx.save();
    ctx.globalAlpha = 0.25 + sparkle() * 0.55;
    ctx.fillStyle = sparkle() > 0.45 ? '#ffd98a' : '#d9ecfa';
    ctx.fillRect(sparkle() * 604, 462 + sparkle() * 78, 10 + sparkle() * 26, 2.4);
    ctx.restore();
  }
  ctx.restore();

  // Near bank the foreground stands on, below the river.
  ctx.fillStyle = '#77804a';
  ctx.beginPath();
  ctx.moveTo(0, 522);
  ctx.quadraticCurveTo(200, 508, 400, 518);
  ctx.quadraticCurveTo(520, 524, 604, 516);
  ctx.lineTo(604, 548);
  ctx.lineTo(0, 548);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,220,170,0.18)';
  ctx.fillRect(0, 514, 604, 4);

  // Stone bridge where the street crosses.
  ctx.fillStyle = '#8d8578';
  ctx.beginPath();
  ctx.moveTo(226, 470);
  ctx.quadraticCurveTo(302, 424, 378, 470);
  ctx.lineTo(378, 492);
  ctx.quadraticCurveTo(302, 452, 226, 492);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(70,62,50,0.55)';
  ctx.lineWidth = 1.8;
  for (let i = 0; i < 7; i++) {
    const x = 240 + i * 21;
    strokeLine(ctx, x, 452 - Math.sin((i / 6) * Math.PI) * 14, x, 484 - Math.sin((i / 6) * Math.PI) * 12, 'rgba(70,62,50,0.55)', 1.8);
  }
  // Parapet and its two lanterns.
  ctx.strokeStyle = '#7d7568';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(226, 462);
  ctx.quadraticCurveTo(302, 418, 378, 462);
  ctx.stroke();
  const bridgeLantern = (x, y, lit) => {
    strokeLine(ctx, x, y + 30, x, y, '#3a3244', 5);
    drawLantern(ctx, x, y - 14, lit, 1.1);
  };
  bridgeLantern(302, 424, !changed.has('bridge-lantern-dark'));
  bridgeLantern(246, 444, true);
  bridgeLantern(358, 444, true);

  // Duck paddling under the bridge.
  if (!changed.has('duck-gone')) {
    const x = 188;
    const y = 504;
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(x, y + 10, 34, 7, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(x, y + 10, 50, 10, 0, 0.3, Math.PI - 0.3);
    ctx.stroke();
    fillEllipse(ctx, x, y, 24, 13, '#8a6a4a');
    fillEllipse(ctx, x - 4, y - 3, 15, 8, '#6e5238');
    fillTriangle(ctx, x - 20, y - 4, x - 34, y - 14, x - 16, y + 4, '#6e5238');
    fillCircle(ctx, x + 20, y - 14, 10, '#2e7a5e');
    fillEllipse(ctx, x + 33, y - 12, 9, 4.4, '#e8b84e');
    fillCircle(ctx, x + 23, y - 17, 2.2, '#20242e');
    ctx.strokeStyle = '#f2ede2';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.arc(x + 14, y - 6, 8, 0.4, 2.2);
    ctx.stroke();
  }
  // Two ducklings trailing.
  for (const [dx, dy] of [[128, 522], [96, 510]]) {
    fillEllipse(ctx, dx, dy, 13, 8, '#e8cf6e');
    fillCircle(ctx, dx + 11, dy - 8, 6.5, '#e8cf6e');
    fillEllipse(ctx, dx + 19, dy - 7, 5.5, 2.8, '#e8862e');
    fillCircle(ctx, dx + 13, dy - 10, 1.6, '#20242e');
  }

  // Pumpkin patch, lower left.
  const pumpkin = (x, y, r) => {
    fillEllipse(ctx, x, y + r * 0.72, r * 1.05, r * 0.28, 'rgba(70,55,35,0.4)');
    fillEllipse(ctx, x, y, r, r * 0.82, '#e07a26');
    ctx.strokeStyle = 'rgba(150,70,20,0.65)';
    ctx.lineWidth = 2.4;
    for (const f of [-0.62, -0.3, 0, 0.3, 0.62]) {
      ctx.beginPath();
      ctx.ellipse(x, y, Math.abs(f) * r + 2, r * 0.8, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,220,170,0.4)';
    ctx.beginPath();
    ctx.ellipse(x - r * 0.35, y - r * 0.35, r * 0.3, r * 0.2, -0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#4e6d3a';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y - r * 0.78);
    ctx.quadraticCurveTo(x + 4, y - r * 1.05, x + 12, y - r * 1.08);
    ctx.stroke();
  };
  if (!changed.has('pumpkin-gone')) pumpkin(88, 464, 34);
  pumpkin(150, 488, 22);
  pumpkin(44, 500, 18);
  // Hay bale beside them.
  fillCircle(ctx, 196, 466, 24, '#d9b25e');
  ctx.strokeStyle = 'rgba(150,110,50,0.7)';
  ctx.lineWidth = 2.2;
  for (const r of [18, 12, 6]) {
    ctx.beginPath();
    ctx.arc(196, 466, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Scarecrow watching the patch.
  const sx = 356;
  const sy = 486;
  strokeLine(ctx, sx, sy + 44, sx, sy - 44, '#6e4a2a', 6);
  strokeLine(ctx, sx - 36, sy - 26, sx + 36, sy - 30, '#6e4a2a', 5);
  ctx.fillStyle = '#b84c3a';
  ctx.beginPath();
  ctx.moveTo(sx - 17, sy - 34);
  ctx.lineTo(sx + 17, sy - 34);
  ctx.lineTo(sx + 21, sy + 16);
  ctx.lineTo(sx - 21, sy + 16);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(247,242,228,0.7)';
  for (let i = 0; i < 3; i++) ctx.fillRect(sx - 18 + i * 13, sy - 34, 4, 50);
  ctx.fillRect(sx - 19, sy - 16, 38, 4);
  ctx.fillRect(sx - 20, sy + 2, 40, 4);
  ctx.fillStyle = '#3e5a7a';
  ctx.fillRect(sx - 15, sy + 16, 13, 30);
  ctx.fillRect(sx + 3, sy + 16, 13, 30);
  // Straw hands and collar.
  ctx.strokeStyle = '#e8cf6e';
  ctx.lineWidth = 3;
  for (const hx of [sx - 36, sx + 36]) {
    for (let i = -1; i <= 1; i++) strokeLine(ctx, hx, sy - 28, hx + i * 7, sy - 14, '#e8cf6e', 3);
  }
  fillCircle(ctx, sx, sy - 48, 15, '#e8cf9e');
  fillCircle(ctx, sx - 5, sy - 50, 2.2, '#20242e');
  fillCircle(ctx, sx + 5, sy - 50, 2.2, '#20242e');
  ctx.strokeStyle = '#8a5a34';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(sx, sy - 44, 7, 0.3, Math.PI - 0.3);
  ctx.stroke();
  const hat = changed.has('scarecrow-hat-colour') ? '#7a3a8f' : '#d9a83e';
  fillEllipse(ctx, sx, sy - 60, 26, 7, hat);
  ctx.fillStyle = hat;
  ctx.beginPath();
  ctx.moveTo(sx - 14, sy - 60);
  ctx.quadraticCurveTo(sx, sy - 86, sx + 14, sy - 60);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8f3a2e';
  ctx.fillRect(sx - 14, sy - 65, 28, 6);

  // Bicycle leaning by the shop wall.
  if (!changed.has('bicycle-gone')) {
    const bx = 456;
    const by = 492;
    fillEllipse(ctx, bx, by + 22, 58, 6, 'rgba(70,55,35,0.4)');
    const wheel = (x) => {
      ctx.strokeStyle = '#2c2c34';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(x, by, 21, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(200,205,215,0.8)';
      ctx.lineWidth = 1.4;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        strokeLine(ctx, x, by, x + Math.cos(a) * 19, by + Math.sin(a) * 19, 'rgba(200,205,215,0.8)', 1.4);
      }
      fillCircle(ctx, x, by, 3.4, '#8b93a5');
    };
    wheel(bx - 36);
    wheel(bx + 38);
    ctx.strokeStyle = '#2a7a6e';
    ctx.lineWidth = 4.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx - 36, by);
    ctx.lineTo(bx - 8, by - 34);
    ctx.lineTo(bx + 30, by - 36);
    ctx.lineTo(bx + 38, by);
    ctx.moveTo(bx - 8, by - 34);
    ctx.lineTo(bx + 2, by);
    ctx.lineTo(bx + 30, by - 36);
    ctx.moveTo(bx - 36, by);
    ctx.lineTo(bx + 2, by);
    ctx.stroke();
    strokeLine(ctx, bx - 14, by - 40, bx - 2, by - 40, '#4a3220', 6);
    strokeLine(ctx, bx + 30, by - 36, bx + 34, by - 48, '#3a3a42', 4);
    ctx.strokeStyle = '#3a3a42';
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.arc(bx + 38, by - 48, 9, Math.PI * 0.9, Math.PI * 1.9);
    ctx.stroke();
    // Basket with baguettes.
    ctx.fillStyle = '#a9764a';
    ctx.beginPath();
    ctx.moveTo(bx + 34, by - 44);
    ctx.lineTo(bx + 62, by - 44);
    ctx.lineTo(bx + 57, by - 22);
    ctx.lineTo(bx + 39, by - 22);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(90,60,36,0.7)';
    ctx.lineWidth = 1.8;
    for (let i = 0; i < 3; i++) strokeLine(ctx, bx + 37 + i * 8, by - 44, bx + 41 + i * 7, by - 22, 'rgba(90,60,36,0.7)', 1.8);
    ctx.save();
    ctx.translate(bx + 46, by - 52);
    ctx.rotate(0.5);
    fillRoundedRect(ctx, -4, -20, 8, 26, 4, '#e8b84e');
    ctx.restore();
    ctx.save();
    ctx.translate(bx + 54, by - 50);
    ctx.rotate(0.85);
    fillRoundedRect(ctx, -4, -18, 8, 24, 4, '#d9a83e');
    ctx.restore();
  }

  // Town sign near the church.
  strokeLine(ctx, 552, 382, 552, 424, '#5a4028', 6);
  drawSign(ctx, 512, 368, 80, 28, changed.has('sign-number') ? 'MAPLE 9' : 'MAPLE 4', '#4a3421', '#ffe9b8', 15);

  // Falling maple leaves, seeded so both panels match.
  const leaves = seededRandom(1357);
  const leafTones = ['#d96a2e', '#e8b84e', '#c0392b', '#e8862e'];
  for (let i = 0; i < 80; i++) {
    const x = leaves() * 604;
    const y = leaves() * 548;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(leaves() * Math.PI * 2);
    ctx.globalAlpha = 0.5 + leaves() * 0.5;
    const s = 4 + leaves() * 4;
    ctx.fillStyle = leafTones[Math.floor(leaves() * leafTones.length)];
    ctx.beginPath();
    for (let p = 0; p < 10; p++) {
      const r = p % 2 === 0 ? s : s * 0.45;
      const a = (p / 10) * Math.PI * 2;
      if (p === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

export function paintMapleScene(ctx, changed) {
  paintSkyAndHills(ctx, changed);
  paintTown(ctx, changed);
  paintForeground(ctx, changed);
}
