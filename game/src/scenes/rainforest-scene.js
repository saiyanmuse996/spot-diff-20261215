// Scene: a rainforest waterfall. Cliff, falling water, rainbow mist, a rope
// bridge, toucan, monkey, parrot and a stilt hut. Painted into a 604x548
// panel; `changed` names which differences this panel carries.

import {
  verticalGradient, radialGlow, fillCircle, fillEllipse, fillTriangle,
  strokeLine, drawWindow, drawLantern, drawSign, seededRandom, fillRoundedRect,
} from '../scene-kit.js';

export const RAINFOREST_DIFFERENCES = [
  { id: 'toucan-gone', x: 118, y: 138, r: 36, label: 'The toucan flew off' },
  { id: 'rainbow-gone', x: 438, y: 176, r: 42, label: 'The rainbow faded away' },
  { id: 'monkey-gone', x: 518, y: 302, r: 38, label: 'The monkey swung away' },
  { id: 'hut-window-dark', x: 98, y: 362, r: 34, label: 'A hut window went dark' },
  { id: 'butterfly-gone', x: 300, y: 248, r: 34, label: 'A blue butterfly is missing' },
  { id: 'frog-gone', x: 182, y: 492, r: 34, label: 'The frog left its lily pad' },
  { id: 'sign-number', x: 502, y: 488, r: 36, label: 'The falls sign number changed' },
  { id: 'orchid-colour', x: 384, y: 472, r: 34, label: 'The orchids changed colour' },
  { id: 'lantern-dark', x: 252, y: 420, r: 34, label: 'A trail lantern went out' },
  { id: 'parrot-gone', x: 452, y: 116, r: 34, label: 'The parrot flew off' },
  { id: 'mushrooms-gone', x: 72, y: 502, r: 34, label: 'The mushrooms vanished' },
  { id: 'bridge-flag-gone', x: 342, y: 332, r: 34, label: 'A bridge flag is missing' },
];

