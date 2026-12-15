// Scene: a desert oasis at golden hour. Dunes, palms, a caravan tent, a
// camel, ruined arch and a mirror pond. Painted into a 604x548 panel;
// `changed` names which differences this panel carries.

import {
  verticalGradient, radialGlow, fillCircle, fillEllipse, fillTriangle,
  strokeLine, drawLantern, drawBird, drawSign, seededRandom, fillRoundedRect,
  drawCrescentMoon,
} from '../scene-kit.js';

export const OASIS_DIFFERENCES = [
  { id: 'camel-saddle', x: 428, y: 372, r: 40, label: 'The camel saddle changed colour' },
  { id: 'palm-dates-gone', x: 150, y: 206, r: 36, label: 'The date cluster is missing' },
  { id: 'tent-stripe', x: 104, y: 356, r: 40, label: 'The tent stripe changed colour' },
  { id: 'lantern-dark', x: 322, y: 428, r: 34, label: 'A camp lantern went out' },
  { id: 'sign-number', x: 540, y: 478, r: 36, label: 'The oasis sign number changed' },
  { id: 'cactus-flower-gone', x: 550, y: 322, r: 34, label: 'The cactus flower is gone' },
  { id: 'bird-gone', x: 252, y: 92, r: 34, label: 'A desert bird flew off' },
  { id: 'rug-colour', x: 246, y: 494, r: 38, label: 'The camp rug changed colour' },
  { id: 'pot-gone', x: 366, y: 500, r: 34, label: 'A clay pot is missing' },
  { id: 'ruin-flag-gone', x: 502, y: 176, r: 34, label: 'The ruin flag is missing' },
  { id: 'flamingo-gone', x: 206, y: 448, r: 36, label: 'The flamingo left the pond' },
  { id: 'moon-phase', x: 82, y: 72, r: 36, label: 'The moon changed phase' },
];

function paintSkyAndDunes(ctx, changed) {
  verticalGradient(ctx, 0, 0, 604, 548, [
    [0, '#3a2c5e'], [0.3, '#9a4a6b'], [0.55, '#e07a4e'], [0.75, '#f7b267'], [1, '#f9d976'],
  ]);
  drawCrescentMoon(ctx, 82, 72, 24, changed.has('moon-phase') ? 0.62 : 0.3);
  const rand = seededRandom(90210);
  for (let i = 0; i < 44; i++) {
    ctx.save();
    ctx.globalAlpha = 0.2 + rand() * 0.55;
    fillCircle(ctx, rand() * 604, rand() * 120, 0.7 + rand() * 1.3, '#ffe9c9');
    ctx.restore();
  }
  // Low sun over the dune sea.
  radialGlow(ctx, 330, 300, 190, 'rgba(255,180,90,0.85)', 0.85);
  fillCircle(ctx, 330, 302, 44, '#ffd98f');
  fillCircle(ctx, 330, 302, 35, '#ffe9b8');
  // Thin sunset clouds.
  const cloud = (x, y, w, colour, alpha) => {
    ctx.save();
    ctx.globalAlpha = alpha;
    fillEllipse(ctx, x, y, w, w * 0.13, colour);
    fillEllipse(ctx, x + w * 0.4, y + 4, w * 0.55, w * 0.1, colour);
    ctx.restore();
  };
  cloud(180, 120, 110, '#6b3a63', 0.75);
  cloud(470, 92, 90, '#5e3260', 0.7);
  cloud(300, 176, 130, '#b85a5e', 0.55);
  cloud(96, 210, 70, '#c96a5a', 0.5);
  drawBird(ctx, 196, 128, 11, '#3a2438');
  if (!changed.has('bird-gone')) drawBird(ctx, 252, 92, 14, '#2e1c30');
  drawBird(ctx, 420, 140, 10, '#3a2438', -1);
  drawBird(ctx, 512, 116, 9, '#452a40', -1);

  // Layered dunes with lit crests.
  const dune = (points, tone, crest) => {
    ctx.fillStyle = tone;
    ctx.beginPath();
    ctx.moveTo(0, 548);
    ctx.lineTo(0, points[0][1]);
    for (let i = 1; i < points.length; i++) {
      const [x, y] = points[i];
      const [px, py] = points[i - 1];
      ctx.quadraticCurveTo(px + (x - px) / 2, Math.min(py, y) - 26, x, y);
    }
    ctx.lineTo(604, 548);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = crest;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, points[0][1]);
    for (let i = 1; i < points.length; i++) {
      const [x, y] = points[i];
      const [px, py] = points[i - 1];
      ctx.quadraticCurveTo(px + (x - px) / 2, Math.min(py, y) - 26, x, y);
    }
    ctx.stroke();
  };
  dune([[0, 330], [170, 292], [360, 326], [604, 286]], '#c97e4a', 'rgba(255,220,170,0.65)');
  dune([[0, 392], [210, 352], [430, 390], [604, 360]], '#dda15c', 'rgba(255,230,185,0.7)');
  verticalGradient(ctx, 0, 400, 604, 148, [[0, '#eec27a'], [1, '#f7dc9e']]);
  // Wind ripples and pebbles on the sand.
  const sand = seededRandom(1357);
  ctx.strokeStyle = 'rgba(190,130,70,0.4)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 34; i++) {
    const x = sand() * 580;
    const y = 408 + sand() * 128;
    ctx.beginPath();
    ctx.arc(x, y, 14 + sand() * 30, 0.15, 1.2);
    ctx.stroke();
  }
  for (let i = 0; i < 40; i++) {
    ctx.save();
    ctx.globalAlpha = 0.3 + sand() * 0.4;
    fillEllipse(ctx, sand() * 604, 404 + sand() * 138, 2 + sand() * 3.4, 1.4 + sand() * 1.6, '#b97e46');
    ctx.restore();
  }
}

