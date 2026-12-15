// Scene: an aurora ice camp under a deep polar night. Green ribbons over
// snow peaks, glowing tents, a campfire, a telescope and a reindeer.
// Painted into a 604x548 panel; `changed` names this panel's differences.

import {
  verticalGradient, radialGlow, fillCircle, fillEllipse, fillTriangle,
  strokeLine, drawLantern, drawPine, drawStars, drawCrescentMoon,
  drawSign, seededRandom, fillRoundedRect, drawBunting,
} from '../scene-kit.js';

export const AURORA_DIFFERENCES = [
  { id: 'shooting-star-gone', x: 142, y: 82, r: 40, label: 'The shooting star vanished' },
  { id: 'moon-phase', x: 528, y: 76, r: 38, label: 'The moon changed its phase' },
  { id: 'tent-flag-gone', x: 148, y: 318, r: 36, label: 'The tent flag is missing' },
  { id: 'campfire-gone', x: 302, y: 452, r: 40, label: 'The campfire went out' },
  { id: 'telescope-gone', x: 462, y: 398, r: 38, label: 'The telescope is missing' },
  { id: 'reindeer-gone', x: 522, y: 472, r: 40, label: 'The reindeer wandered off' },
  { id: 'bunting-flag-gone', x: 232, y: 300, r: 36, label: 'A bunting flag is missing' },
  { id: 'igloo-window-dark', x: 86, y: 452, r: 36, label: 'The igloo window went dark' },
  { id: 'sled-gone', x: 392, y: 502, r: 40, label: 'The supply sled is missing' },
  { id: 'pine-gone', x: 54, y: 352, r: 40, label: 'A snowy pine is missing' },
  { id: 'owl-gone', x: 428, y: 288, r: 34, label: 'The owl left its pine' },
  { id: 'sign-number', x: 556, y: 352, r: 36, label: 'The camp sign number changed' },
];

function auroraRibbon(ctx, baseY, amp, tone, alpha, seed) {
  const rand = seededRandom(seed);
  ctx.save();
  // Curtain body: a wavy band with a soft vertical falloff.
  const g = ctx.createLinearGradient(0, baseY - amp, 0, baseY + amp * 2.4);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(0.35, tone);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-20, baseY + Math.sin(seed) * amp * 0.4);
  for (let x = -20; x <= 624; x += 54) {
    ctx.quadraticCurveTo(
      x + 27, baseY - amp * (0.4 + rand() * 0.9),
      x + 54, baseY + (rand() - 0.5) * amp * 0.7,
    );
  }
  for (let x = 624; x >= -20; x -= 54) {
    ctx.quadraticCurveTo(x - 27, baseY + amp * (1.1 + rand() * 0.7), x - 54, baseY + amp * 1.5);
  }
  ctx.closePath();
  ctx.fill();
  // Vertical rays shimmering through the curtain.
  ctx.globalAlpha = alpha * 0.5;
  ctx.strokeStyle = tone;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const x = rand() * 604;
    const top = baseY - amp * rand() * 0.7;
    ctx.beginPath();
    ctx.moveTo(x, top);
    ctx.quadraticCurveTo(x + 8, top + amp * 0.9, x + 2, top + amp * (1.5 + rand() * 0.7));
    ctx.stroke();
  }
  ctx.restore();
}

