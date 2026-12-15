// Scene: an undersea reef. Turtle, jellyfish, octopus, treasure chest,
// shipwreck, seahorse and coral gardens in blue-green light. Painted into
// a 604x548 panel; `changed` names which differences this panel carries.

import {
  verticalGradient, radialGlow, fillCircle, fillEllipse, fillTriangle,
  strokeLine, drawWindow, seededRandom, fillRoundedRect,
} from '../scene-kit.js';

export const UNDERSEA_DIFFERENCES = [
  { id: 'turtle-gone', x: 420, y: 148, r: 42, label: 'The sea turtle swam away' },
  { id: 'jellyfish-colour', x: 118, y: 118, r: 38, label: 'The jellyfish changed colour' },
  { id: 'octopus-gone', x: 508, y: 428, r: 40, label: 'The octopus slipped away' },
  { id: 'chest-closed', x: 182, y: 468, r: 40, label: 'The treasure chest was shut' },
  { id: 'seahorse-gone', x: 262, y: 318, r: 34, label: 'The seahorse is missing' },
  { id: 'starfish-colour', x: 92, y: 510, r: 34, label: 'The starfish changed colour' },
  { id: 'clam-pearl-gone', x: 468, y: 510, r: 36, label: 'The pearl is missing from the clam' },
  { id: 'fish-gone', x: 302, y: 202, r: 34, label: 'A clownfish left the school' },
  { id: 'crab-gone', x: 372, y: 504, r: 34, label: 'The crab scuttled off' },
  { id: 'wreck-window-dark', x: 100, y: 332, r: 34, label: 'A wreck porthole went dark' },
  { id: 'anchor-gone', x: 316, y: 438, r: 38, label: 'The anchor is missing' },
  { id: 'coral-colour', x: 544, y: 298, r: 36, label: 'The staghorn coral changed colour' },
];

function paintWater(ctx) {
  verticalGradient(ctx, 0, 0, 604, 548, [
    [0, '#7fd4e8'], [0.3, '#2e9ec4'], [0.62, '#17779e'], [1, '#0d4a6e'],
  ]);
  // Sunlight rays slanting down.
  ctx.save();
  ctx.globalAlpha = 0.17;
  ctx.fillStyle = '#fffbe0';
  for (const [x, w] of [[60, 62], [220, 92], [420, 58]]) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + w, 0);
    ctx.lineTo(x + w + 130, 548);
    ctx.lineTo(x + 40, 548);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  // Surface shimmer at the top.
  const rand = seededRandom(555);
  for (let i = 0; i < 40; i++) {
    ctx.save();
    ctx.globalAlpha = 0.35 + rand() * 0.5;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(rand() * 580, rand() * 34, 12 + rand() * 30, 2.6);
    ctx.restore();
  }
  // Plankton motes and rising bubbles.
  for (let i = 0; i < 70; i++) {
    ctx.save();
    ctx.globalAlpha = 0.2 + rand() * 0.45;
    fillCircle(ctx, rand() * 604, rand() * 548, 0.8 + rand() * 1.6, '#dff6fb');
    ctx.restore();
  }
  const bubble = (x, y, r) => {
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
    fillCircle(ctx, x - r * 0.35, y - r * 0.35, r * 0.22, 'rgba(255,255,255,0.9)');
  };
  for (const [x, y, r] of [
    [196, 120, 6], [208, 92, 4.4], [188, 66, 3.4], [470, 240, 5.4],
    [484, 208, 4], [462, 182, 3], [330, 330, 4.6], [344, 300, 3.4],
    [84, 238, 4.2], [96, 212, 3],
  ]) bubble(x, y, r);
  // Distant reef silhouettes.
  ctx.fillStyle = 'rgba(13,74,110,0.55)';
  ctx.beginPath();
  ctx.moveTo(0, 548);
  ctx.lineTo(0, 430);
  ctx.quadraticCurveTo(90, 386, 170, 428);
  ctx.quadraticCurveTo(260, 472, 350, 430);
  ctx.quadraticCurveTo(470, 380, 604, 436);
  ctx.lineTo(604, 548);
  ctx.closePath();
  ctx.fill();
}