function leafCluster(ctx, x, y, s, tones, seed) {
  const rand = seededRandom(seed);
  for (let i = 0; i < 16; i++) {
    const angle = rand() * Math.PI * 2;
    const dist = rand() * s;
    const lx = x + Math.cos(angle) * dist;
    const ly = y + Math.sin(angle) * dist * 0.62;
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(angle + 0.6);
    ctx.fillStyle = tones[i % tones.length];
    ctx.beginPath();
    ctx.ellipse(0, 0, s * (0.34 + rand() * 0.3), s * 0.13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function paintBackdrop(ctx, changed) {
  verticalGradient(ctx, 0, 0, 604, 548, [
    [0, '#0e2e2a'], [0.4, '#17503c'], [0.75, '#1e6b4a'], [1, '#14402e'],
  ]);
  // Shafts of light through the canopy.
  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = '#fff3b0';
  for (const [x, w] of [[120, 54], [286, 76], [452, 48]]) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + w, 0);
    ctx.lineTo(x + w + 92, 548);
    ctx.lineTo(x + 30, 548);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  // Distant canopy layers.
  leafCluster(ctx, 70, 60, 110, ['#123f30', '#17503c', '#1a5c42'], 11);
  leafCluster(ctx, 300, 34, 130, ['#123f30', '#17503c', '#1e6b4a'], 22);
  leafCluster(ctx, 540, 66, 116, ['#123f30', '#17503c', '#1a5c42'], 33);
  leafCluster(ctx, 170, 130, 84, ['#17503c', '#1e6b4a', '#258257'], 44);
  leafCluster(ctx, 470, 140, 88, ['#17503c', '#1e6b4a', '#258257'], 55);

  // Rocky cliff the falls pour over.
  ctx.fillStyle = '#4a5a52';
  ctx.beginPath();
  ctx.moveTo(196, 548);
  ctx.lineTo(210, 240);
  ctx.quadraticCurveTo(216, 168, 282, 150);
  ctx.lineTo(356, 150);
  ctx.quadraticCurveTo(410, 170, 414, 250);
  ctx.lineTo(428, 548);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.beginPath();
  ctx.moveTo(356, 150);
  ctx.quadraticCurveTo(410, 170, 414, 250);
  ctx.lineTo(428, 548);
  ctx.lineTo(368, 548);
  ctx.closePath();
  ctx.fill();
  // Moss and rock strata.
  const rand = seededRandom(60606);
  for (let i = 0; i < 30; i++) {
    ctx.save();
    ctx.globalAlpha = 0.35 + rand() * 0.4;
    fillEllipse(ctx, 216 + rand() * 196, 180 + rand() * 340, 8 + rand() * 20, 4 + rand() * 7,
      rand() > 0.5 ? '#2e7d4f' : '#5d7166');
    ctx.restore();
  }
  leafCluster(ctx, 252, 156, 58, ['#1e6b4a', '#258257', '#2e9e6b'], 66);
  leafCluster(ctx, 392, 162, 52, ['#1e6b4a', '#258257', '#2e9e6b'], 77);

  // Rainbow in the mist, right of the falls.
  if (!changed.has('rainbow-gone')) {
    ctx.save();
    ctx.globalAlpha = 0.75;
    const bands = ['#ff6b6b', '#ffa94d', '#ffd93d', '#6bcb77', '#4d96ff'];
    bands.forEach((tone, i) => {
      ctx.strokeStyle = tone;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(438, 268, 96 - i * 8, Math.PI * 1.08, Math.PI * 1.94);
      ctx.stroke();
    });
    ctx.restore();
  }
}

function paintWaterfall(ctx, changed) {
  // The falling sheet: bright core, streaks, foam at the base.
  verticalGradient(ctx, 272, 150, 84, 330, [
    [0, '#dff6fb'], [0.5, '#a8dcf0'], [1, '#eafcff'],
  ]);
  const rand = seededRandom(31337);
  for (let i = 0; i < 46; i++) {
    const x = 276 + rand() * 76;
    const y = 156 + rand() * 300;
    ctx.save();
    ctx.globalAlpha = 0.35 + rand() * 0.55;
    ctx.fillStyle = rand() > 0.45 ? '#ffffff' : '#6fb8d8';
    ctx.fillRect(x, y, 2.4 + rand() * 3, 18 + rand() * 42);
    ctx.restore();
  }
  // Lip of water at the top.
  fillEllipse(ctx, 314, 152, 52, 10, '#eafcff');
  // Mist clouds where it lands.
  ctx.save();
  for (const [x, y, r] of [[268, 472, 40], [314, 458, 52], [362, 472, 42], [314, 488, 58]]) {
    ctx.globalAlpha = 0.5;
    radialGlow(ctx, x, y, r, 'rgba(240,252,255,0.9)', 0.65);
  }
  ctx.restore();

  // Plunge pool with ripples and lily pads.
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(302, 502, 252, 48, 0, 0, Math.PI * 2);
  ctx.clip();
  verticalGradient(ctx, 50, 454, 504, 96, [[0, '#2e8a96'], [1, '#175e6e']]);
  for (let i = 0; i < 30; i++) {
    const x = 70 + rand() * 460;
    const y = 466 + rand() * 68;
    ctx.save();
    ctx.globalAlpha = 0.3 + rand() * 0.45;
    ctx.fillStyle = rand() > 0.5 ? '#dff6fb' : '#7fd4c9';
    ctx.fillRect(x, y, 10 + rand() * 26, 2.2);
    ctx.restore();
  }
  ctx.restore();
  const lily = (x, y, s) => {
    ctx.fillStyle = '#2e9e6b';
    ctx.beginPath();
    ctx.ellipse(x, y, s, s * 0.42, 0, 0.5, Math.PI * 2 - 0.4);
    ctx.lineTo(x, y);
    ctx.closePath();
    ctx.fill();
  };
  lily(182, 498, 30);
  lily(128, 518, 22);
  lily(438, 512, 26);
  fillCircle(ctx, 438, 506, 6, '#f7a8c4');
  fillCircle(ctx, 438, 506, 2.6, '#ffd93d');

  // Frog on its pad.
  if (!changed.has('frog-gone')) {
    const x = 182;
    const y = 492;
    fillEllipse(ctx, x, y, 17, 12, '#3fae5a');
    fillCircle(ctx, x - 9, y - 11, 6.4, '#3fae5a');
    fillCircle(ctx, x + 9, y - 11, 6.4, '#3fae5a');
    fillCircle(ctx, x - 9, y - 12, 3.4, '#ffffff');
    fillCircle(ctx, x + 9, y - 12, 3.4, '#ffffff');
    fillCircle(ctx, x - 9, y - 12, 1.8, '#14231a');
    fillCircle(ctx, x + 9, y - 12, 1.8, '#14231a');
    ctx.strokeStyle = '#1e6b3a';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(x, y - 2, 8, 0.25, Math.PI - 0.25);
    ctx.stroke();
    fillEllipse(ctx, x, y + 5, 9, 6, '#c9efc0');
    fillEllipse(ctx, x - 18, y + 7, 9, 5, '#37945e');
    fillEllipse(ctx, x + 18, y + 7, 9, 5, '#37945e');
  }
}

function paintBridgeAndHut(ctx, changed) {
  // Rope bridge across the gorge, in front of the falls.
  const sagY = (t) => 318 + Math.sin(t * Math.PI) * 30;
  ctx.strokeStyle = '#8a6a44';
  ctx.lineWidth = 3.4;
  for (const lift of [0, -34]) {
    ctx.beginPath();
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const x = 150 + t * 330;
      const y = sagY(t) + lift;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const x = 150 + t * 330;
    strokeLine(ctx, x, sagY(t) - 34, x, sagY(t), 'rgba(138,106,68,0.85)', 2.2);
    // Planks.
    ctx.save();
    ctx.translate(x, sagY(t) + 3);
    ctx.rotate(Math.cos(t * Math.PI) * 0.32);
    ctx.fillStyle = i % 2 ? '#966e48' : '#855f3c';
    ctx.fillRect(-12, -3, 24, 7);
    ctx.restore();
  }
  // Prayer flags along the hand rope; one can vanish.
  const flagTones = ['#4d96ff', '#f5ead6', '#ff6b6b', '#6bcb77', '#ffd93d'];
  for (let i = 0; i < 9; i++) {
    if (i === 5 && changed.has('bridge-flag-gone')) continue;
    const t = 0.08 + i * 0.105;
    const x = 150 + t * 330;
    const y = sagY(t) - 34;
    ctx.fillStyle = flagTones[i % flagTones.length];
    ctx.fillRect(x - 8, y, 16, 13);
  }
  // Bridge posts.
  for (const x of [146, 484]) {
    ctx.fillStyle = '#5a4028';
    ctx.fillRect(x - 5, 272, 10, 74);
    fillCircle(ctx, x, 270, 7, '#6e4a2a');
  }

  // Stilt hut on the left bank.
  const hx = 98;
  const hy = 404;
  for (const dx of [-44, -14, 18, 46]) {
    strokeLine(ctx, hx + dx, hy, hx + dx - 4, hy + 62, '#4a3421', 6);
  }
  ctx.fillStyle = '#8a6242';
  ctx.fillRect(hx - 56, hy - 66, 112, 66);
  ctx.strokeStyle = 'rgba(58,38,22,0.6)';
  ctx.lineWidth = 2.4;
  for (let i = 1; i < 5; i++) {
    strokeLine(ctx, hx - 56, hy - 66 + i * 13, hx + 56, hy - 66 + i * 13, 'rgba(58,38,22,0.45)', 2);
  }
  // Thatch roof.
  fillTriangle(ctx, hx - 70, hy - 62, hx + 70, hy - 62, hx, hy - 122, '#b98a4e');
  ctx.strokeStyle = 'rgba(120,84,40,0.7)';
  ctx.lineWidth = 2;
  const thatch = seededRandom(888);
  for (let i = 0; i < 26; i++) {
    const t = thatch();
    const x = hx - 64 + t * 128;
    const topY = hy - 122 + Math.abs(t - 0.5) * 116;
    strokeLine(ctx, x, topY + 6, x + (thatch() - 0.5) * 8, hy - 64, 'rgba(120,84,40,0.65)', 2);
  }
  drawWindow(ctx, hx - 44, hy - 52, 20, 24, !changed.has('hut-window-dark'));
  drawWindow(ctx, hx + 26, hy - 52, 20, 24, true);
  ctx.fillStyle = '#3a2818';
  ctx.fillRect(hx - 10, hy - 44, 20, 44);
  // Ladder.
  strokeLine(ctx, hx + 34, hy, hx + 48, hy + 58, '#6e4a2a', 4);
  strokeLine(ctx, hx + 50, hy, hx + 64, hy + 58, '#6e4a2a', 4);
  for (let i = 0; i < 4; i++) {
    strokeLine(ctx, hx + 37 + i * 3.4, hy + 12 + i * 13, hx + 53 + i * 3.4, hy + 12 + i * 13, '#6e4a2a', 3.4);
  }
}

function paintCreatures(ctx, changed) {
  // Toucan on a branch, upper left.
  strokeLine(ctx, 30, 176, 196, 148, '#4a3421', 9);
  leafCluster(ctx, 52, 150, 46, ['#1e6b4a', '#258257', '#2e9e6b'], 99);
  if (!changed.has('toucan-gone')) {
    const x = 118;
    const y = 138;
    // Tail.
    fillTriangle(ctx, x - 8, y + 16, x + 6, y + 18, x - 2, y + 58, '#1c2733');
    fillEllipse(ctx, x, y, 19, 25, '#22303e');
    fillEllipse(ctx, x + 5, y + 6, 12, 17, '#f5f2e4');
    fillCircle(ctx, x + 8, y - 26, 14, '#22303e');
    // The great orange beak.
    ctx.fillStyle = '#f28c28';
    ctx.beginPath();
    ctx.moveTo(x + 18, y - 34);
    ctx.quadraticCurveTo(x + 58, y - 30, x + 60, y - 14);
    ctx.quadraticCurveTo(x + 40, y - 12, x + 18, y - 16);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#d64541';
    ctx.beginPath();
    ctx.moveTo(x + 48, y - 20);
    ctx.quadraticCurveTo(x + 60, y - 18, x + 60, y - 14);
    ctx.quadraticCurveTo(x + 52, y - 12, x + 46, y - 14);
    ctx.closePath();
    ctx.fill();
    fillCircle(ctx, x + 12, y - 29, 4.6, '#7fd4f7');
    fillCircle(ctx, x + 12, y - 29, 2.2, '#14231a');
    strokeLine(ctx, x - 4, y + 22, x - 4, y + 30, '#8b93a5', 3);
    strokeLine(ctx, x + 8, y + 22, x + 8, y + 29, '#8b93a5', 3);
  }

  // Parrot on a vine, upper right.
  ctx.strokeStyle = '#2e7d4f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(500, 0);
  ctx.quadraticCurveTo(470, 70, 452, 138);
  ctx.stroke();
  leafCluster(ctx, 520, 44, 44, ['#1e6b4a', '#258257', '#2e9e6b'], 111);
  if (!changed.has('parrot-gone')) {
    const x = 452;
    const y = 116;
    fillTriangle(ctx, x - 6, y + 18, x + 8, y + 18, x + 2, y + 62, '#2a6b8a');
    fillEllipse(ctx, x, y, 16, 23, '#d64541');
    fillEllipse(ctx, x - 8, y + 2, 9, 17, '#2a8a8f');
    fillCircle(ctx, x + 4, y - 24, 12, '#e05252');
    fillEllipse(ctx, x + 8, y - 24, 7, 8, '#f5f2e4');
    fillTriangle(ctx, x + 14, y - 28, x + 14, y - 18, x + 28, y - 20, '#e8dcc0');
    fillCircle(ctx, x + 8, y - 27, 2.4, '#14231a');
  }

  // Monkey hanging by its tail from a right-side branch.
  strokeLine(ctx, 604, 238, 452, 268, '#4a3421', 10);
  leafCluster(ctx, 566, 226, 54, ['#1e6b4a', '#258257', '#2e9e6b'], 122);
  if (!changed.has('monkey-gone')) {
    const x = 518;
    const y = 302;
    ctx.strokeStyle = '#7a5230';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + 6, y + 26);
    ctx.quadraticCurveTo(x + 40, y + 6, x + 30, y - 38);
    ctx.quadraticCurveTo(x + 26, y - 52, x + 12, y - 48);
    ctx.stroke();
    fillEllipse(ctx, x, y + 8, 21, 26, '#8a6242');
    fillEllipse(ctx, x, y + 14, 13, 17, '#d9b98c');
    fillCircle(ctx, x, y - 26, 17, '#8a6242');
    fillEllipse(ctx, x, y - 22, 12, 10, '#e8cfa4');
    fillCircle(ctx, x - 17, y - 28, 6.4, '#8a6242');
    fillCircle(ctx, x + 17, y - 28, 6.4, '#8a6242');
    fillCircle(ctx, x - 5, y - 28, 2.4, '#14231a');
    fillCircle(ctx, x + 5, y - 28, 2.4, '#14231a');
    ctx.strokeStyle = '#5a4028';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(x, y - 19, 6, 0.3, Math.PI - 0.3);
    ctx.stroke();
    strokeLine(ctx, x - 16, y - 2, x - 38, y - 30, '#8a6242', 8);
    strokeLine(ctx, x + 16, y - 2, x + 34, y + 16, '#8a6242', 8);
    strokeLine(ctx, x - 10, y + 30, x - 24, y + 48, '#8a6242', 8);
    strokeLine(ctx, x + 12, y + 30, x + 26, y + 44, '#8a6242', 8);
  }

  // Blue morpho butterfly mid-flight, plus smaller kin.
  const butterfly = (x, y, s, tone) => {
    fillEllipse(ctx, x - s * 0.55, y - s * 0.3, s * 0.62, s * 0.42, tone);
    fillEllipse(ctx, x + s * 0.55, y - s * 0.3, s * 0.62, s * 0.42, tone);
    fillEllipse(ctx, x - s * 0.45, y + s * 0.34, s * 0.48, s * 0.34, tone);
    fillEllipse(ctx, x + s * 0.45, y + s * 0.34, s * 0.48, s * 0.34, tone);
    fillEllipse(ctx, x, y, s * 0.14, s * 0.55, '#22303e');
  };
  if (!changed.has('butterfly-gone')) butterfly(300, 248, 26, '#4d96ff');
  butterfly(196, 300, 15, '#f7a8c4');
  butterfly(420, 392, 14, '#ffd93d');
}

function paintForeground(ctx, changed) {
  // Trail lantern, orchids, mushrooms, sign.
  strokeLine(ctx, 252, 464, 252, 420, '#3a2c1c', 5);
  drawLantern(ctx, 252, 406, !changed.has('lantern-dark'), 1.15);

  const orchid = changed.has('orchid-colour') ? '#f7a8c4' : '#b07fe8';
  for (const [x, y, s] of [[368, 478, 1], [390, 466, 1.2], [404, 484, 0.9]]) {
    ctx.strokeStyle = '#2e7d4f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, y + 26);
    ctx.quadraticCurveTo(x + 4, y + 10, x, y);
    ctx.stroke();
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      fillEllipse(ctx, x + Math.cos(a) * 8 * s, y + Math.sin(a) * 7 * s, 7 * s, 4.6 * s, orchid);
    }
    fillCircle(ctx, x, y, 3.6 * s, '#ffd93d');
  }
  leafCluster(ctx, 384, 508, 40, ['#1e6b4a', '#258257', '#2e9e6b'], 133);

  if (!changed.has('mushrooms-gone')) {
    const mushroom = (x, y, s) => {
      ctx.fillStyle = '#f0e2c8';
      ctx.fillRect(x - 4 * s, y - 12 * s, 8 * s, 13 * s);
      ctx.fillStyle = '#d64541';
      ctx.beginPath();
      ctx.arc(x, y - 12 * s, 13 * s, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      fillCircle(ctx, x - 5 * s, y - 18 * s, 2.2 * s, '#ffffff');
      fillCircle(ctx, x + 4 * s, y - 21 * s, 1.8 * s, '#ffffff');
    };
    mushroom(60, 514, 1.15);
    mushroom(86, 520, 0.85);
    mushroom(44, 524, 0.7);
  }

  strokeLine(ctx, 502, 502, 502, 534, '#4a3421', 6);
  drawSign(ctx, 464, 474, 76, 28, changed.has('sign-number') ? 'FALLS 4' : 'FALLS 9', '#2c4634', '#dff6c9', 15);

  // Foreground fronds framing the corners.
  leafCluster(ctx, 16, 540, 74, ['#14402e', '#1e6b4a', '#258257'], 144);
  leafCluster(ctx, 592, 536, 78, ['#14402e', '#1e6b4a', '#258257'], 155);
  leafCluster(ctx, 8, 300, 52, ['#17503c', '#1e6b4a'], 166);
  // Fireflies / drifting spores.
  const rand = seededRandom(2024);
  ctx.save();
  for (let i = 0; i < 36; i++) {
    ctx.globalAlpha = 0.3 + rand() * 0.6;
    fillCircle(ctx, rand() * 604, 120 + rand() * 400, 1 + rand() * 1.8, '#ffe98a');
  }
  ctx.restore();
}

export function paintRainforestScene(ctx, changed) {
  paintBackdrop(ctx, changed);
  paintWaterfall(ctx, changed);
  paintBridgeAndHut(ctx, changed);
  paintCreatures(ctx, changed);
  paintForeground(ctx, changed);
}