function drawPalm(ctx, x, baseY, h, lean, withDates) {
  const topX = x + lean;
  const topY = baseY - h;
  ctx.strokeStyle = '#7a5230';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.quadraticCurveTo(x + lean * 0.3, baseY - h * 0.6, topX, topY);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(70,44,24,0.55)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 7; i++) {
    const t = i / 7;
    const px = x + lean * t * t;
    const py = baseY - h * t;
    ctx.beginPath();
    ctx.moveTo(px - 6, py);
    ctx.lineTo(px + 6, py - 3);
    ctx.stroke();
  }
  // Fronds.
  for (let i = 0; i < 9; i++) {
    const angle = -Math.PI * 0.92 + (i / 8) * Math.PI * 0.95;
    const len = 62 + (i % 3) * 14;
    const endX = topX + Math.cos(angle) * len;
    const endY = topY + Math.sin(angle) * len * 0.55 + 26;
    ctx.strokeStyle = i % 2 ? '#2e7d4f' : '#37945e';
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    ctx.moveTo(topX, topY);
    ctx.quadraticCurveTo(
      topX + Math.cos(angle) * len * 0.6,
      topY + Math.sin(angle) * len * 0.62 - 14,
      endX, endY,
    );
    ctx.stroke();
  }
  fillCircle(ctx, topX, topY + 4, 8, '#6e4a2a');
  if (withDates) {
    for (let i = 0; i < 9; i++) {
      const dx = (i % 3 - 1) * 8;
      const dy = Math.floor(i / 3) * 9;
      fillCircle(ctx, topX + 14 + dx, topY + 16 + dy, 4.6, '#e8862e');
    }
  }
}