function drawKelp(ctx, x, baseY, h, tone, seed) {
  const rand = seededRandom(seed);
  ctx.strokeStyle = tone;
  ctx.lineCap = 'round';
  for (let strand = -1; strand <= 1; strand++) {
    ctx.lineWidth = 6 - Math.abs(strand) * 1.6;
    ctx.beginPath();
    ctx.moveTo(x + strand * 12, baseY);
    const sway = (rand() - 0.5) * 40;
    ctx.bezierCurveTo(
      x + strand * 12 + sway, baseY - h * 0.36,
      x + strand * 12 - sway, baseY - h * 0.7,
      x + strand * 12 + sway * 0.7, baseY - h,
    );
    ctx.stroke();
    for (let i = 1; i < 5; i++) {
      const t = i / 5;
      fillEllipse(ctx, x + strand * 12 + Math.sin(t * 5 + seed) * 10, baseY - h * t,
        9, 4.4, tone);
    }
  }
}

function drawCoral(ctx, x, baseY, s, tone, tip) {
  ctx.strokeStyle = tone;
  ctx.lineCap = 'round';
  const branch = (bx, by, angle, len, width, depth) => {
    const ex = bx + Math.cos(angle) * len;
    const ey = by + Math.sin(angle) * len;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    fillCircle(ctx, ex, ey, width * 0.62, tip);
    if (depth === 0) return;
    branch(ex, ey, angle - 0.5, len * 0.72, width * 0.72, depth - 1);
    branch(ex, ey, angle + 0.44, len * 0.72, width * 0.72, depth - 1);
  };
  branch(x, baseY, -Math.PI / 2, 34 * s, 9 * s, 3);
}

function paintReefFloor(ctx, changed) {
  // Sandy floor.
  verticalGradient(ctx, 0, 452, 604, 96, [[0, '#e8d9ae'], [1, '#d9c28c']]);
  ctx.fillStyle = '#efe0b8';
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.quadraticCurveTo(160, 438, 330, 464);
  ctx.quadraticCurveTo(480, 486, 604, 458);
  ctx.lineTo(604, 548);
  ctx.lineTo(0, 548);
  ctx.closePath();
  ctx.fill();
  const rand = seededRandom(999);
  for (let i = 0; i < 46; i++) {
    ctx.save();
    ctx.globalAlpha = 0.3 + rand() * 0.4;
    fillEllipse(ctx, rand() * 604, 468 + rand() * 74, 3 + rand() * 6, 1.6 + rand() * 2.4, '#c9ab72');
    ctx.restore();
  }
  // Rocks.
  for (const [x, y, rx, ry] of [[52, 470, 52, 26], [560, 478, 58, 30], [300, 486, 44, 20]]) {
    fillEllipse(ctx, x, y, rx, ry, '#5d7a86');
    fillEllipse(ctx, x - rx * 0.24, y - ry * 0.4, rx * 0.62, ry * 0.58, '#7496a4');
  }
  drawKelp(ctx, 36, 500, 190, '#1e7d5a', 21);
  drawKelp(ctx, 578, 512, 210, '#17704e', 32);
  drawKelp(ctx, 238, 512, 120, '#258a66', 43);

  // Coral gardens: staghorn right, brain coral and fans left.
  const staghorn = changed.has('coral-colour') ? '#b07fe8' : '#f28c5a';
  const stagTip = changed.has('coral-colour') ? '#d9b8ff' : '#ffd0a8';
  drawCoral(ctx, 544, 470, 1.5, staghorn, stagTip);
  drawCoral(ctx, 492, 486, 1.05, '#f26d8d', '#ffc4d4');
  drawCoral(ctx, 120, 492, 1.15, '#f26d8d', '#ffc4d4');
  // Brain coral.
  fillEllipse(ctx, 428, 496, 34, 22, '#c9a24e');
  ctx.strokeStyle = 'rgba(120,84,30,0.65)';
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.ellipse(428, 496, 28 - i * 6, 17 - i * 4, 0, 0.3, Math.PI * 1.7);
    ctx.stroke();
  }
  // Anemone with waving tentacles.
  const anemone = (x, y, tone) => {
    ctx.strokeStyle = tone;
    ctx.lineCap = 'round';
    for (let i = 0; i < 14; i++) {
      const a = -Math.PI * 0.92 + (i / 13) * Math.PI * 0.84;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(
        x + Math.cos(a) * 16, y + Math.sin(a) * 16,
        x + Math.cos(a) * 26, y + Math.sin(a) * 24 - 4,
      );
      ctx.stroke();
      fillCircle(ctx, x + Math.cos(a) * 26, y + Math.sin(a) * 24 - 4, 3, tone);
    }
  };
  anemone(262, 500, '#f28bb4');
  anemone(66, 446, '#b07fe8');
}

