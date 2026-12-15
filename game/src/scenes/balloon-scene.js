// Scene: a hot-air balloon valley at sunrise. Striped balloons over
// patchwork fields, a windmill, a river bridge and grazing sheep.
// Painted into a 604x548 panel; `changed` names this panel's differences.

import {
  verticalGradient, radialGlow, fillCircle, fillEllipse, fillTriangle,
  strokeLine, drawWindow, drawBird, drawSign, seededRandom,
  fillRoundedRect,
} from '../scene-kit.js';

export const BALLOON_DIFFERENCES = [
  { id: 'big-balloon-stripe', x: 178, y: 148, r: 44, label: 'The big balloon changed its stripes' },
  { id: 'small-balloon-gone', x: 452, y: 96, r: 40, label: 'A small balloon drifted away' },
  { id: 'basket-flag-gone', x: 214, y: 252, r: 34, label: 'The basket flag is missing' },
  { id: 'rainbow-gone', x: 372, y: 196, r: 42, label: 'The rainbow faded away' },
  { id: 'windmill-sail', x: 512, y: 296, r: 42, label: 'The windmill sails turned' },
  { id: 'cottage-window-dark', x: 268, y: 392, r: 34, label: 'A cottage window went dark' },
  { id: 'sheep-gone', x: 118, y: 472, r: 38, label: 'A sheep left the flock' },
  { id: 'sunflower-gone', x: 356, y: 486, r: 38, label: 'The tall sunflower is missing' },
  { id: 'boat-gone', x: 482, y: 506, r: 38, label: 'The river boat is missing' },
  { id: 'bird-gone', x: 330, y: 82, r: 36, label: 'A bird left the flock' },
  { id: 'hay-bale-gone', x: 66, y: 398, r: 38, label: 'A hay bale is missing' },
  { id: 'sign-number', x: 556, y: 454, r: 36, label: 'The valley sign number changed' },
];

