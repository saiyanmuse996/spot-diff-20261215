// Scene: an alpine village at blue-hour dawn. Snow peaks, a cable car, a
// clock tower, chalets with lit windows, a frozen pond and a snowman.
// Painted into a 604x548 panel; `changed` names this panel's differences.

import {
  verticalGradient, radialGlow, fillCircle, fillEllipse, fillTriangle,
  strokeLine, drawWindow, drawLantern, drawPine, drawBird, drawSign,
  seededRandom, fillRoundedRect,
} from '../scene-kit.js';

export const ALPINE_DIFFERENCES = [
  { id: 'peak-flag-gone', x: 150, y: 82, r: 34, label: 'The summit flag is missing' },
  { id: 'cable-car-gone', x: 438, y: 116, r: 38, label: 'The cable car never arrived' },
  { id: 'clock-time', x: 518, y: 204, r: 36, label: 'The tower clock shows a different hour' },
  { id: 'chalet-window-dark', x: 118, y: 332, r: 34, label: 'A chalet window went dark' },
  { id: 'smoke-gone', x: 244, y: 252, r: 38, label: 'The chimney smoke stopped' },
  { id: 'snowman-scarf', x: 452, y: 444, r: 36, label: 'The snowman changed its scarf' },
  { id: 'sled-gone', x: 96, y: 478, r: 38, label: 'The sled is missing' },
  { id: 'lantern-dark', x: 332, y: 424, r: 34, label: 'A path lantern went out' },
  { id: 'sign-number', x: 548, y: 492, r: 36, label: 'The trail sign number changed' },
  { id: 'pine-gone', x: 58, y: 398, r: 38, label: 'A snowy pine is missing' },
  { id: 'wreath-gone', x: 288, y: 366, r: 32, label: 'The door wreath is gone' },
  { id: 'skater-gone', x: 232, y: 498, r: 36, label: 'The ice skater left the pond' },
];

function paintSkyAndPeaks(ctx, changed) {
  verticalGradient(ctx, 0, 0, 604, 548, [
    [0, '#1d2b52'], [0.34, '#4a5f96'], [0.58, '#c98aa0'], [0.78, '#f2c49b'], [1, '#e8eef7'],
  ]);
  // Pale dawn moon and early stars.
  radialGlow(ctx, 84, 66, 70, 'rgba(230,238,255,0.55)', 0.6);
  fillCircle(ctx, 84, 66, 21, '#eef2fb');
  fillCircle(ctx, 76, 60, 4, 'rgba(180,190,215,0.6)');
  fillCircle(ctx, 92, 74, 3, 'rgba(180,190,215,0.55)');
  const rand = seededRandom(12041);
  for (let i = 0; i < 60; i++) {
    ctx.save();
    ctx.globalAlpha = 0.25 + rand() * 0.6;
    fillCircle(ctx, rand() * 604, rand() * 150, 0.7 + rand() * 1.4, '#ffffff');
    ctx.restore();
  }
  drawBird(ctx, 300, 84, 11, '#2c3550');
  drawBird(ctx, 348, 112, 9, '#333d5c', -1);
  drawBird(ctx, 548, 70, 10, '#2c3550');

  // Three snow peaks, the tallest carrying a summit flag.
  const peak = (cx, top, halfW, base, tone, shade) => {
    fillTriangle(ctx, cx - halfW, base, cx + halfW, base, cx, top, tone);
    fillTriangle(ctx, cx, top, cx + halfW, base, cx + halfW * 0.18, base, shade);
    // Snow cap with a jagged lower edge.
    ctx.fillStyle = '#f4f8ff';
    ctx.beginPath();
    ctx.moveTo(cx - halfW * 0.34, top + (base - top) * 0.34);
    ctx.lineTo(cx, top);
    ctx.lineTo(cx + halfW * 0.34, top + (base - top) * 0.34);
    ctx.lineTo(cx + halfW * 0.16, top + (base - top) * 0.26);
    ctx.lineTo(cx + halfW * 0.02, top + (base - top) * 0.38);
    ctx.lineTo(cx - halfW * 0.14, top + (base - top) * 0.27);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(190,205,235,0.5)';
    ctx.beginPath();
    ctx.moveTo(cx, top);
    ctx.lineTo(cx + halfW * 0.34, top + (base - top) * 0.34);
    ctx.lineTo(cx + halfW * 0.16, top + (base - top) * 0.26);
    ctx.lineTo(cx + halfW * 0.02, top + (base - top) * 0.38);
    ctx.closePath();
    ctx.fill();
  };
  peak(150, 62, 168, 348, '#5d6f9e', '#4a5a86');
  peak(392, 108, 150, 348, '#6b7cab', '#55679a');
  peak(560, 148, 120, 348, '#7c8cba', '#6577a8');
  if (!changed.has('peak-flag-gone')) {
    strokeLine(ctx, 150, 62, 150, 38, '#2c2438', 3);
    fillTriangle(ctx, 150, 38, 150, 52, 176, 45, '#d64541');
  }

  // Cable-car line sweeping down from the right peak to the village.
  strokeLine(ctx, 604, 66, 356, 196, 'rgba(30,34,52,0.8)', 2.2);
  strokeLine(ctx, 604, 78, 356, 208, 'rgba(30,34,52,0.55)', 1.6);
  strokeLine(ctx, 356, 196, 356, 268, '#3a3244', 5);
  strokeLine(ctx, 338, 210, 374, 210, '#3a3244', 4);
  if (!changed.has('cable-car-gone')) {
    strokeLine(ctx, 438, 122, 438, 138, '#2c2438', 3.4);
    fillRoundedRect(ctx, 414, 138, 48, 38, 7, '#c0392b');
    fillRoundedRect(ctx, 414, 138, 48, 10, 5, '#96281f');
    drawWindow(ctx, 421, 150, 14, 16, true, '#ffe2a8');
    drawWindow(ctx, 441, 150, 14, 16, true, '#ffe2a8');
    ctx.fillStyle = '#f5ead6';
    ctx.fillRect(414, 168, 48, 4);
  }
}