function paintWreckAndChest(ctx, changed) {
  // Sunken ship's stern, left, tilted into the sand.
  ctx.save();
  ctx.translate(104, 392);
  ctx.rotate(-0.1);
  ctx.fillStyle = '#6e4a2f';
  ctx.beginPath();
  ctx.moveTo(-78, -70);
  ctx.lineTo(66, -70);
  ctx.quadraticCurveTo(84, 6, 44, 62);
  ctx.lineTo(-44, 62);
  ctx.quadraticCurveTo(-82, 0, -78, -70);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(40,24,12,0.65)';
  ctx.lineWidth = 2.4;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(-78 + i * 4, -44 + i * 24);
    ctx.quadraticCurveTo(0, -34 + i * 24, 72 - i * 6, -44 + i * 24);
    ctx.stroke();
  }
  ctx.fillStyle = '#855f3c';
  ctx.fillRect(-84, -84, 158, 16);
  // Broken mast with a tattered sail.
  strokeLine(ctx, -6, -84, 4, -196, '#5a4028', 8);
  ctx.fillStyle = 'rgba(240,232,210,0.88)';
  ctx.beginPath();
  ctx.moveTo(2, -192);
  ctx.quadraticCurveTo(64, -168, 52, -118);
  ctx.quadraticCurveTo(34, -132, 30, -112);
  ctx.quadraticCurveTo(18, -128, 6, -116);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  drawWindow(ctx, 92, 322, 17, 20, !changed.has('wreck-window-dark'), '#ffe9a8');
  drawWindow(ctx, 132, 336, 15, 18, true, '#ffe9a8');
  drawWindow(ctx, 56, 344, 15, 18, false);

  // Anchor half-buried mid-frame.
  if (!changed.has('anchor-gone')) {
    const x = 316;
    const y = 438;
    ctx.strokeStyle = '#3d4a56';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(x, y - 40, 11, 0, Math.PI * 2);
    ctx.stroke();
    strokeLine(ctx, x, y - 30, x, y + 34, '#3d4a56', 8);
    strokeLine(ctx, x - 26, y - 16, x + 26, y - 16, '#3d4a56', 7);
    ctx.beginPath();
    ctx.arc(x, y + 6, 34, 0.25, Math.PI - 0.25);
    ctx.stroke();
    fillTriangle(ctx, x - 36, y + 2, x - 22, y + 16, x - 40, y + 24, '#3d4a56');
    fillTriangle(ctx, x + 36, y + 2, x + 22, y + 16, x + 40, y + 24, '#3d4a56');
    fillEllipse(ctx, x, y + 44, 44, 9, 'rgba(201,171,114,0.7)');
  }

  // Treasure chest, spilling gold unless shut.
  const cx = 182;
  const cy = 486;
  fillEllipse(ctx, cx, cy + 30, 62, 10, 'rgba(160,130,80,0.55)');
  ctx.fillStyle = '#7a4a2a';
  ctx.fillRect(cx - 46, cy - 12, 92, 42);
  ctx.strokeStyle = 'rgba(40,24,12,0.7)';
  ctx.lineWidth = 2.4;
  for (let i = 1; i < 3; i++) {
    strokeLine(ctx, cx - 46, cy - 12 + i * 14, cx + 46, cy - 12 + i * 14, 'rgba(40,24,12,0.55)', 2.2);
  }
  ctx.fillStyle = '#4a4a52';
  ctx.fillRect(cx - 46, cy - 12, 10, 42);
  ctx.fillRect(cx + 36, cy - 12, 10, 42);
  if (changed.has('chest-closed')) {
    ctx.fillStyle = '#8a5a34';
    ctx.beginPath();
    ctx.arc(cx, cy - 12, 46, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#4a4a52';
    ctx.fillRect(cx - 46, cy - 16, 10, 8);
    ctx.fillRect(cx + 36, cy - 16, 10, 8);
  } else {
    // Open lid thrown back, gold heaped inside.
    ctx.save();
    ctx.translate(cx - 46, cy - 12);
    ctx.rotate(-0.9);
    ctx.fillStyle = '#8a5a34';
    ctx.beginPath();
    ctx.arc(46, 0, 46, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    radialGlow(ctx, cx, cy - 22, 62, 'rgba(255,220,120,0.85)', 0.8);
    fillEllipse(ctx, cx, cy - 14, 42, 15, '#ffd93d');
    const rand = seededRandom(777777);
    for (let i = 0; i < 26; i++) {
      fillCircle(ctx, cx - 38 + rand() * 76, cy - 24 + rand() * 16, 3.4 + rand() * 2.6,
        rand() > 0.4 ? '#ffe98a' : '#f2b63d');
    }
    fillCircle(ctx, cx - 16, cy - 28, 5, '#ff6b8d');
    fillCircle(ctx, cx + 12, cy - 30, 4.6, '#6bd8ff');
    fillCircle(ctx, cx + 26, cy - 22, 4.2, '#8dff9a');
    // Spilled coins on the sand.
    for (let i = 0; i < 12; i++) {
      fillEllipse(ctx, cx - 58 + rand() * 118, cy + 32 + rand() * 8, 5, 2.4, '#ffd93d');
    }
  }
  // Padlock plate.
  fillRoundedRect(ctx, cx - 9, cy - 16, 18, 20, 4, '#c9a24e');
  fillCircle(ctx, cx, cy - 8, 3.4, '#5a4028');
}

function paintCreatures(ctx, changed) {
  // Jellyfish drifting upper left.
  const jelly = changed.has('jellyfish-colour') ? '#7fd4f7' : '#f7a8d8';
  const jellyDeep = changed.has('jellyfish-colour') ? '#4da8d8' : '#e56ba8';
  const jx = 118;
  const jy = 108;
  ctx.save();
  ctx.globalAlpha = 0.92;
  radialGlow(ctx, jx, jy, 58, jelly, 0.4);
  ctx.fillStyle = jelly;
  ctx.beginPath();
  ctx.arc(jx, jy, 34, Math.PI, 0);
  ctx.quadraticCurveTo(jx + 34, jy + 16, jx + 20, jy + 12);
  ctx.quadraticCurveTo(jx + 10, jy + 20, jx, jy + 12);
  ctx.quadraticCurveTo(jx - 10, jy + 20, jx - 20, jy + 12);
  ctx.quadraticCurveTo(jx - 34, jy + 16, jx - 34, jy);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = jellyDeep;
  ctx.beginPath();
  ctx.arc(jx, jy - 2, 22, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  fillCircle(ctx, jx - 12, jy - 18, 4, 'rgba(255,255,255,0.65)');
  fillCircle(ctx, jx + 10, jy - 24, 3, 'rgba(255,255,255,0.55)');
  ctx.strokeStyle = jellyDeep;
  ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) {
    const tx = jx - 24 + i * 8;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(tx, jy + 12);
    ctx.bezierCurveTo(tx - 8, jy + 34, tx + 8, jy + 48, tx - 4, jy + 72);
    ctx.stroke();
  }
  ctx.restore();
  // A smaller jelly far off.
  ctx.save();
  ctx.globalAlpha = 0.55;
  fillEllipse(ctx, 540, 96, 17, 13, '#c9a8f7');
  ctx.strokeStyle = '#a87fe8';
  ctx.lineWidth = 2.4;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(528 + i * 6, 106);
    ctx.quadraticCurveTo(524 + i * 6, 126, 530 + i * 6, 142);
    ctx.stroke();
  }
  ctx.restore();

  // Sea turtle gliding upper right.
  if (!changed.has('turtle-gone')) {
    const x = 420;
    const y = 148;
    // Flippers behind the shell.
    fillEllipse(ctx, x - 44, y + 22, 26, 10, '#3f8a6e');
    fillEllipse(ctx, x + 40, y + 26, 22, 9, '#3f8a6e');
    ctx.save();
    ctx.translate(x - 52, y - 6);
    ctx.rotate(0.5);
    fillEllipse(ctx, 0, 0, 30, 11, '#4a9a7a');
    ctx.restore();
    ctx.save();
    ctx.translate(x + 54, y - 2);
    ctx.rotate(-0.42);
    fillEllipse(ctx, 0, 0, 30, 11, '#4a9a7a');
    ctx.restore();
    // Shell with scute pattern.
    fillEllipse(ctx, x, y, 58, 40, '#2e7d5a');
    fillEllipse(ctx, x, y - 4, 50, 33, '#3f9a6e');
    ctx.strokeStyle = 'rgba(20,80,52,0.75)';
    ctx.lineWidth = 2.6;
    for (const [dx, dy, r] of [[0, -6, 17], [-28, 2, 13], [28, 2, 13], [-14, -20, 11], [14, -20, 11], [0, 16, 13]]) {
      ctx.beginPath();
      for (let p = 0; p < 6; p++) {
        const a = (p / 6) * Math.PI * 2 + 0.5;
        const px = x + dx + Math.cos(a) * r;
        const py = y + dy + Math.sin(a) * r * 0.8;
        if (p === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }
    fillEllipse(ctx, x - 16, y - 20, 22, 10, 'rgba(255,255,220,0.28)');
    // Head.
    fillEllipse(ctx, x + 66, y - 14, 17, 13, '#4a9a7a');
    fillCircle(ctx, x + 74, y - 18, 3, '#123528');
    ctx.strokeStyle = '#2e6b4e';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(x + 74, y - 8, 6, 0.2, 1.8);
    ctx.stroke();
  }

  // Clownfish school around the anemone.
  const clownfish = (x, y, s, flip) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip * s, s);
    fillTriangle(ctx, -16, 0, -28, -10, -28, 10, '#f28c28');
    fillEllipse(ctx, 0, 0, 19, 12, '#f79c3d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(4, -11, 7, 22);
    ctx.fillRect(-10, -10, 5, 20);
    ctx.strokeStyle = '#2c1c10';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(4, -11, 7, 22);
    fillEllipse(ctx, -2, 8, 8, 4.4, '#f28c28');
    fillCircle(ctx, 13, -3, 2.6, '#14231a');
    ctx.restore();
  };
  clownfish(258, 452, 1, 1);
  clownfish(302, 478, 0.8, -1);
  if (!changed.has('fish-gone')) clownfish(302, 202, 1.1, 1);
  clownfish(348, 228, 0.85, 1);
  clownfish(214, 238, 0.75, -1);
  // Blue tang and a yellow fish for company.
  const tang = (x, y, s) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    fillTriangle(ctx, -18, 0, -30, -11, -30, 11, '#ffd93d');
    fillEllipse(ctx, 0, 0, 21, 13, '#2a6bd8');
    ctx.fillStyle = '#123a7a';
    ctx.beginPath();
    ctx.ellipse(2, -3, 15, 6, -0.24, 0, Math.PI * 2);
    ctx.fill();
    fillCircle(ctx, 14, -3, 2.6, '#0d1c30');
    ctx.restore();
  };
  tang(150, 268, 1);
  tang(486, 196, 0.8);

  // Seahorse curled around the kelp.
  if (!changed.has('seahorse-gone')) {
    const x = 262;
    const y = 318;
    ctx.strokeStyle = '#f2b63d';
    ctx.lineCap = 'round';
    ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.moveTo(x + 8, y - 34);
    ctx.quadraticCurveTo(x - 14, y - 12, x - 8, y + 14);
    ctx.quadraticCurveTo(x - 4, y + 34, x + 14, y + 34);
    ctx.quadraticCurveTo(x + 26, y + 34, x + 22, y + 22);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(170,110,30,0.7)';
    ctx.lineWidth = 2.4;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(x - 6 + i * 2, y - 18 + i * 12, 9, -0.6, 1.4);
      ctx.stroke();
    }
    fillEllipse(ctx, x + 12, y - 40, 13, 10, '#f7c65a');
    ctx.fillStyle = '#f2b63d';
    ctx.fillRect(x + 20, y - 44, 20, 7);
    fillCircle(ctx, x + 40, y - 40, 3.6, '#e8a83d');
    fillCircle(ctx, x + 14, y - 44, 3, '#2c1c10');
    fillTriangle(ctx, x + 2, y - 50, x + 12, y - 50, x + 6, y - 62, '#e8a83d');
    fillEllipse(ctx, x - 16, y - 16, 12, 6, 'rgba(255,220,140,0.85)');
  }

  // Octopus tucked by the right rocks.
  if (!changed.has('octopus-gone')) {
    const x = 508;
    const y = 428;
    ctx.strokeStyle = '#c95a8d';
    ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      const dx = -34 + i * 14;
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(x + dx * 0.6, y + 18);
      ctx.quadraticCurveTo(x + dx, y + 38, x + dx + (i % 2 ? 14 : -12), y + 44);
      ctx.stroke();
      fillCircle(ctx, x + dx + (i % 2 ? 14 : -12), y + 44, 5, '#e57aa8');
    }
    ctx.fillStyle = '#e57aa8';
    ctx.beginPath();
    ctx.arc(x, y + 8, 36, Math.PI, 0);
    ctx.quadraticCurveTo(x + 36, y + 26, x, y + 26);
    ctx.quadraticCurveTo(x - 36, y + 26, x - 36, y + 8);
    ctx.closePath();
    ctx.fill();
    fillEllipse(ctx, x - 12, y - 16, 14, 8, 'rgba(255,220,235,0.55)');
    fillCircle(ctx, x - 20, y - 22, 4, '#c95a8d');
    fillCircle(ctx, x + 16, y - 26, 3.4, '#c95a8d');
    fillCircle(ctx, x - 13, y + 2, 7, '#ffffff');
    fillCircle(ctx, x + 13, y + 2, 7, '#ffffff');
    fillCircle(ctx, x - 13, y + 3, 3.6, '#2c1420');
    fillCircle(ctx, x + 13, y + 3, 3.6, '#2c1420');
    ctx.strokeStyle = '#a83a68';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(x, y + 12, 8, 0.3, Math.PI - 0.3);
    ctx.stroke();
    fillCircle(ctx, x - 24, y + 12, 5, 'rgba(247,168,196,0.8)');
    fillCircle(ctx, x + 24, y + 12, 5, 'rgba(247,168,196,0.8)');
  }

  // Crab, starfish, clam with pearl, shells.
  if (!changed.has('crab-gone')) {
    const x = 372;
    const y = 504;
    ctx.strokeStyle = '#c9452e';
    ctx.lineCap = 'round';
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        ctx.lineWidth = 4.4;
        ctx.beginPath();
        ctx.moveTo(x + side * 16, y + 4 + i * 3);
        ctx.quadraticCurveTo(x + side * 30, y + i * 4, x + side * 34, y + 14 + i * 3);
        ctx.stroke();
      }
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(x + side * 14, y - 6);
      ctx.quadraticCurveTo(x + side * 28, y - 18, x + side * 30, y - 28);
      ctx.stroke();
      fillCircle(ctx, x + side * 31, y - 31, 10, '#e05252');
      fillTriangle(ctx, x + side * 31, y - 38, x + side * 40, y - 44, x + side * 38, y - 30, '#e05252');
    }
    fillEllipse(ctx, x, y, 24, 15, '#e05252');
    fillEllipse(ctx, x, y - 5, 17, 9, '#f2765a');
    strokeLine(ctx, x - 6, y - 12, x - 8, y - 24, '#c9452e', 3.4);
    strokeLine(ctx, x + 6, y - 12, x + 8, y - 24, '#c9452e', 3.4);
    fillCircle(ctx, x - 8, y - 26, 4.4, '#ffffff');
    fillCircle(ctx, x + 8, y - 26, 4.4, '#ffffff');
    fillCircle(ctx, x - 8, y - 26, 2.2, '#2c1420');
    fillCircle(ctx, x + 8, y - 26, 2.2, '#2c1420');
  }
  const star = changed.has('starfish-colour') ? '#b07fe8' : '#f28c3d';
  ctx.save();
  ctx.translate(92, 510);
  ctx.rotate(0.4);
  ctx.fillStyle = star;
  ctx.beginPath();
  for (let p = 0; p < 10; p++) {
    const r = p % 2 === 0 ? 24 : 10.5;
    const a = (p / 10) * Math.PI * 2 - Math.PI / 2;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (p === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  for (const [dx, dy] of [[0, -12], [-10, 4], [10, 4], [0, 2], [-5, 12], [6, 12]]) {
    fillCircle(ctx, dx, dy, 2.2, 'rgba(255,255,255,0.75)');
  }
  ctx.restore();

  // Giant clam, open, pearl inside unless taken.
  const gx = 468;
  const gy = 518;
  ctx.fillStyle = '#8a7ab8';
  ctx.beginPath();
  ctx.ellipse(gx, gy, 38, 17, 0, 0, Math.PI);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.translate(gx - 34, gy - 2);
  ctx.rotate(-0.62);
  ctx.fillStyle = '#a894d8';
  ctx.beginPath();
  ctx.ellipse(34, 0, 38, 17, 0, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(80,60,130,0.6)';
  ctx.lineWidth = 2.2;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(gx + i * 13, gy + 14);
    ctx.quadraticCurveTo(gx + i * 16, gy + 2, gx + i * 13, gy - 4);
    ctx.stroke();
  }
  fillEllipse(ctx, gx, gy - 2, 30, 10, '#f2e2f2');
  if (!changed.has('clam-pearl-gone')) {
    radialGlow(ctx, gx, gy - 12, 30, 'rgba(255,240,250,0.9)', 0.8);
    fillCircle(ctx, gx, gy - 12, 11, '#fdf6ff');
    fillCircle(ctx, gx - 4, gy - 16, 3.6, '#ffffff');
    fillCircle(ctx, gx + 4, gy - 8, 4.4, 'rgba(220,190,235,0.7)');
  }
  // Scattered shells.
  for (const [x, y, tone] of [[140, 530, '#f7c8d8'], [286, 534, '#ffe2b8'], [540, 532, '#f7c8d8']]) {
    ctx.fillStyle = tone;
    ctx.beginPath();
    ctx.arc(x, y, 10, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(160,110,90,0.6)';
    ctx.lineWidth = 1.6;
    for (let i = -2; i <= 2; i++) strokeLine(ctx, x, y, x + i * 4.4, y - 9, 'rgba(160,110,90,0.55)', 1.6);
  }
}

export function paintUnderseaScene(ctx, changed) {
  paintWater(ctx);
  paintReefFloor(ctx, changed);
  paintWreckAndChest(ctx, changed);
  paintCreatures(ctx, changed);
}