function balloon(ctx, x, y, r, stripes, basketScale = 1) {
  // Envelope with vertical gores clipped to the balloon silhouette.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y + r * 1.06);
  ctx.bezierCurveTo(x - r * 1.02, y + r * 0.42, x - r * 0.96, y - r * 0.72, x, y - r);
  ctx.bezierCurveTo(x + r * 0.96, y - r * 0.72, x + r * 1.02, y + r * 0.42, x, y + r * 1.06);
  ctx.closePath();
  ctx.clip();
  const goreW = (r * 2.1) / stripes.length;
  stripes.forEach((tone, i) => {
    ctx.fillStyle = tone;
    ctx.fillRect(x - r * 1.05 + i * goreW, y - r - 4, goreW + 1, r * 2.2);
  });
  // Shading: lit left, shadowed right, soft crown highlight.
  const shade = ctx.createLinearGradient(x - r, y, x + r, y);
  shade.addColorStop(0, 'rgba(255,240,210,0.35)');
  shade.addColorStop(0.45, 'rgba(255,255,255,0)');
  shade.addColorStop(1, 'rgba(40,30,70,0.34)');
  ctx.fillStyle = shade;
  ctx.fillRect(x - r - 4, y - r - 4, r * 2 + 8, r * 2.2);
  fillEllipse(ctx, x - r * 0.42, y - r * 0.48, r * 0.3, r * 0.44, 'rgba(255,255,255,0.34)');
  // Horizontal seam bands.
  ctx.strokeStyle = 'rgba(60,40,40,0.28)';
  ctx.lineWidth = Math.max(1.4, r * 0.03);
  for (const f of [-0.55, -0.08, 0.42, 0.78]) {
    ctx.beginPath();
    ctx.ellipse(x, y + f * r, r * (1.0 - Math.abs(f) * 0.22), r * 0.16, 0, 0.15, Math.PI - 0.15);
    ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(60,40,50,0.45)';
  ctx.lineWidth = Math.max(1.6, r * 0.035);
  ctx.beginPath();
  ctx.moveTo(x, y + r * 1.06);
  ctx.bezierCurveTo(x - r * 1.02, y + r * 0.42, x - r * 0.96, y - r * 0.72, x, y - r);
  ctx.bezierCurveTo(x + r * 0.96, y - r * 0.72, x + r * 1.02, y + r * 0.42, x, y + r * 1.06);
  ctx.stroke();
  // Mouth, burner flame, rigging and basket.
  const mouthY = y + r * 1.06;
  const basketY = mouthY + 30 * basketScale;
  const basketW = 34 * basketScale;
  const basketH = 26 * basketScale;
  ctx.fillStyle = '#3a2c22';
  ctx.fillRect(x - 9 * basketScale, mouthY - 2, 18 * basketScale, 7 * basketScale);
  radialGlow(ctx, x, mouthY + 12 * basketScale, 22 * basketScale, 'rgba(255,170,70,0.85)', 0.8);
  fillTriangle(ctx, x - 6 * basketScale, mouthY + 16 * basketScale,
    x + 6 * basketScale, mouthY + 16 * basketScale, x, mouthY + 2, '#ffb347');
  ctx.strokeStyle = 'rgba(50,38,30,0.85)';
  ctx.lineWidth = 1.8;
  strokeLine(ctx, x - r * 0.34, y + r * 0.86, x - basketW / 2 + 3, basketY, 'rgba(50,38,30,0.85)', 1.8);
  strokeLine(ctx, x + r * 0.34, y + r * 0.86, x + basketW / 2 - 3, basketY, 'rgba(50,38,30,0.85)', 1.8);
  strokeLine(ctx, x - 8 * basketScale, mouthY + 4, x - basketW / 2 + 3, basketY, 'rgba(50,38,30,0.85)', 1.8);
  strokeLine(ctx, x + 8 * basketScale, mouthY + 4, x + basketW / 2 - 3, basketY, 'rgba(50,38,30,0.85)', 1.8);
  ctx.fillStyle = '#8a6238';
  ctx.beginPath();
  ctx.moveTo(x - basketW / 2, basketY);
  ctx.lineTo(x + basketW / 2, basketY);
  ctx.lineTo(x + basketW / 2 - 5 * basketScale, basketY + basketH);
  ctx.lineTo(x - basketW / 2 + 5 * basketScale, basketY + basketH);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(70,45,24,0.75)';
  ctx.lineWidth = 1.8;
  for (let i = 1; i < 4; i++) {
    const yy = basketY + (basketH / 4) * i;
    strokeLine(ctx, x - basketW / 2 + i * 1.4, yy, x + basketW / 2 - i * 1.4, yy, 'rgba(70,45,24,0.75)', 1.8);
  }
  for (let i = -2; i <= 2; i++) {
    strokeLine(ctx, x + i * basketW * 0.18, basketY, x + i * basketW * 0.15, basketY + basketH, 'rgba(70,45,24,0.55)', 1.6);
  }
  ctx.fillStyle = '#6e4a2a';
  ctx.fillRect(x - basketW / 2 - 2, basketY - 4, basketW + 4, 6 * basketScale);
  return { basketX: x, basketY, basketW, basketH };
}

function paintSkyAndBalloons(ctx, changed) {
  verticalGradient(ctx, 0, 0, 604, 548, [
    [0, '#6fa8d8'], [0.3, '#a8c8e4'], [0.52, '#f2d9ae'], [0.72, '#f7e3bc'], [1, '#eef0d0'],
  ]);
  radialGlow(ctx, 540, 330, 170, 'rgba(255,205,120,0.9)', 0.8);
  fillCircle(ctx, 540, 330, 34, '#ffdf9e');
  fillCircle(ctx, 540, 330, 26, '#fff3cf');
  const cloud = (x, y, w, alpha) => {
    ctx.save();
    ctx.globalAlpha = alpha;
    fillEllipse(ctx, x, y, w, 15, '#ffffff');
    fillEllipse(ctx, x - w * 0.45, y + 8, w * 0.6, 11, '#fdf6ec');
    fillEllipse(ctx, x + w * 0.48, y + 7, w * 0.55, 10, '#ffffff');
    fillEllipse(ctx, x - w * 0.1, y - 10, w * 0.45, 12, '#ffffff');
    ctx.restore();
  };
  cloud(96, 64, 72, 0.9);
  cloud(392, 48, 88, 0.85);
  cloud(556, 150, 62, 0.8);
  cloud(268, 268, 58, 0.55);

  if (!changed.has('rainbow-gone')) {
    ctx.save();
    ctx.globalAlpha = 0.5;
    const bands = ['#e56b6b', '#f2a83e', '#ffd93d', '#7ac74e', '#5aa8d8', '#9a7ac8'];
    bands.forEach((tone, i) => {
      ctx.strokeStyle = tone;
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(372, 330, 148 - i * 9.5, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
    });
    ctx.restore();
  }

  // Bird flock crossing the sunrise.
  drawBird(ctx, 292, 96, 10, '#3a4258');
  if (!changed.has('bird-gone')) drawBird(ctx, 330, 82, 11, '#2c3448');
  drawBird(ctx, 366, 100, 9, '#3a4258', -1);
  drawBird(ctx, 404, 84, 8, '#46506a');
  drawBird(ctx, 318, 122, 8, '#46506a', -1);

  // Distant balloons first, then the hero balloon.
  balloon(ctx, 84, 196, 30, ['#7a9cc4', '#f7f2e4', '#7a9cc4', '#f7f2e4', '#7a9cc4'], 0.55);
  balloon(ctx, 540, 236, 36, ['#2a8a8f', '#ffd93d', '#2a8a8f', '#ffd93d', '#2a8a8f'], 0.65);
  if (!changed.has('small-balloon-gone')) {
    balloon(ctx, 452, 96, 42, ['#e56b9c', '#f7f2e4', '#e56b9c', '#f7f2e4', '#e56b9c'], 0.75);
  }
  const stripes = changed.has('big-balloon-stripe')
    ? ['#2a6ba8', '#f7f2e4', '#2a6ba8', '#f7f2e4', '#2a6ba8', '#f7f2e4', '#2a6ba8']
    : ['#d64541', '#f7f2e4', '#f2a83e', '#f7f2e4', '#d64541', '#f7f2e4', '#f2a83e'];
  const hero = balloon(ctx, 178, 148, 72, stripes, 1.15);
  // Pilot waving from the basket.
  const px = hero.basketX - 6;
  const py = hero.basketY - 4;
  fillCircle(ctx, px, py - 12, 8, '#f2c49b');
  ctx.fillStyle = '#2a6ba8';
  ctx.beginPath();
  ctx.arc(px, py - 15, 8.4, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(px - 10, py - 16, 20, 4);
  strokeLine(ctx, px + 5, py - 6, px + 20, py - 20, '#c0392b', 5);
  fillCircle(ctx, px + 21, py - 21, 4, '#f2c49b');
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(px - 8, py - 5, 17, 9);
  if (!changed.has('basket-flag-gone')) {
    strokeLine(ctx, 206, 268, 206, 234, '#4a3421', 3);
    ctx.fillStyle = '#2a8a6e';
    ctx.beginPath();
    ctx.moveTo(206, 234);
    ctx.quadraticCurveTo(224, 238, 238, 244);
    ctx.quadraticCurveTo(222, 250, 206, 252);
    ctx.closePath();
    ctx.fill();
    fillCircle(ctx, 216, 243, 4, '#ffd93d');
  }
}

function paintValley(ctx, changed) {
  // Rolling hills in two depths.
  ctx.fillStyle = '#8ab06a';
  ctx.beginPath();
  ctx.moveTo(0, 356);
  ctx.quadraticCurveTo(150, 308, 320, 344);
  ctx.quadraticCurveTo(480, 376, 604, 336);
  ctx.lineTo(604, 548);
  ctx.lineTo(0, 548);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#6e9a52';
  ctx.beginPath();
  ctx.moveTo(0, 412);
  ctx.quadraticCurveTo(190, 368, 390, 402);
  ctx.quadraticCurveTo(510, 422, 604, 398);
  ctx.lineTo(604, 548);
  ctx.lineTo(0, 548);
  ctx.closePath();
  ctx.fill();

  // Patchwork fields with furrow lines.
  const field = (points, tone, furrowTone) => {
    ctx.fillStyle = tone;
    ctx.beginPath();
    points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.closePath();
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.strokeStyle = furrowTone;
    ctx.lineWidth = 2;
    const xs = points.map((p) => p[0]);
    const ys = points.map((p) => p[1]);
    for (let x = Math.min(...xs) - 60; x < Math.max(...xs) + 60; x += 17) {
      strokeLine(ctx, x, Math.min(...ys) - 10, x + 44, Math.max(...ys) + 10, furrowTone, 2);
    }
    ctx.restore();
  };
  field([[0, 430], [170, 408], [216, 478], [0, 512]], '#d9b25e', 'rgba(160,120,50,0.55)');
  field([[170, 408], [330, 420], [330, 492], [216, 478]], '#7ab05e', 'rgba(70,120,50,0.5)');
  field([[0, 512], [216, 478], [300, 548], [0, 548]], '#5e9448', 'rgba(50,100,40,0.5)');

  // River winding down to a bridge, lower right.
  ctx.strokeStyle = '#6fb3d8';
  ctx.lineCap = 'round';
  ctx.lineWidth = 46;
  ctx.beginPath();
  ctx.moveTo(604, 398);
  ctx.quadraticCurveTo(500, 440, 470, 492);
  ctx.quadraticCurveTo(452, 522, 470, 548);
  ctx.stroke();
  ctx.strokeStyle = '#93cbe8';
  ctx.lineWidth = 34;
  ctx.beginPath();
  ctx.moveTo(604, 398);
  ctx.quadraticCurveTo(500, 440, 470, 492);
  ctx.quadraticCurveTo(452, 522, 470, 548);
  ctx.stroke();
  const sparkle = seededRandom(2468);
  for (let i = 0; i < 26; i++) {
    ctx.save();
    ctx.globalAlpha = 0.35 + sparkle() * 0.5;
    ctx.fillStyle = '#ffffff';
    const t = sparkle();
    ctx.fillRect(596 - t * 128 + (sparkle() - 0.5) * 22, 402 + t * 138, 9 + sparkle() * 16, 2.4);
    ctx.restore();
  }
  // Stone bridge over the river.
  ctx.fillStyle = '#9a9284';
  ctx.beginPath();
  ctx.moveTo(408, 452);
  ctx.quadraticCurveTo(486, 420, 566, 452);
  ctx.lineTo(566, 472);
  ctx.quadraticCurveTo(486, 444, 408, 472);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,82,68,0.6)';
  ctx.lineWidth = 1.8;
  for (let i = 0; i < 8; i++) {
    const x = 424 + i * 18;
    strokeLine(ctx, x, 442 - Math.sin((i / 7) * Math.PI) * 12, x, 466 - Math.sin((i / 7) * Math.PI) * 10, 'rgba(90,82,68,0.6)', 1.8);
  }
  ctx.strokeStyle = '#8a8274';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(408, 446);
  ctx.quadraticCurveTo(486, 414, 566, 446);
  ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const t = i / 6;
    const x = 416 + t * 142;
    const y = 446 - Math.sin(t * Math.PI) * 16;
    strokeLine(ctx, x, y, x, y + 14, '#8a8274', 4);
  }

  // Cottage with a thatched roof.
  const cx = 268;
  const cy = 430;
  fillEllipse(ctx, cx, cy + 8, 72, 9, 'rgba(70,90,50,0.45)');
  ctx.fillStyle = '#f2e6ce';
  ctx.fillRect(cx - 52, cy - 56, 104, 62);
  ctx.fillStyle = 'rgba(190,150,100,0.25)';
  ctx.fillRect(cx + 22, cy - 56, 30, 62);
  // Thatch with strand lines.
  ctx.fillStyle = '#b8863e';
  ctx.beginPath();
  ctx.moveTo(cx - 66, cy - 50);
  ctx.quadraticCurveTo(cx, cy - 116, cx + 66, cy - 50);
  ctx.quadraticCurveTo(cx, cy - 66, cx - 66, cy - 50);
  ctx.closePath();
  ctx.fill();
  const thatch = seededRandom(8642);
  ctx.strokeStyle = 'rgba(130,90,40,0.55)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 42; i++) {
    const x = cx - 58 + thatch() * 116;
    const topY = cy - 100 + Math.abs(x - cx) * 0.55;
    strokeLine(ctx, x, topY, x + (thatch() - 0.5) * 8, topY + 26 + thatch() * 16, 'rgba(130,90,40,0.55)', 1.6);
  }
  ctx.fillStyle = '#8a5a48';
  ctx.fillRect(cx + 34, cy - 98, 15, 30);
  ctx.fillStyle = '#6e4636';
  ctx.fillRect(cx + 31, cy - 103, 21, 7);
  ctx.save();
  ctx.globalAlpha = 0.5;
  fillEllipse(ctx, cx + 42, cy - 116, 9, 6, '#ffffff');
  fillEllipse(ctx, cx + 54, cy - 132, 13, 8, '#ffffff');
  ctx.restore();
  drawWindow(ctx, cx - 10, cy - 40, 17, 20, !changed.has('cottage-window-dark'));
  drawWindow(ctx, cx + 28, cy - 40, 15, 18, true);
  ctx.fillStyle = '#5a7a4e';
  ctx.beginPath();
  ctx.arc(cx - 36, cy - 16, 11, Math.PI, 0);
  ctx.rect(cx - 47, cy - 16, 22, 22);
  ctx.fill();
  fillCircle(ctx, cx - 30, cy - 6, 2.2, '#ffd98a');
  // Climbing roses and a garden fence.
  const roses = seededRandom(13579);
  for (let i = 0; i < 26; i++) {
    const x = cx - 54 + roses() * 30;
    const y = cy - 52 + roses() * 56;
    fillCircle(ctx, x, y, 4.4, '#4e7a3e');
    if (roses() > 0.45) fillCircle(ctx, x + 2, y - 2, 3, roses() > 0.5 ? '#e56b8c' : '#d64541');
  }
  ctx.fillStyle = '#e8e2d4';
  for (let i = 0; i < 7; i++) {
    const x = cx - 78 + i * 15;
    ctx.fillRect(x, cy - 4, 6, 24);
    fillTriangle(ctx, x, cy - 4, x + 6, cy - 4, x + 3, cy - 11, '#e8e2d4');
  }
  ctx.fillRect(cx - 80, cy + 4, 98, 4);

  // Windmill on the right hill.
  const wx = 512;
  const wy = 402;
  fillEllipse(ctx, wx, wy + 6, 48, 8, 'rgba(70,90,50,0.45)');
  ctx.fillStyle = '#e8dcc2';
  ctx.beginPath();
  ctx.moveTo(wx - 30, wy);
  ctx.lineTo(wx - 19, wy - 104);
  ctx.lineTo(wx + 19, wy - 104);
  ctx.lineTo(wx + 30, wy);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(170,140,100,0.3)';
  ctx.beginPath();
  ctx.moveTo(wx + 6, wy);
  ctx.lineTo(wx + 19, wy - 104);
  ctx.lineTo(wx + 30, wy);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(150,120,85,0.5)';
  ctx.lineWidth = 1.8;
  for (let i = 1; i < 5; i++) {
    const y = wy - i * 21;
    const half = 30 - i * 2.2;
    strokeLine(ctx, wx - half, y, wx + half, y, 'rgba(150,120,85,0.5)', 1.8);
  }
  fillTriangle(ctx, wx - 26, wy - 102, wx + 26, wy - 102, wx, wy - 136, '#6e4a3a');
  drawWindow(ctx, wx - 7, wy - 84, 14, 17, true);
  ctx.fillStyle = '#4a3220';
  ctx.beginPath();
  ctx.arc(wx, wy - 18, 11, Math.PI, 0);
  ctx.rect(wx - 11, wy - 18, 22, 18);
  ctx.fill();
  // Four lattice sails; the difference turns them half a step.
  const hubX = wx;
  const hubY = wy - 106;
  const baseAngle = changed.has('windmill-sail') ? Math.PI / 4 + 0.5 : 0.5;
  for (let i = 0; i < 4; i++) {
    const a = baseAngle + (i * Math.PI) / 2;
    const tipX = hubX + Math.cos(a) * 66;
    const tipY = hubY + Math.sin(a) * 66;
    strokeLine(ctx, hubX, hubY, tipX, tipY, '#5a4028', 4.4);
    // Sail cloth on one side of each spar.
    const px = Math.cos(a + Math.PI / 2);
    const py = Math.sin(a + Math.PI / 2);
    ctx.fillStyle = 'rgba(247,242,228,0.92)';
    ctx.beginPath();
    ctx.moveTo(hubX + Math.cos(a) * 18, hubY + Math.sin(a) * 18);
    ctx.lineTo(tipX, tipY);
    ctx.lineTo(tipX + px * 17, tipY + py * 17);
    ctx.lineTo(hubX + Math.cos(a) * 18 + px * 17, hubY + Math.sin(a) * 18 + py * 17);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(120,95,65,0.65)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    for (let j = 1; j < 4; j++) {
      const t = 18 + j * 12;
      strokeLine(ctx, hubX + Math.cos(a) * t, hubY + Math.sin(a) * t,
        hubX + Math.cos(a) * t + px * 17, hubY + Math.sin(a) * t + py * 17,
        'rgba(120,95,65,0.55)', 1.4);
    }
  }
  fillCircle(ctx, hubX, hubY, 8, '#4a3421');
  fillCircle(ctx, hubX, hubY, 3.6, '#e8b84e');

  // Round trees dotted on the hills.
  const roundTree = (x, baseY, h, seed) => {
    const rand = seededRandom(seed);
    ctx.strokeStyle = '#5a4028';
    ctx.lineWidth = h * 0.07;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.quadraticCurveTo(x + 4, baseY - h * 0.4, x, baseY - h * 0.58);
    ctx.stroke();
    for (let i = 0; i < 30; i++) {
      const a = rand() * Math.PI * 2;
      const d = Math.sqrt(rand());
      const px2 = x + Math.cos(a) * d * h * 0.46;
      const py2 = baseY - h * 0.82 + Math.sin(a) * d * h * 0.3;
      const r = h * (0.11 + rand() * 0.1);
      fillCircle(ctx, px2, py2 + 4, r, '#3e6d34');
      fillCircle(ctx, px2, py2, r, rand() > 0.5 ? '#5e9448' : '#6ea854');
      fillCircle(ctx, px2 - r * 0.3, py2 - r * 0.35, r * 0.5, 'rgba(255,240,190,0.45)');
    }
  };
  roundTree(64, 428, 104, 2211);
  roundTree(404, 424, 84, 2212);
  roundTree(150, 402, 66, 2213);
}