function paintSkyAndPeaks(ctx, changed) {
  verticalGradient(ctx, 0, 0, 604, 548, [
    [0, '#060a24'], [0.34, '#0e1a3e'], [0.58, '#1a2c52'], [0.8, '#2c4468'], [1, '#48648a'],
  ]);
  drawStars(ctx, 777001, 170, 604, 6, 300);
  drawStars(ctx, 777002, 60, 604, 200, 380, '#cfe4ff');

  auroraRibbon(ctx, 96, 52, 'rgba(80,255,170,0.55)', 0.75, 4101);
  auroraRibbon(ctx, 150, 44, 'rgba(90,220,255,0.4)', 0.6, 4102);
  auroraRibbon(ctx, 62, 36, 'rgba(190,120,255,0.32)', 0.5, 4103);

  drawCrescentMoon(ctx, 528, 76, 27, changed.has('moon-phase') ? 0.62 : 0.22);

  if (!changed.has('shooting-star-gone')) {
    const g = ctx.createLinearGradient(96, 108, 190, 58);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(1, 'rgba(255,255,255,0.95)');
    ctx.strokeStyle = g;
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(96, 108);
    ctx.lineTo(188, 60);
    ctx.stroke();
    radialGlow(ctx, 190, 59, 26, 'rgba(220,240,255,0.9)', 0.9);
    fillCircle(ctx, 190, 59, 4.2, '#ffffff');
  }

  // Snow peaks catching aurora light on their ridges.
  const peak = (cx, top, halfW, base, tone, shade) => {
    fillTriangle(ctx, cx - halfW, base, cx + halfW, base, cx, top, tone);
    fillTriangle(ctx, cx, top, cx + halfW, base, cx + halfW * 0.2, base, shade);
    ctx.fillStyle = '#dfeaf8';
    ctx.beginPath();
    ctx.moveTo(cx - halfW * 0.36, top + (base - top) * 0.36);
    ctx.lineTo(cx, top);
    ctx.lineTo(cx + halfW * 0.36, top + (base - top) * 0.36);
    ctx.lineTo(cx + halfW * 0.15, top + (base - top) * 0.27);
    ctx.lineTo(cx, top + (base - top) * 0.4);
    ctx.lineTo(cx - halfW * 0.16, top + (base - top) * 0.28);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(120,255,190,0.5)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx - halfW * 0.36, top + (base - top) * 0.36);
    ctx.lineTo(cx, top);
    ctx.lineTo(cx + halfW * 0.36, top + (base - top) * 0.36);
    ctx.stroke();
  };
  peak(120, 176, 190, 396, '#33456e', '#28385c');
  peak(348, 142, 210, 396, '#3d5280', '#304468');
  peak(560, 196, 160, 396, '#465e8c', '#384e76');
}

function snowyPine(ctx, x, baseY, h) {
  drawPine(ctx, x, baseY, h, '#1e463c', '#14302a');
  ctx.save();
  ctx.globalAlpha = 0.9;
  fillEllipse(ctx, x, baseY - h * 0.86, h * 0.1, 4, '#eef6ff');
  fillEllipse(ctx, x - h * 0.08, baseY - h * 0.58, h * 0.15, 4.6, '#eef6ff');
  fillEllipse(ctx, x + h * 0.06, baseY - h * 0.32, h * 0.18, 5, '#eef6ff');
  ctx.restore();
}