function paintVillage(ctx, changed) {
  // Snowfield the village sits on.
  verticalGradient(ctx, 0, 330, 604, 218, [
    [0, '#dfe9f7'], [0.4, '#eef4fc'], [1, '#fbfdff'],
  ]);
  ctx.fillStyle = 'rgba(170,195,230,0.45)';
  ctx.beginPath();
  ctx.moveTo(0, 386);
  ctx.quadraticCurveTo(180, 356, 360, 382);
  ctx.quadraticCurveTo(500, 400, 604, 384);
  ctx.lineTo(604, 548);
  ctx.lineTo(0, 548);
  ctx.closePath();
  ctx.fill();

  const chalet = (x, y, w, h, wall, roof, windows) => {
    ctx.fillStyle = 'rgba(120,150,200,0.35)';
    fillEllipse(ctx, x + w / 2, y + h + 7, w * 0.62, 9, 'rgba(120,150,200,0.35)');
    ctx.fillStyle = wall;
    ctx.fillRect(x, y, w, h);
    // Timber beams.
    ctx.strokeStyle = 'rgba(58,38,22,0.55)';
    ctx.lineWidth = 3;
    ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
    ctx.beginPath();
    ctx.moveTo(x, y + h * 0.45);
    ctx.lineTo(x + w, y + h * 0.45);
    ctx.stroke();
    // Steep roof with a snow blanket.
    fillTriangle(ctx, x - 12, y + 4, x + w + 12, y + 4, x + w / 2, y - h * 0.72, roof);
    ctx.fillStyle = '#f7fbff';
    ctx.beginPath();
    ctx.moveTo(x - 12, y + 4);
    ctx.lineTo(x + w / 2, y - h * 0.72);
    ctx.lineTo(x + w + 12, y + 4);
    ctx.lineTo(x + w * 0.82, y - 2);
    ctx.lineTo(x + w / 2, y - h * 0.72 + 13);
    ctx.lineTo(x + w * 0.18, y - 2);
    ctx.closePath();
    ctx.fill();
    windows.forEach(([wx, wy, lit]) => drawWindow(ctx, x + wx, y + wy, 15, 18, lit));
    ctx.fillStyle = '#3a2818';
    ctx.fillRect(x + w / 2 - 9, y + h - 34, 18, 34);
    fillCircle(ctx, x + w / 2 + 5, y + h - 17, 2, '#ffd98a');
  };

  chalet(66, 308, 104, 84, '#8a6242', '#5a3a2c', [
    [14, 16, !changed.has('chalet-window-dark')], [72, 16, true],
  ]);
  chalet(222, 322, 118, 92, '#966e48', '#63402e', [[16, 18, true], [84, 18, true]]);
  chalet(392, 330, 86, 72, '#7d583a', '#52342a', [[12, 14, true], [56, 14, false]]);

  // Chimney and its smoke curls on the middle chalet.
  ctx.fillStyle = '#6e4a3a';
  ctx.fillRect(238, 268, 16, 30);
  ctx.fillStyle = '#f7fbff';
  ctx.fillRect(235, 263, 22, 7);
  if (!changed.has('smoke-gone')) {
    ctx.save();
    ctx.globalAlpha = 0.5;
    fillEllipse(ctx, 246, 248, 10, 7, '#ffffff');
    fillEllipse(ctx, 256, 232, 14, 9, '#ffffff');
    fillEllipse(ctx, 270, 214, 18, 11, '#ffffff');
    ctx.restore();
  }

  // Wreath on the middle chalet door.
  if (!changed.has('wreath-gone')) {
    ctx.strokeStyle = '#2e6b3e';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(288, 366, 11, 0, Math.PI * 2);
    ctx.stroke();
    fillCircle(ctx, 280, 358, 3, '#d64541');
    fillCircle(ctx, 296, 358, 3, '#d64541');
    fillCircle(ctx, 288, 378, 3, '#d64541');
    fillTriangle(ctx, 288, 380, 280, 390, 296, 390, '#c0392b');
  }

  // Clock tower on the right.
  ctx.fillStyle = '#e6ddcf';
  ctx.fillRect(492, 218, 52, 178);
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  ctx.fillRect(526, 218, 18, 178);
  fillTriangle(ctx, 484, 220, 552, 220, 518, 152, '#4a5a86');
  ctx.fillStyle = '#f7fbff';
  fillTriangle(ctx, 504, 186, 532, 186, 518, 152, '#f7fbff');
  strokeLine(ctx, 518, 152, 518, 134, '#2c2438', 3);
  fillCircle(ctx, 518, 131, 4, '#ffb347');
  // Clock face: hands move with the difference.
  radialGlow(ctx, 518, 204, 44, 'rgba(255,220,150,0.6)', 0.55);
  fillCircle(ctx, 518, 204, 27, '#f8f2df');
  ctx.strokeStyle = '#3a2c1c';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.arc(518, 204, 27, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    strokeLine(ctx,
      518 + Math.cos(a) * 21, 204 + Math.sin(a) * 21,
      518 + Math.cos(a) * 25, 204 + Math.sin(a) * 25, '#3a2c1c', 2);
  }
  const hourAngle = changed.has('clock-time') ? -0.4 : -2.2;
  strokeLine(ctx, 518, 204, 518 + Math.cos(hourAngle) * 14, 204 + Math.sin(hourAngle) * 14, '#2c2438', 4);
  strokeLine(ctx, 518, 204, 518 + 6, 204 - 19, '#2c2438', 3);
  fillCircle(ctx, 518, 204, 3.4, '#c0392b');
  drawWindow(ctx, 510, 262, 16, 24, true);
  drawWindow(ctx, 510, 318, 16, 24, false);
  ctx.fillStyle = '#3a2818';
  ctx.beginPath();
  ctx.arc(518, 396, 13, Math.PI, 0);
  ctx.rect(505, 396, 26, 0);
  ctx.fill();
  ctx.fillRect(505, 378, 26, 18);

  // Snowy pines framing the village.
  const snowyPine = (x, baseY, h) => {
    drawPine(ctx, x, baseY, h, '#2c5a44', '#1e4634');
    ctx.save();
    ctx.globalAlpha = 0.85;
    fillEllipse(ctx, x, baseY - h * 0.86, h * 0.1, 4, '#ffffff');
    fillEllipse(ctx, x - h * 0.08, baseY - h * 0.58, h * 0.14, 4.5, '#ffffff');
    fillEllipse(ctx, x + h * 0.06, baseY - h * 0.32, h * 0.17, 5, '#ffffff');
    ctx.restore();
  };
  if (!changed.has('pine-gone')) snowyPine(58, 438, 104);
  snowyPine(196, 424, 84);
  snowyPine(368, 430, 92);
  snowyPine(472, 422, 76);
  snowyPine(578, 440, 96);
}