function paintForeground(ctx, changed) {
  // Hay bales in the wheat field.
  const hayBale = (x, y, r) => {
    fillEllipse(ctx, x, y + r * 0.8, r * 1.05, r * 0.3, 'rgba(120,90,40,0.4)');
    fillCircle(ctx, x, y, r, '#e0bc62');
    ctx.strokeStyle = 'rgba(160,120,50,0.75)';
    ctx.lineWidth = 2.4;
    for (const f of [0.78, 0.55, 0.32, 0.14]) {
      ctx.beginPath();
      ctx.arc(x, y, r * f, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,240,190,0.5)';
    ctx.beginPath();
    ctx.ellipse(x - r * 0.34, y - r * 0.4, r * 0.32, r * 0.2, -0.6, 0, Math.PI * 2);
    ctx.fill();
  };
  if (!changed.has('hay-bale-gone')) hayBale(66, 398, 27);
  hayBale(146, 452, 22);
  hayBale(40, 478, 18);

  // Sheep grazing the green field.
  const sheep = (x, y, s, flip) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip * s, s);
    fillEllipse(ctx, 0, 26, 36, 7, 'rgba(60,90,45,0.45)');
    ctx.strokeStyle = '#4a4238';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    for (const dx of [-20, -10, 14, 24]) strokeLine(ctx, dx, 10, dx, 26, '#4a4238', 5);
    // Woolly body of overlapping puffs.
    const rand = seededRandom(Math.floor(x * 7 + y));
    for (let i = 0; i < 26; i++) {
      const px = -30 + rand() * 62;
      const py = -16 + rand() * 26;
      const r = 9 + rand() * 8;
      fillCircle(ctx, px, py + 3, r, '#d9d2c2');
      fillCircle(ctx, px, py, r, '#f7f2e4');
    }
    fillEllipse(ctx, 38, -8, 13, 10, '#4a4238');
    fillEllipse(ctx, 30, -16, 8, 4.6, '#4a4238');
    fillCircle(ctx, 42, -11, 2.4, '#ffffff');
    fillCircle(ctx, 42, -11, 1.3, '#20242e');
    fillCircle(ctx, 34, -20, 7, '#f7f2e4');
    ctx.restore();
  };
  if (!changed.has('sheep-gone')) sheep(118, 472, 1, 1);
  sheep(206, 510, 0.82, -1);
  sheep(52, 524, 0.7, 1);

  // Sunflower patch, one tall head towering.
  const sunflower = (x, baseY, h) => {
    ctx.strokeStyle = '#3e7a3a';
    ctx.lineWidth = 4.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.quadraticCurveTo(x + 6, baseY - h * 0.55, x, baseY - h);
    ctx.stroke();
    fillEllipse(ctx, x - 13, baseY - h * 0.42, 14, 6, '#4e9448');
    fillEllipse(ctx, x + 14, baseY - h * 0.62, 15, 6.5, '#5ea854');
    const hy = baseY - h;
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      ctx.save();
      ctx.translate(x + Math.cos(a) * 17, hy + Math.sin(a) * 17);
      ctx.rotate(a);
      fillEllipse(ctx, 6, 0, 11, 5, '#f2b84e');
      ctx.restore();
    }
    fillCircle(ctx, x, hy, 15, '#6e4a26');
    const seeds = seededRandom(Math.floor(x * 3));
    for (let i = 0; i < 22; i++) {
      const a = seeds() * Math.PI * 2;
      const d = Math.sqrt(seeds()) * 11;
      fillCircle(ctx, x + Math.cos(a) * d, hy + Math.sin(a) * d, 1.7, '#4a3018');
    }
  };
  if (!changed.has('sunflower-gone')) sunflower(356, 540, 62);
  sunflower(318, 544, 44);
  sunflower(394, 542, 50);
  sunflower(282, 546, 36);

  // Rowboat moored under the bridge.
  if (!changed.has('boat-gone')) {
    const bx = 482;
    const by = 504;
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(bx, by + 20, 52, 9, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#a8433a';
    ctx.beginPath();
    ctx.moveTo(bx - 46, by);
    ctx.lineTo(bx + 46, by);
    ctx.lineTo(bx + 32, by + 20);
    ctx.lineTo(bx - 32, by + 20);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#c9574c';
    ctx.fillRect(bx - 46, by, 92, 7);
    ctx.fillStyle = '#f2e6ce';
    ctx.fillRect(bx - 46, by + 7, 92, 4);
    ctx.fillStyle = '#8a6238';
    ctx.fillRect(bx - 30, by - 5, 60, 6);
    ctx.fillRect(bx - 12, by - 5, 8, 12);
    // Oar resting across the gunwale and a lantern at the bow.
    strokeLine(ctx, bx - 8, by - 8, bx + 40, by + 16, '#a9764a', 4);
    fillEllipse(ctx, bx + 44, by + 19, 10, 4.6, '#a9764a');
    strokeLine(ctx, bx - 42, by, bx - 42, by - 26, '#4a3421', 3.4);
    radialGlow(ctx, bx - 42, by - 32, 30, 'rgba(255,190,90,0.85)', 0.8);
    fillRoundedRect(ctx, bx - 49, by - 40, 14, 17, 3, '#ffcf7d');
    ctx.strokeStyle = '#4a3421';
    ctx.lineWidth = 2;
    ctx.strokeRect(bx - 49, by - 40, 14, 17);
    // Fishing rod and bucket.
    strokeLine(ctx, bx + 18, by - 4, bx + 58, by - 44, '#5a4028', 2.6);
    ctx.strokeStyle = 'rgba(240,246,255,0.8)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(bx + 58, by - 44);
    ctx.quadraticCurveTo(bx + 66, by - 20, bx + 62, by + 6);
    ctx.stroke();
    fillCircle(ctx, bx + 62, by + 8, 3, '#d64541');
    ctx.fillStyle = '#7d8c9e';
    ctx.beginPath();
    ctx.moveTo(bx - 26, by - 16);
    ctx.lineTo(bx - 8, by - 16);
    ctx.lineTo(bx - 11, by - 2);
    ctx.lineTo(bx - 23, by - 2);
    ctx.closePath();
    ctx.fill();
  }

  // Valley sign by the bridge path.
  strokeLine(ctx, 556, 454, 556, 496, '#5a4028', 6);
  drawSign(ctx, 514, 440, 84, 28, changed.has('sign-number') ? 'VALLEY 1' : 'VALLEY 6', '#4a3421', '#ffe9b8', 14.5);

  // Wildflower drifts across the foreground, seeded to match.
  const flowers = seededRandom(97531);
  const tones = ['#ffffff', '#ffd93d', '#e56b9c', '#c9a8f7'];
  for (let i = 0; i < 110; i++) {
    const x = flowers() * 430;
    const y = 452 + flowers() * 92;
    ctx.save();
    ctx.globalAlpha = 0.55 + flowers() * 0.45;
    fillCircle(ctx, x, y, 2 + flowers() * 2.2, tones[Math.floor(flowers() * tones.length)]);
    ctx.restore();
  }
}

export function paintBalloonScene(ctx, changed) {
  paintSkyAndBalloons(ctx, changed);
  paintValley(ctx, changed);
  paintForeground(ctx, changed);
}