function paintCamp(ctx, changed) {
  // Snowfield with blue shadow drifts.
  verticalGradient(ctx, 0, 368, 604, 180, [[0, '#c9dcf2'], [0.45, '#e2eefb'], [1, '#f6fbff']]);
  ctx.fillStyle = 'rgba(130,165,220,0.4)';
  ctx.beginPath();
  ctx.moveTo(0, 424);
  ctx.quadraticCurveTo(180, 398, 360, 420);
  ctx.quadraticCurveTo(500, 436, 604, 420);
  ctx.lineTo(604, 548);
  ctx.lineTo(0, 548);
  ctx.closePath();
  ctx.fill();
  // Aurora sheen on the snow.
  ctx.save();
  ctx.globalAlpha = 0.16;
  fillEllipse(ctx, 200, 452, 190, 26, '#5effb0');
  fillEllipse(ctx, 460, 492, 170, 24, '#5ac8ff');
  ctx.restore();

  if (!changed.has('pine-gone')) snowyPine(ctx, 54, 424, 150);
  snowyPine(ctx, 118, 410, 104);
  snowyPine(ctx, 428, 404, 138);
  snowyPine(ctx, 486, 416, 100);
  snowyPine(ctx, 582, 428, 124);
  snowyPine(ctx, 262, 402, 88);

  // Owl watching from the tall pine.
  if (!changed.has('owl-gone')) {
    const x = 428;
    const y = 288;
    fillEllipse(ctx, x, y + 12, 15, 18, '#6e5238');
    fillEllipse(ctx, x, y + 16, 10, 12, '#e8dcc2');
    fillCircle(ctx, x, y - 6, 13, '#7d5f40');
    fillTriangle(ctx, x - 12, y - 14, x - 9, y - 26, x - 2, y - 16, '#7d5f40');
    fillTriangle(ctx, x + 3, y - 16, x + 10, y - 26, x + 12, y - 13, '#7d5f40');
    fillCircle(ctx, x - 6, y - 7, 5.6, '#f7f2e4');
    fillCircle(ctx, x + 6, y - 7, 5.6, '#f7f2e4');
    fillCircle(ctx, x - 6, y - 7, 2.8, '#20242e');
    fillCircle(ctx, x + 6, y - 7, 2.8, '#20242e');
    fillCircle(ctx, x - 5, y - 8, 1, '#ffffff');
    fillCircle(ctx, x + 7, y - 8, 1, '#ffffff');
    fillTriangle(ctx, x - 3, y - 1, x + 3, y - 1, x, y + 4, '#e8862e');
    ctx.strokeStyle = 'rgba(110,82,56,0.7)';
    ctx.lineWidth = 1.8;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(x, y + 10 + i * 7, 7 - i, 0.3, Math.PI - 0.3);
      ctx.stroke();
    }
    strokeLine(ctx, x - 6, y + 29, x - 6, y + 35, '#e8862e', 2.6);
    strokeLine(ctx, x + 6, y + 29, x + 6, y + 35, '#e8862e', 2.6);
  }

  // Dome tent, glowing from inside.
  const tent = (x, y, w, h, tone, dark) => {
    fillEllipse(ctx, x, y + 6, w * 0.62, 9, 'rgba(110,145,200,0.45)');
    radialGlow(ctx, x, y - h * 0.4, w * 0.72, 'rgba(255,190,90,0.55)', 0.65);
    ctx.fillStyle = tone;
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y);
    ctx.quadraticCurveTo(x - w / 2, y - h, x, y - h);
    ctx.quadraticCurveTo(x + w / 2, y - h, x + w / 2, y);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(x, y - h);
    ctx.quadraticCurveTo(x + w / 2, y - h, x + w / 2, y);
    ctx.lineTo(x + w * 0.16, y);
    ctx.quadraticCurveTo(x + w * 0.2, y - h * 0.7, x, y - h);
    ctx.closePath();
    ctx.fill();
    // Snow cap and seam lines.
    ctx.fillStyle = '#f2f8ff';
    ctx.beginPath();
    ctx.moveTo(x - w * 0.3, y - h * 0.86);
    ctx.quadraticCurveTo(x, y - h * 1.04, x + w * 0.3, y - h * 0.86);
    ctx.quadraticCurveTo(x, y - h * 0.74, x - w * 0.3, y - h * 0.86);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(60,40,30,0.45)';
    ctx.lineWidth = 2;
    for (const f of [-0.34, 0.34]) {
      ctx.beginPath();
      ctx.moveTo(x + f * w, y);
      ctx.quadraticCurveTo(x + f * w * 0.8, y - h * 0.62, x, y - h);
      ctx.stroke();
    }
    // Door flap, warm light spilling out.
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.moveTo(x - 15, y);
    ctx.quadraticCurveTo(x - 13, y - h * 0.52, x, y - h * 0.56);
    ctx.quadraticCurveTo(x + 13, y - h * 0.52, x + 15, y);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(x, y - h * 0.56);
    ctx.quadraticCurveTo(x + 13, y - h * 0.52, x + 15, y);
    ctx.lineTo(x + 3, y);
    ctx.closePath();
    ctx.fill();
    // Guy ropes and pegs.
    ctx.strokeStyle = 'rgba(240,246,255,0.75)';
    ctx.lineWidth = 1.8;
    strokeLine(ctx, x - w / 2 + 6, y - h * 0.3, x - w / 2 - 24, y + 2, 'rgba(240,246,255,0.75)', 1.8);
    strokeLine(ctx, x + w / 2 - 6, y - h * 0.3, x + w / 2 + 24, y + 2, 'rgba(240,246,255,0.75)', 1.8);
  };
  tent(148, 424, 138, 104, '#d96a2e', '#b84c1e');
  tent(348, 414, 104, 80, '#2a7a8f', '#1e5e6e');
  if (!changed.has('tent-flag-gone')) {
    strokeLine(ctx, 148, 320, 148, 292, '#3a3244', 3);
    fillTriangle(ctx, 148, 292, 148, 306, 176, 299, '#d64541');
    fillCircle(ctx, 148, 290, 3.4, '#ffd93d');
  }

  // Bunting strung between the tents.
  drawBunting(ctx, 196, 352, 306, 356, 16,
    ['#d64541', '#f2b84e', '#2a8a8f', '#e56b9c', '#7a9cc4'], 7,
    changed.has('bunting-flag-gone') ? 2 : -1);
  // Lantern poles.
  const lanternPost = (x, y, lit) => {
    strokeLine(ctx, x, y + 42, x, y, '#3a3244', 5);
    drawLantern(ctx, x, y - 14, lit, 1.1);
    fillEllipse(ctx, x, y + 44, 15, 4, 'rgba(110,145,200,0.45)');
  };
  lanternPost(238, 412, true);
  lanternPost(414, 428, true);
}