function paintOasis(ctx, changed) {
  // Ruined arch on the right dune.
  ctx.fillStyle = '#b98a5e';
  ctx.fillRect(462, 196, 26, 128);
  ctx.fillRect(532, 210, 26, 114);
  ctx.fillRect(456, 182, 108, 26);
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.fillRect(476, 196, 12, 128);
  ctx.fillRect(546, 210, 12, 114);
  ctx.strokeStyle = 'rgba(90,60,36,0.55)';
  ctx.lineWidth = 2;
  for (const y of [226, 258, 290]) {
    strokeLine(ctx, 462, y, 488, y, 'rgba(90,60,36,0.55)', 2);
    strokeLine(ctx, 532, y + 8, 558, y + 8, 'rgba(90,60,36,0.55)', 2);
  }
  // Broken column drum and rubble.
  fillEllipse(ctx, 506, 338, 26, 10, '#a87c52');
  fillEllipse(ctx, 446, 348, 15, 7, '#b98a5e');
  fillEllipse(ctx, 574, 344, 17, 8, '#a87c52');
  if (!changed.has('ruin-flag-gone')) {
    strokeLine(ctx, 502, 182, 502, 150, '#4a3421', 3.4);
    fillTriangle(ctx, 502, 150, 502, 168, 532, 159, '#2a8a8f');
  }

  // Palms around the water.
  drawPalm(ctx, 132, 420, 216, 26, !changed.has('palm-dates-gone'));
  drawPalm(ctx, 64, 438, 168, -16, true);
  drawPalm(ctx, 392, 412, 188, -30, true);
  drawPalm(ctx, 478, 440, 132, 18, false);

  // Mirror pond with the sunset in it.
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(238, 462, 172, 46, 0, 0, Math.PI * 2);
  ctx.clip();
  verticalGradient(ctx, 66, 416, 344, 92, [
    [0, '#f2a65a'], [0.35, '#7fb6c9'], [1, '#2e7d96'],
  ]);
  const rand = seededRandom(2468);
  for (let i = 0; i < 42; i++) {
    const x = 86 + rand() * 304;
    const y = 428 + rand() * 64;
    ctx.save();
    ctx.globalAlpha = 0.35 + rand() * 0.5;
    ctx.fillStyle = rand() > 0.5 ? '#ffe9b8' : '#dff4fb';
    ctx.fillRect(x, y, 8 + rand() * 22, 2.2);
    ctx.restore();
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,240,200,0.75)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(238, 462, 172, 46, 0, 0, Math.PI * 2);
  ctx.stroke();
  // Reeds and grass tufts at the shore.
  const grass = (x, y, s, tone) => {
    ctx.strokeStyle = tone;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + i * 4, y - s * 0.6, x + i * 8, y - s);
      ctx.stroke();
    }
  };
  grass(84, 452, 30, '#2e7d4f');
  grass(118, 486, 24, '#37945e');
  grass(372, 478, 28, '#2e7d4f');
  grass(404, 446, 22, '#37945e');
  grass(540, 452, 20, '#8a9a4e');
  grass(36, 512, 22, '#8a9a4e');

  // Flamingo standing in the shallows.
  if (!changed.has('flamingo-gone')) {
    const x = 206;
    const y = 448;
    fillEllipse(ctx, x, y + 30, 20, 4, 'rgba(46,90,110,0.4)');
    strokeLine(ctx, x, y + 8, x - 3, y + 30, '#c95a7a', 3);
    strokeLine(ctx, x + 6, y + 8, x + 12, y + 20, '#c95a7a', 3);
    strokeLine(ctx, x + 12, y + 20, x + 8, y + 30, '#c95a7a', 3);
    fillEllipse(ctx, x, y, 24, 14, '#f28bb4');
    fillEllipse(ctx, x - 4, y - 3, 15, 8, '#e56b9c');
    ctx.strokeStyle = '#f28bb4';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + 18, y - 6);
    ctx.quadraticCurveTo(x + 34, y - 22, x + 28, y - 38);
    ctx.stroke();
    fillCircle(ctx, x + 28, y - 40, 7, '#f7a8c4');
    fillTriangle(ctx, x + 33, y - 42, x + 33, y - 36, x + 46, y - 34, '#3a2438');
    fillCircle(ctx, x + 29, y - 42, 1.8, '#20242e');
  }
}