function paintForeground(ctx, changed) {
  // Frozen pond, lower left, with skate scratches.
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(196, 502, 168, 42, 0, 0, Math.PI * 2);
  ctx.clip();
  verticalGradient(ctx, 28, 460, 336, 84, [[0, '#a8cdea'], [1, '#d8ecfa']]);
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 1.6;
  const rand = seededRandom(777);
  for (let i = 0; i < 16; i++) {
    const x = 50 + rand() * 290;
    const y = 474 + rand() * 52;
    ctx.beginPath();
    ctx.arc(x, y, 12 + rand() * 26, rand() * 3, rand() * 3 + 1.4);
    ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(140,175,220,0.8)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(196, 502, 168, 42, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Skater mid-glide.
  if (!changed.has('skater-gone')) {
    const x = 232;
    const y = 498;
    fillEllipse(ctx, x, y + 26, 26, 5, 'rgba(120,160,210,0.45)');
    strokeLine(ctx, x, y + 2, x - 14, y + 24, '#33415e', 5);
    strokeLine(ctx, x, y + 2, x + 18, y + 18, '#33415e', 5);
    strokeLine(ctx, x - 20, y + 26, x - 6, y + 26, '#8b93a5', 2.4);
    strokeLine(ctx, x + 12, y + 20, x + 26, y + 20, '#8b93a5', 2.4);
    ctx.fillStyle = '#c0392b';
    ctx.beginPath();
    ctx.moveTo(x - 8, y + 4);
    ctx.lineTo(x + 9, y + 4);
    ctx.lineTo(x + 6, y - 22);
    ctx.lineTo(x - 5, y - 22);
    ctx.closePath();
    ctx.fill();
    strokeLine(ctx, x - 4, y - 18, x - 24, y - 6, '#c0392b', 5);
    strokeLine(ctx, x + 5, y - 18, x + 24, y - 26, '#c0392b', 5);
    fillCircle(ctx, x, y - 30, 8, '#f2c49b');
    ctx.fillStyle = '#2a8a8f';
    ctx.beginPath();
    ctx.arc(x, y - 32, 8.4, Math.PI, 0);
    ctx.fill();
    fillCircle(ctx, x, y - 42, 3.6, '#f5ead6');
  }

  // Wooden sled with a plaid blanket.
  if (!changed.has('sled-gone')) {
    const x = 96;
    const y = 478;
    ctx.strokeStyle = '#7a4a2a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x - 38, y + 22);
    ctx.quadraticCurveTo(x + 40, y + 22, x + 46, y + 4);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 38, y + 30);
    ctx.lineTo(x + 34, y + 30);
    ctx.stroke();
    for (const dx of [-26, -6, 14]) strokeLine(ctx, x + dx, y + 8, x + dx, y + 28, '#8a5a34', 4);
    ctx.fillStyle = '#966e48';
    ctx.fillRect(x - 40, y, 80, 9);
    ctx.fillStyle = '#b03a3a';
    ctx.fillRect(x - 30, y - 16, 52, 17);
    ctx.fillStyle = 'rgba(245,234,214,0.75)';
    for (let i = 0; i < 4; i++) ctx.fillRect(x - 30 + i * 14, y - 16, 4, 17);
    ctx.fillRect(x - 30, y - 9, 52, 4);
    strokeLine(ctx, x + 40, y + 6, x + 62, y - 8, '#5a4028', 2.4);
  }

  // Path lanterns.
  const lanternPost = (x, y, lit) => {
    strokeLine(ctx, x, y + 44, x, y, '#3a3244', 5);
    drawLantern(ctx, x, y - 14, lit, 1.15);
    fillEllipse(ctx, x, y + 46, 16, 4, 'rgba(120,150,200,0.4)');
  };
  lanternPost(332, 424, !changed.has('lantern-dark'));
  lanternPost(420, 452, true);

  // Snowman with carrot nose, coal smile and a scarf.
  const sx = 452;
  const sy = 452;
  fillEllipse(ctx, sx, sy + 44, 40, 8, 'rgba(120,150,200,0.45)');
  fillCircle(ctx, sx, sy + 22, 30, '#ffffff');
  fillCircle(ctx, sx, sy - 16, 21, '#ffffff');
  fillCircle(ctx, sx, sy - 44, 15, '#ffffff');
  ctx.fillStyle = 'rgba(170,195,230,0.5)';
  ctx.beginPath();
  ctx.arc(sx + 8, sy + 24, 26, -0.7, 1.1);
  ctx.lineTo(sx + 8, sy + 24);
  ctx.fill();
  fillCircle(ctx, sx - 5, sy - 48, 2.4, '#20242e');
  fillCircle(ctx, sx + 5, sy - 48, 2.4, '#20242e');
  fillTriangle(ctx, sx, sy - 44, sx, sy - 38, sx + 20, sy - 41, '#e8862e');
  for (let i = 0; i < 4; i++) {
    fillCircle(ctx, sx - 7 + i * 4.6, sy - 33 + Math.sin(i) * 1.6, 1.7, '#20242e');
  }
  fillCircle(ctx, sx, sy - 12, 2.6, '#20242e');
  fillCircle(ctx, sx, sy + 2, 2.6, '#20242e');
  fillCircle(ctx, sx, sy + 16, 2.6, '#20242e');
  strokeLine(ctx, sx - 18, sy - 18, sx - 42, sy - 36, '#5a4028', 3.4);
  strokeLine(ctx, sx + 18, sy - 18, sx + 40, sy - 30, '#5a4028', 3.4);
  const scarf = changed.has('snowman-scarf') ? '#2a8a8f' : '#c0392b';
  ctx.fillStyle = scarf;
  ctx.fillRect(sx - 15, sy - 33, 30, 9);
  ctx.fillRect(sx + 6, sy - 26, 10, 24);
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.fillRect(sx + 6, sy - 12, 10, 3.4);
  ctx.fillRect(sx - 15, sy - 29, 30, 3);

  // Trail sign and a firewood stack.
  strokeLine(ctx, 548, 492, 548, 528, '#5a4028', 6);
  drawSign(ctx, 512, 478, 72, 28, changed.has('sign-number') ? 'ALP 2' : 'ALP 7', '#4a3421', '#ffe9b8', 16);
  ctx.fillStyle = '#f7fbff';
  ctx.fillRect(512, 474, 72, 6);
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 4 - (row === 2 ? 1 : 0); i++) {
      const x = 356 + i * 17 + row * 8;
      const y = 512 - row * 14;
      fillCircle(ctx, x, y, 8, '#a9764a');
      fillCircle(ctx, x, y, 4.6, '#c99a68');
    }
  }

  // Falling snow, seeded so both panels match flake for flake.
  const snow = seededRandom(4242);
  ctx.save();
  for (let i = 0; i < 130; i++) {
    ctx.globalAlpha = 0.35 + snow() * 0.6;
    fillCircle(ctx, snow() * 604, snow() * 548, 0.9 + snow() * 2.1, '#ffffff');
  }
  ctx.restore();
}

export function paintAlpineScene(ctx, changed) {
  paintSkyAndPeaks(ctx, changed);
  paintVillage(ctx, changed);
  paintForeground(ctx, changed);
}