function paintForeground(ctx, changed) {
  // Igloo, lower left, blocks outlined in blue shadow.
  const ix = 86;
  const iy = 492;
  fillEllipse(ctx, ix, iy + 34, 78, 10, 'rgba(110,145,200,0.45)');
  ctx.fillStyle = '#eaf3fd';
  ctx.beginPath();
  ctx.arc(ix, iy + 30, 66, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.arc(ix, iy + 30, 66, Math.PI, 0);
  ctx.closePath();
  ctx.clip();
  ctx.strokeStyle = 'rgba(130,165,220,0.75)';
  ctx.lineWidth = 2.4;
  for (const r of [50, 34, 18]) {
    ctx.beginPath();
    ctx.arc(ix, iy + 30, r, Math.PI, 0);
    ctx.stroke();
  }
  for (let i = 0; i < 9; i++) {
    const a = Math.PI + (i / 8) * Math.PI;
    strokeLine(ctx, ix + Math.cos(a) * 18, iy + 30 + Math.sin(a) * 18,
      ix + Math.cos(a) * 66, iy + 30 + Math.sin(a) * 66, 'rgba(130,165,220,0.6)', 2.2);
  }
  ctx.fillStyle = 'rgba(150,185,235,0.35)';
  ctx.fillRect(ix + 18, iy - 40, 52, 72);
  ctx.restore();
  // Entrance tunnel and glowing window block.
  ctx.fillStyle = '#dcebfb';
  ctx.beginPath();
  ctx.arc(ix + 52, iy + 30, 26, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(130,165,220,0.8)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(ix + 52, iy + 30, 26, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = '#24344e';
  ctx.beginPath();
  ctx.arc(ix + 52, iy + 30, 15, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  const iglooLit = !changed.has('igloo-window-dark');
  if (iglooLit) radialGlow(ctx, ix - 6, iy - 14, 36, 'rgba(255,190,90,0.85)', 0.85);
  fillRoundedRect(ctx, ix - 20, iy - 28, 28, 28, 6, iglooLit ? '#ffcf7d' : '#33455e');
  ctx.strokeStyle = 'rgba(110,145,200,0.9)';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.roundRect(ix - 20, iy - 28, 28, 28, 6);
  ctx.stroke();
  strokeLine(ctx, ix - 6, iy - 28, ix - 6, iy, 'rgba(110,145,200,0.9)', 2.2);

  // Campfire with log seats and a kettle tripod.
  const fx = 302;
  const fy = 478;
  fillEllipse(ctx, fx, fy + 26, 74, 12, 'rgba(110,145,200,0.4)');
  for (const [lx, ly, rot] of [[fx - 62, fy + 16, 0.16], [fx + 62, fy + 16, -0.16], [fx, fy + 34, 0]]) {
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(rot);
    fillRoundedRect(ctx, -34, -8, 68, 16, 8, '#6e4a2a');
    fillEllipse(ctx, -34, 0, 7, 8, '#c99a68');
    fillEllipse(ctx, 34, 0, 7, 8, '#c99a68');
    ctx.fillStyle = '#f2f8ff';
    ctx.fillRect(-30, -11, 60, 5);
    ctx.restore();
  }
  // Stone ring.
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    fillEllipse(ctx, fx + Math.cos(a) * 34, fy + 12 + Math.sin(a) * 10, 9, 6.5, '#7d848a');
    fillEllipse(ctx, fx + Math.cos(a) * 34 - 2, fy + 9 + Math.sin(a) * 10, 5, 3.4, '#a8aeb3');
  }
  if (!changed.has('campfire-gone')) {
    radialGlow(ctx, fx, fy - 6, 92, 'rgba(255,160,60,0.8)', 0.85);
    // Crossed logs.
    ctx.strokeStyle = '#4a3220';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    strokeLine(ctx, fx - 24, fy + 14, fx + 22, fy + 2, '#4a3220', 9);
    strokeLine(ctx, fx + 24, fy + 14, fx - 22, fy + 2, '#5a3d26', 9);
    // Layered flames.
    const flame = (x, baseY, w, h, tone) => {
      ctx.fillStyle = tone;
      ctx.beginPath();
      ctx.moveTo(x - w / 2, baseY);
      ctx.quadraticCurveTo(x - w / 2, baseY - h * 0.55, x, baseY - h);
      ctx.quadraticCurveTo(x + w / 2, baseY - h * 0.55, x + w / 2, baseY);
      ctx.quadraticCurveTo(x, baseY + 8, x - w / 2, baseY);
      ctx.closePath();
      ctx.fill();
    };
    flame(fx, fy + 12, 52, 74, '#e05a26');
    flame(fx - 12, fy + 12, 34, 56, '#f28c28');
    flame(fx + 13, fy + 12, 30, 48, '#f2a83e');
    flame(fx, fy + 12, 26, 44, '#ffd93d');
    flame(fx, fy + 12, 13, 26, '#fff3cf');
    // Sparks rising.
    const sparks = seededRandom(60606);
    for (let i = 0; i < 22; i++) {
      ctx.save();
      ctx.globalAlpha = 0.4 + sparks() * 0.6;
      fillCircle(ctx, fx + (sparks() - 0.5) * 56, fy - 30 - sparks() * 74, 1.2 + sparks() * 2, '#ffcf7d');
      ctx.restore();
    }
  } else {
    ctx.strokeStyle = '#3a3a42';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    strokeLine(ctx, fx - 24, fy + 14, fx + 22, fy + 2, '#3a3a42', 9);
    strokeLine(ctx, fx + 24, fy + 14, fx - 22, fy + 2, '#2c2c34', 9);
    fillEllipse(ctx, fx, fy + 12, 26, 7, 'rgba(90,100,120,0.6)');
  }
  // Tripod and kettle over the fire.
  strokeLine(ctx, fx - 30, fy + 16, fx, fy - 62, '#3a3244', 3.6);
  strokeLine(ctx, fx + 30, fy + 16, fx, fy - 62, '#3a3244', 3.6);
  strokeLine(ctx, fx, fy - 62, fx, fy - 40, '#3a3244', 2.6);
  fillEllipse(ctx, fx, fy - 28, 15, 12, '#2c3542');
  fillEllipse(ctx, fx - 4, fy - 33, 6, 4, 'rgba(200,220,245,0.55)');
  fillTriangle(ctx, fx + 12, fy - 32, fx + 24, fy - 40, fx + 14, fy - 24, '#2c3542');
  ctx.strokeStyle = '#2c3542';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(fx, fy - 38, 11, Math.PI, 0);
  ctx.stroke();

  // Telescope on a tripod, aimed at the aurora.
  if (!changed.has('telescope-gone')) {
    const tx = 462;
    const ty = 430;
    fillEllipse(ctx, tx, ty + 44, 40, 7, 'rgba(110,145,200,0.45)');
    strokeLine(ctx, tx, ty, tx - 26, ty + 44, '#3a3244', 4.4);
    strokeLine(ctx, tx, ty, tx + 26, ty + 44, '#3a3244', 4.4);
    strokeLine(ctx, tx, ty, tx + 2, ty + 46, '#2c2438', 4);
    ctx.save();
    ctx.translate(tx, ty - 6);
    ctx.rotate(-0.62);
    const tube = ctx.createLinearGradient(0, -13, 0, 13);
    tube.addColorStop(0, '#e8eef4');
    tube.addColorStop(0.5, '#b8c4d2');
    tube.addColorStop(1, '#7d8c9e');
    ctx.fillStyle = tube;
    fillRoundedRect(ctx, -46, -12, 92, 24, 9, '#b8c4d2');
    ctx.fillStyle = tube;
    ctx.fillRect(-46, -12, 92, 24);
    ctx.fillStyle = '#c0392b';
    ctx.fillRect(30, -13, 10, 26);
    ctx.fillStyle = '#2c3542';
    ctx.fillRect(44, -14, 8, 28);
    radialGlow(ctx, 54, 0, 20, 'rgba(170,220,255,0.8)', 0.7);
    fillEllipse(ctx, 52, 0, 4, 11, '#a8d8f2');
    ctx.fillStyle = '#2c3542';
    ctx.fillRect(-58, -6, 14, 12);
    fillRoundedRect(ctx, -20, -24, 34, 9, 4, '#3d4a5a');
    ctx.restore();
    fillCircle(ctx, tx, ty, 7, '#2c3542');
    fillCircle(ctx, tx, ty, 3.4, '#e8b84e');
  }

  // Supply sled with crates and a lantern.
  if (!changed.has('sled-gone')) {
    const sx = 392;
    const sy = 508;
    fillEllipse(ctx, sx, sy + 26, 62, 7, 'rgba(110,145,200,0.45)');
    ctx.strokeStyle = '#7a4a2a';
    ctx.lineWidth = 4.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx - 52, sy + 20);
    ctx.quadraticCurveTo(sx + 48, sy + 20, sx + 58, sy - 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(sx - 52, sy + 28);
    ctx.lineTo(sx + 44, sy + 28);
    ctx.stroke();
    for (const dx of [-36, -12, 12, 34]) strokeLine(ctx, sx + dx, sy + 4, sx + dx, sy + 26, '#8a5a34', 4.4);
    ctx.fillStyle = '#966e48';
    ctx.fillRect(sx - 54, sy - 4, 108, 9);
    // Crates and a rolled sleeping mat.
    ctx.fillStyle = '#8a6238';
    ctx.fillRect(sx - 48, sy - 34, 34, 30);
    ctx.strokeStyle = 'rgba(46,30,16,0.8)';
    ctx.lineWidth = 2.4;
    ctx.strokeRect(sx - 46.5, sy - 32.5, 31, 27);
    strokeLine(ctx, sx - 48, sy - 34, sx - 14, sy - 4, 'rgba(46,30,16,0.8)', 2);
    strokeLine(ctx, sx - 14, sy - 34, sx - 48, sy - 4, 'rgba(46,30,16,0.8)', 2);
    ctx.fillStyle = '#a9764a';
    ctx.fillRect(sx - 10, sy - 28, 28, 24);
    ctx.strokeRect(sx - 8.5, sy - 26.5, 25, 21);
    ctx.save();
    ctx.translate(sx + 32, sy - 16);
    ctx.rotate(-0.12);
    fillRoundedRect(ctx, -22, -9, 44, 18, 9, '#2a7a6e');
    ctx.strokeStyle = '#1e5e52';
    ctx.lineWidth = 2.4;
    for (const dx of [-12, 0, 12]) strokeLine(ctx, dx, -9, dx, 9, '#1e5e52', 2.4);
    ctx.restore();
    drawLantern(ctx, sx + 52, sy - 30, true, 0.95);
    strokeLine(ctx, sx + 52, sy - 12, sx + 52, sy - 2, '#3a3244', 3.4);
  }

  // Reindeer at the camp edge, breath steaming.
  if (!changed.has('reindeer-gone')) {
    const rx = 522;
    const ry = 486;
    fillEllipse(ctx, rx, ry + 34, 52, 8, 'rgba(110,145,200,0.45)');
    ctx.strokeStyle = '#6e4a34';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    for (const [dx, bend] of [[-26, -4], [-14, 5], [22, -5], [34, 6]]) {
      ctx.beginPath();
      ctx.moveTo(rx + dx, ry + 8);
      ctx.quadraticCurveTo(rx + dx + bend, ry + 22, rx + dx + bend * 0.4, ry + 34);
      ctx.stroke();
    }
    fillEllipse(ctx, rx, ry, 42, 24, '#8a6248');
    fillEllipse(ctx, rx - 6, ry - 6, 34, 17, '#9a7050');
    fillEllipse(ctx, rx + 2, ry + 10, 30, 12, '#c9b096');
    fillTriangle(ctx, rx - 40, ry - 12, rx - 54, ry - 2, rx - 38, ry + 4, '#f2ede2');
    // Neck and head raised toward the sky.
    ctx.strokeStyle = '#8a6248';
    ctx.lineWidth = 17;
    ctx.beginPath();
    ctx.moveTo(rx + 32, ry - 10);
    ctx.quadraticCurveTo(rx + 48, ry - 30, rx + 50, ry - 46);
    ctx.stroke();
    fillEllipse(ctx, rx + 56, ry - 50, 17, 11, '#9a7050');
    fillEllipse(ctx, rx + 70, ry - 46, 8, 6.5, '#6e4a34');
    fillCircle(ctx, rx + 74, ry - 48, 3.4, '#c0392b');
    fillCircle(ctx, rx + 54, ry - 55, 2.8, '#20242e');
    fillEllipse(ctx, rx + 40, ry - 58, 9, 4.6, '#8a6248');
    // Antlers, branching.
    ctx.strokeStyle = '#d9c8ae';
    ctx.lineWidth = 3.6;
    for (const side of [-1, 1]) {
      const ax = rx + 48 + side * 5;
      const ay = ry - 60;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.quadraticCurveTo(ax - 8, ay - 26, ax - 2, ay - 46);
      ctx.stroke();
      ctx.lineWidth = 2.8;
      for (const [tx2, ty2] of [[-16, -18], [-14, -34], [4, -40]]) {
        ctx.beginPath();
        ctx.moveTo(ax - 5, ay + ty2 * 0.55);
        ctx.quadraticCurveTo(ax + tx2 * 0.7, ay + ty2 * 0.8, ax + tx2, ay + ty2);
        ctx.stroke();
      }
      ctx.lineWidth = 3.6;
    }
    // Red harness with bells.
    ctx.strokeStyle = '#c0392b';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(rx + 34, ry - 22);
    ctx.quadraticCurveTo(rx + 44, ry - 8, rx + 36, ry + 8);
    ctx.stroke();
    for (let i = 0; i < 3; i++) fillCircle(ctx, rx + 40 - i * 2, ry - 14 + i * 10, 4, '#e8b84e');
    ctx.save();
    ctx.globalAlpha = 0.5;
    fillEllipse(ctx, rx + 84, ry - 40, 11, 6, '#ffffff');
    fillEllipse(ctx, rx + 96, ry - 34, 14, 7, '#ffffff');
    ctx.restore();
  }

  // Camp sign on a post.
  strokeLine(ctx, 556, 352, 556, 398, '#5a4028', 6);
  drawSign(ctx, 516, 338, 80, 28, changed.has('sign-number') ? 'AURORA 8' : 'AURORA 3', '#26324a', '#b8f2d4', 13.5);
  ctx.fillStyle = '#f2f8ff';
  ctx.fillRect(516, 334, 80, 6);

  // Falling snow, seeded so both panels match flake for flake.
  const snow = seededRandom(11235);
  ctx.save();
  for (let i = 0; i < 120; i++) {
    ctx.globalAlpha = 0.3 + snow() * 0.65;
    fillCircle(ctx, snow() * 604, snow() * 548, 0.9 + snow() * 2, '#ffffff');
  }
  ctx.restore();
}

export function paintAuroraScene(ctx, changed) {
  paintSkyAndPeaks(ctx, changed);
  paintCamp(ctx, changed);
  paintForeground(ctx, changed);
}