function paintCamp(ctx, changed) {
  // Caravan tent, left.
  const tx = 104;
  const ty = 404;
  fillEllipse(ctx, tx, ty + 8, 92, 12, 'rgba(160,105,55,0.45)');
  fillTriangle(ctx, tx - 84, ty, tx + 84, ty, tx, ty - 104, '#e8d9b8');
  fillTriangle(ctx, tx, ty - 104, tx + 84, ty, tx + 30, ty, '#d9c49c');
  // Striped band across the tent.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(tx - 84, ty);
  ctx.lineTo(tx + 84, ty);
  ctx.lineTo(tx, ty - 104);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = changed.has('tent-stripe') ? '#2a8a8f' : '#b03a3a';
  ctx.fillRect(tx - 84, ty - 58, 168, 20);
  ctx.fillStyle = 'rgba(245,234,214,0.85)';
  for (let i = 0; i < 7; i++) {
    fillTriangle(ctx, tx - 70 + i * 24, ty - 40, tx - 58 + i * 24, ty - 40, tx - 64 + i * 24, ty - 54, 'rgba(245,234,214,0.85)');
  }
  ctx.restore();
  // Dark doorway with a warm glow inside.
  fillTriangle(ctx, tx - 22, ty, tx + 22, ty, tx, ty - 58, '#4a3220');
  radialGlow(ctx, tx, ty - 18, 30, 'rgba(255,190,90,0.8)', 0.7);
  fillTriangle(ctx, tx - 13, ty, tx + 13, ty, tx, ty - 40, '#8a5a2a');
  strokeLine(ctx, tx, ty - 104, tx, ty - 126, '#5a4028', 3.4);
  fillTriangle(ctx, tx, ty - 126, tx, ty - 110, tx + 26, ty - 118, '#ffb347');
  // Guy ropes and pegs.
  strokeLine(ctx, tx - 70, ty - 24, tx - 104, ty + 6, 'rgba(90,64,40,0.8)', 2);
  strokeLine(ctx, tx + 70, ty - 24, tx + 104, ty + 6, 'rgba(90,64,40,0.8)', 2);

  // Camel resting by the palms, saddle blanket on its back.
  const cx = 428;
  const cy = 404;
  fillEllipse(ctx, cx, cy + 34, 74, 11, 'rgba(160,105,55,0.45)');
  ctx.fillStyle = '#c98d54';
  // Folded legs.
  fillEllipse(ctx, cx - 34, cy + 26, 30, 10, '#b97e46');
  fillEllipse(ctx, cx + 38, cy + 26, 28, 10, '#b97e46');
  // Body and hump.
  ctx.beginPath();
  ctx.ellipse(cx, cy, 62, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx - 6, cy - 26, 30, 22, 0, Math.PI, 0);
  ctx.fill();
  // Neck and head.
  ctx.strokeStyle = '#c98d54';
  ctx.lineWidth = 17;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx + 48, cy - 12);
  ctx.quadraticCurveTo(cx + 78, cy - 34, cx + 76, cy - 66);
  ctx.stroke();
  fillEllipse(ctx, cx + 84, cy - 70, 17, 10, '#d29c62');
  fillEllipse(ctx, cx + 96, cy - 64, 9, 6, '#c98d54');
  fillCircle(ctx, cx + 80, cy - 74, 2.6, '#2c1c10');
  fillTriangle(ctx, cx + 70, cy - 78, cx + 78, cy - 78, cx + 72, cy - 90, '#b97e46');
  // Tail.
  ctx.strokeStyle = '#a9764a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx - 60, cy - 8);
  ctx.quadraticCurveTo(cx - 76, cy + 12, cx - 70, cy + 30);
  ctx.stroke();
  fillCircle(ctx, cx - 70, cy + 32, 6, '#6e4a2a');
  // Saddle blanket with tassels.
  const saddle = changed.has('camel-saddle') ? '#2a8a8f' : '#8e2f4f';
  fillRoundedRect(ctx, cx - 34, cy - 44, 56, 34, 6, saddle);
  ctx.fillStyle = 'rgba(255,217,138,0.9)';
  ctx.fillRect(cx - 34, cy - 20, 56, 5);
  for (let i = 0; i < 5; i++) {
    fillTriangle(ctx, cx - 30 + i * 13, cy - 15, cx - 20 + i * 13, cy - 15, cx - 25 + i * 13, cy - 4, '#ffd98a');
  }
  fillRoundedRect(ctx, cx - 20, cy - 56, 30, 14, 5, '#6e4a2a');

  // Cactus with a flower, far right.
  const kx = 550;
  const ky = 392;
  ctx.fillStyle = '#2e7d4f';
  fillRoundedRect(ctx, kx - 11, ky - 84, 22, 84, 11, '#2e7d4f');
  fillRoundedRect(ctx, kx - 34, ky - 62, 14, 34, 7, '#37945e');
  fillRoundedRect(ctx, kx - 34, ky - 34, 24, 13, 6, '#37945e');
  fillRoundedRect(ctx, kx + 20, ky - 72, 14, 38, 7, '#2e7d4f');
  fillRoundedRect(ctx, kx + 10, ky - 40, 24, 13, 6, '#2e7d4f');
  ctx.strokeStyle = 'rgba(20,70,40,0.6)';
  ctx.lineWidth = 2;
  for (const dx of [-5, 0, 5]) strokeLine(ctx, kx + dx, ky - 78, kx + dx, ky - 6, 'rgba(20,70,40,0.6)', 2);
  if (!changed.has('cactus-flower-gone')) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      fillEllipse(ctx, kx + Math.cos(a) * 8, ky - 92 + Math.sin(a) * 6, 7, 4.6, '#f28bb4');
    }
    fillCircle(ctx, kx, ky - 92, 4.6, '#ffd98a');
  }

  // Camp rug, pots, lanterns and the oasis sign.
  const rug = changed.has('rug-colour') ? '#2a6b8a' : '#a83a4a';
  ctx.save();
  ctx.translate(246, 494);
  ctx.transform(1, 0, -0.24, 0.52, 0, 0);
  ctx.fillStyle = rug;
  ctx.fillRect(-58, -34, 116, 68);
  ctx.strokeStyle = '#ffd98a';
  ctx.lineWidth = 4;
  ctx.strokeRect(-50, -27, 100, 54);
  ctx.strokeStyle = 'rgba(255,217,138,0.7)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, -20);
  ctx.lineTo(26, 0);
  ctx.lineTo(0, 20);
  ctx.lineTo(-26, 0);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
  // Teapot on the rug.
  fillEllipse(ctx, 246, 488, 13, 9, '#c9a24e');
  fillCircle(ctx, 246, 478, 4, '#a87f34');
  strokeLine(ctx, 258, 486, 270, 478, '#c9a24e', 3.4);

  const pot = (x, y, s, tone) => {
    ctx.fillStyle = tone;
    ctx.beginPath();
    ctx.moveTo(x - 9 * s, y - 20 * s);
    ctx.quadraticCurveTo(x - 15 * s, y - 4 * s, x - 8 * s, y);
    ctx.lineTo(x + 8 * s, y);
    ctx.quadraticCurveTo(x + 15 * s, y - 4 * s, x + 9 * s, y - 20 * s);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(x - 10 * s, y - 24 * s, 20 * s, 5 * s);
    ctx.fillStyle = 'rgba(255,235,200,0.35)';
    ctx.fillRect(x - 9 * s, y - 14 * s, 18 * s, 3 * s);
  };
  if (!changed.has('pot-gone')) pot(366, 512, 1.15, '#b05a3a');
  pot(392, 516, 0.9, '#96603e');
  pot(150, 520, 1, '#a85a3e');

  const lanternPost = (x, y, lit) => {
    strokeLine(ctx, x, y + 40, x, y, '#4a3421', 5);
    drawLantern(ctx, x, y - 14, lit, 1.15);
  };
  lanternPost(322, 428, !changed.has('lantern-dark'));
  lanternPost(452, 478, true);

  strokeLine(ctx, 540, 492, 540, 528, '#5a4028', 6);
  drawSign(ctx, 502, 464, 76, 28, changed.has('sign-number') ? 'OASIS 8' : 'OASIS 3', '#4a3421', '#ffe9b8', 15);
}

export function paintOasisScene(ctx, changed) {
  paintSkyAndDunes(ctx, changed);
  paintOasis(ctx, changed);
  paintCamp(ctx, changed);
}
