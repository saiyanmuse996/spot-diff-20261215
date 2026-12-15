// Scene 2: a forest cabin clearing at dawn. Same contract as every scene:
// paint the whole picture, with the `changed` set toggling its differences.

import {
  verticalGradient, radialGlow, fillCircle, fillEllipse, fillTriangle,
  strokeLine, drawWindow, drawLantern, drawPine, drawBird, drawSign,
  drawCrescentMoon, seededRandom,
} from '../scene-kit.js';

export const FOREST_DIFFERENCES = [
  { id: 'owl-gone', x: 98, y: 152, r: 34, label: 'The owl left its branch' },
  { id: 'cabin-window-dark', x: 237, y: 316, r: 34, label: 'A cabin window went dark' },
  { id: 'smoke-gone', x: 356, y: 176, r: 38, label: 'The chimney smoke stopped' },
  { id: 'deer-gone', x: 496, y: 388, r: 40, label: 'The deer slipped away' },
  { id: 'door-lantern-dark', x: 330, y: 332, r: 34, label: 'The door lantern went out' },
  { id: 'duck-gone', x: 468, y: 474, r: 34, label: 'The pond duck is missing' },
  { id: 'shirt-colour', x: 158, y: 252, r: 36, label: 'A shirt on the line changed colour' },
  { id: 'signpost-word', x: 446, y: 428, r: 38, label: 'The signpost word changed' },
  { id: 'wreath-gone', x: 288, y: 342, r: 32, label: 'The door wreath is gone' },
  { id: 'mushrooms-gone', x: 140, y: 476, r: 36, label: 'The mushroom ring vanished' },
  { id: 'beehive-colour', x: 544, y: 306, r: 34, label: 'The beehive changed colour' },
  { id: 'fence-plank', x: 108, y: 404, r: 34, label: 'A fence plank is missing' },
];

function paintDawnSky(ctx) {
  verticalGradient(ctx, 0, 0, 604, 320, [
    [0, '#1d3550'], [0.45, '#3d6a72'], [0.78, '#a8b98a'], [1, '#f2d492'],
  ]);
  drawCrescentMoon(ctx, 76, 64, 22, 0.4);
  const rand = seededRandom(2024);
  for (let i = 0; i < 34; i++) {
    ctx.save();
    ctx.globalAlpha = 0.2 + rand() * 0.55;
    fillCircle(ctx, rand() * 604, rand() * 120, 0.8 + rand() * 1.2, '#eaf2ff');
    ctx.restore();
  }
  radialGlow(ctx, 470, 300, 170, 'rgba(255,214,140,0.8)', 0.75);
  // Mist bands drifting between the tree lines.
  for (const [y, alpha] of [[252, 0.16], [292, 0.2], [330, 0.14]]) {
    ctx.save();
    ctx.globalAlpha = alpha;
    fillEllipse(ctx, 200, y, 300, 13, '#e8f0e2');
    fillEllipse(ctx, 460, y + 8, 260, 11, '#e8f0e2');
    ctx.restore();
  }
  drawBird(ctx, 300, 84, 11, '#22303c');
  drawBird(ctx, 348, 108, 9, '#2a3a44', -1);
  drawBird(ctx, 516, 66, 10, '#22303c');
}

function paintMountainsAndForest(ctx) {
  // Snow-capped ridge behind the clearing.
  const ridge = (base, colour, peaks) => {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.moveTo(0, base);
    for (const [x, y] of peaks) ctx.lineTo(x, y);
    ctx.lineTo(604, base);
    ctx.closePath();
    ctx.fill();
  };
  ridge(320, '#46627a', [[0, 250], [90, 168], [150, 226], [238, 140], [322, 220], [412, 156], [486, 228], [560, 178], [604, 224]]);
  for (const [x, y] of [[90, 168], [238, 140], [412, 156], [560, 178]]) {
    fillTriangle(ctx, x - 17, y + 26, x + 17, y + 26, x, y, '#eef3f2');
    fillTriangle(ctx, x - 8, y + 26, x + 4, y + 26, x, y + 6, '#cfdde2');
  }
  ridge(336, '#2e4f4a', [[0, 300], [120, 252], [260, 296], [400, 258], [520, 300], [604, 272]]);
  // Three depths of pine forest.
  const rows = [
    { base: 344, h: 92, tone: '#274f3e', dark: '#1d3d2f', seed: 11, step: 44 },
    { base: 372, h: 128, tone: '#1e4634', dark: '#153325', seed: 23, step: 58 },
  ];
  for (const row of rows) {
    const rand = seededRandom(row.seed);
    for (let x = -10; x < 620; x += row.step) {
      const jitter = (rand() - 0.5) * 18;
      if (x > 170 && x < 420 && row.base > 350) continue; // clearing for the cabin
      drawPine(ctx, x + jitter, row.base + rand() * 8, row.h * (0.82 + rand() * 0.4), row.tone, row.dark);
    }
  }
}

function paintGround(ctx, changed) {
  verticalGradient(ctx, 0, 356, 604, 192, [
    [0, '#3d6a44'], [0.5, '#2c5234'], [1, '#1c3826'],
  ]);
  // Grass texture strokes and scattered stones.
  const rand = seededRandom(777);
  ctx.strokeStyle = 'rgba(160,220,150,0.35)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 130; i++) {
    const x = rand() * 604;
    const y = 366 + rand() * 176;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 2, y - 6 - rand() * 6, x + 5, y - 8 - rand() * 7);
    ctx.stroke();
  }
  for (let i = 0; i < 16; i++) {
    fillEllipse(ctx, rand() * 604, 380 + rand() * 156, 4 + rand() * 8, 2.5 + rand() * 3.5, 'rgba(150,160,150,0.5)');
  }
  // Wildflower dots.
  const flowerColours = ['#f2d492', '#e88ca0', '#f5f0e0', '#b49ae0'];
  for (let i = 0; i < 46; i++) {
    fillCircle(ctx, rand() * 604, 386 + rand() * 150, 1.8 + rand() * 1.6, flowerColours[i % 4]);
  }

  // Winding dirt path from the cabin door to the viewer.
  ctx.fillStyle = '#8a6f4d';
  ctx.beginPath();
  ctx.moveTo(276, 408);
  ctx.quadraticCurveTo(258, 470, 214, 548);
  ctx.lineTo(330, 548);
  ctx.quadraticCurveTo(308, 472, 306, 408);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,240,210,0.12)';
  ctx.beginPath();
  ctx.moveTo(282, 408);
  ctx.quadraticCurveTo(270, 472, 240, 548);
  ctx.lineTo(286, 548);
  ctx.quadraticCurveTo(298, 470, 298, 408);
  ctx.closePath();
  ctx.fill();
  const stones = seededRandom(606);
  for (let i = 0; i < 14; i++) {
    const t = stones();
    const y = 420 + t * 122;
    const x = 292 - t * 26 + (stones() - 0.5) * (26 + t * 46);
    fillEllipse(ctx, x, y, 5 + t * 7, 3 + t * 3.4, 'rgba(120,104,80,0.85)');
  }

  // Pond at the right, dawn sky mirrored in it.
  fillEllipse(ctx, 486, 484, 104, 40, '#274b5e');
  const pond = ctx.createLinearGradient(0, 448, 0, 524);
  pond.addColorStop(0, 'rgba(242,212,146,0.55)');
  pond.addColorStop(0.5, 'rgba(90,140,150,0.35)');
  pond.addColorStop(1, 'rgba(30,60,80,0.1)');
  ctx.fillStyle = pond;
  ctx.beginPath();
  ctx.ellipse(486, 484, 98, 36, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(230,244,240,0.4)';
  ctx.lineWidth = 1.6;
  const ripples = seededRandom(808);
  for (let i = 0; i < 12; i++) {
    const x = 412 + ripples() * 140;
    const y = 460 + ripples() * 46;
    const w = 10 + ripples() * 26;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w / 2, y - 2, x + w, y);
    ctx.stroke();
  }
  // Reeds and lily pads around the pond edge.
  for (const rx of [392, 404, 566, 578]) {
    for (let i = 0; i < 5; i++) {
      strokeLine(ctx, rx + i * 3 - 6, 500, rx + i * 4 - 8, 458 - (i % 3) * 8, '#2e6a44', 2.2);
    }
    fillEllipse(ctx, rx, 452, 3, 8, '#7a5a34');
  }
  fillEllipse(ctx, 436, 500, 13, 5, '#2e7a4c');
  fillEllipse(ctx, 534, 466, 11, 4.4, '#2e7a4c');
  fillCircle(ctx, 438, 497, 3.4, '#f2b8c8');

  // The pond duck, paddling with a wake.
  if (!changed.has('duck-gone')) {
    ctx.strokeStyle = 'rgba(230,244,240,0.55)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(452, 480);
    ctx.quadraticCurveTo(436, 486, 424, 482);
    ctx.moveTo(452, 486);
    ctx.quadraticCurveTo(438, 492, 428, 490);
    ctx.stroke();
    fillEllipse(ctx, 468, 478, 16, 8.5, '#e8e2d2');
    fillEllipse(ctx, 462, 474, 10, 5.5, '#cbbfa4');
    fillCircle(ctx, 482, 468, 6.4, '#2e7a5c');
    fillTriangle(ctx, 487, 466, 497, 469, 487, 472, '#f2a63d');
    fillCircle(ctx, 484, 466, 1.5, '#14181f');
    fillTriangle(ctx, 453, 474, 444, 466, 456, 468, '#b8a888');
  }

  // Mushroom ring in the left grass.
  if (!changed.has('mushrooms-gone')) {
    const shroom = (x, y, s) => {
      ctx.fillStyle = '#e8dcc2';
      ctx.fillRect(x - 2.4 * s, y, 4.8 * s, 9 * s);
      ctx.fillStyle = '#c0453a';
      ctx.beginPath();
      ctx.arc(x, y, 8 * s, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      fillCircle(ctx, x - 3 * s, y - 4 * s, 1.5 * s, '#f5ead6');
      fillCircle(ctx, x + 3.4 * s, y - 2.6 * s, 1.2 * s, '#f5ead6');
    };
    shroom(128, 482, 1.25);
    shroom(148, 492, 0.95);
    shroom(112, 494, 0.8);
    shroom(160, 478, 0.65);
  }
}

function paintCabin(ctx, changed) {
  const x = 196;
  const y = 272;
  const w = 190;
  const h = 136;
  // Log walls with horizontal seams and corner joints.
  ctx.fillStyle = '#6e4c30';
  ctx.fillRect(x, y, w, h);
  for (let row = 0; row < 9; row++) {
    const ly = y + 8 + row * 15;
    ctx.fillStyle = row % 2 ? 'rgba(255,230,190,0.07)' : 'rgba(0,0,0,0.10)';
    ctx.fillRect(x, ly - 7, w, 15);
    strokeLine(ctx, x, ly + 7, x + w, ly + 7, 'rgba(40,26,14,0.65)', 2);
  }
  for (const cx of [x, x + w - 10]) {
    for (let row = 0; row < 9; row++) {
      fillCircle(ctx, cx + 5, y + 8 + row * 15, 5.4, '#8a6238');
      fillCircle(ctx, cx + 5, y + 8 + row * 15, 2.6, '#a87c48');
    }
  }
  // Stone foundation.
  ctx.fillStyle = '#5c6066';
  ctx.fillRect(x - 4, y + h - 4, w + 8, 14);
  const stones = seededRandom(99);
  for (let i = 0; i < 18; i++) {
    fillEllipse(ctx, x + stones() * w, y + h + 3 + stones() * 6, 7 + stones() * 7, 4.4, 'rgba(160,166,172,0.6)');
  }
  // Roof with shingle rows and a mossy ridge.
  fillTriangle(ctx, x - 26, y + 6, x + w + 26, y + 6, x + w / 2, y - 78, '#4c3428');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - 26, y + 6);
  ctx.lineTo(x + w + 26, y + 6);
  ctx.lineTo(x + w / 2, y - 78);
  ctx.closePath();
  ctx.clip();
  for (let row = 0; row < 6; row++) {
    const ry = y - 66 + row * 13;
    ctx.fillStyle = row % 2 ? 'rgba(255,225,190,0.06)' : 'rgba(0,0,0,0.14)';
    ctx.fillRect(x - 30, ry, w + 60, 13);
    strokeLine(ctx, x - 30, ry + 13, x + w + 30, ry + 13, 'rgba(24,16,10,0.6)', 1.8);
  }
  ctx.fillStyle = 'rgba(90,140,80,0.4)';
  fillEllipse(ctx, x + 52, y - 34, 30, 8, 'rgba(90,140,80,0.4)');
  fillEllipse(ctx, x + 138, y - 20, 24, 7, 'rgba(90,140,80,0.35)');
  ctx.restore();
  strokeLine(ctx, x - 26, y + 6, x + w / 2, y - 78, '#33241a', 4);
  strokeLine(ctx, x + w + 26, y + 6, x + w / 2, y - 78, '#33241a', 4);

  // Chimney and its smoke.
  ctx.fillStyle = '#6a5a52';
  ctx.fillRect(x + 138, y - 96, 26, 52);
  ctx.fillStyle = '#7d6c62';
  ctx.fillRect(x + 134, y - 102, 34, 9);
  for (let i = 0; i < 4; i++) {
    strokeLine(ctx, x + 138, y - 84 + i * 12, x + 164, y - 84 + i * 12, 'rgba(40,32,28,0.5)', 1.6);
  }
  if (!changed.has('smoke-gone')) {
    ctx.save();
    for (let i = 0; i < 5; i++) {
      ctx.globalAlpha = 0.34 - i * 0.055;
      fillEllipse(ctx, x + 154 + i * 12, y - 114 - i * 16, 8 + i * 3.8, 5.6 + i * 2.4, '#e6e2da');
    }
    ctx.restore();
  }

  // Windows, door, wreath, lantern.
  drawWindow(ctx, x + 24, y + 26, 34, 40, !changed.has('cabin-window-dark'));
  drawWindow(ctx, x + 132, y + 26, 34, 40, true);
  // Flower boxes under the windows.
  for (const wx of [x + 20, x + 128]) {
    ctx.fillStyle = '#4c3428';
    ctx.fillRect(wx, y + 68, 42, 10);
    for (let i = 0; i < 6; i++) {
      fillCircle(ctx, wx + 5 + i * 7, y + 67, 3.6, i % 2 ? '#d65a6e' : '#f2d492');
      fillCircle(ctx, wx + 8 + i * 7, y + 70, 2.6, '#3d7a4c');
    }
  }
  const doorX = x + 76;
  ctx.fillStyle = '#3d5a3a';
  ctx.fillRect(doorX, y + 44, 38, h - 44);
  ctx.strokeStyle = 'rgba(20,34,20,0.8)';
  ctx.lineWidth = 2;
  ctx.strokeRect(doorX + 2, y + 46, 34, h - 48);
  strokeLine(ctx, doorX + 19, y + 46, doorX + 19, y + h - 2, 'rgba(20,34,20,0.55)', 1.6);
  fillCircle(ctx, doorX + 30, y + 96, 3.4, '#d8b25e');
  if (!changed.has('wreath-gone')) {
    ctx.strokeStyle = '#2e6a3e';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(doorX + 19, y + 70, 11, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      fillCircle(ctx, doorX + 19 + Math.cos(a) * 11, y + 70 + Math.sin(a) * 11, 2.2, '#d64541');
    }
  }
  drawLantern(ctx, doorX + 52, y + 52, !changed.has('door-lantern-dark'), 1.1);
  // Porch step and boots.
  ctx.fillStyle = '#7d6c62';
  ctx.fillRect(doorX - 6, y + h + 8, 50, 8);
  ctx.fillStyle = '#33241a';
  ctx.fillRect(doorX + 42, y + h - 6, 8, 16);
  ctx.fillRect(doorX + 42, y + h + 6, 13, 5);
  ctx.fillRect(doorX + 54, y + h - 6, 8, 16);
  ctx.fillRect(doorX + 54, y + h + 6, 13, 5);

  // Woodpile against the right wall, axe in a stump beside it.
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 5 - (row === 3 ? 2 : 0); col++) {
      const lx = x + w + 14 + col * 17 + (row % 2) * 7;
      const ly = y + h - 12 - row * 16;
      fillCircle(ctx, lx, ly, 8.4, '#8a6238');
      fillCircle(ctx, lx, ly, 5.4, '#c9a468');
      fillCircle(ctx, lx, ly, 2.2, '#8a6238');
    }
  }
  fillEllipse(ctx, 512, 424, 20, 7, '#a87c48');
  ctx.fillStyle = '#7a5636';
  ctx.fillRect(492, 424, 40, 20);
  strokeLine(ctx, 516, 420, 534, 388, '#8a6238', 4.4);
  ctx.fillStyle = '#9aa4ac';
  ctx.beginPath();
  ctx.moveTo(508, 414);
  ctx.lineTo(524, 404);
  ctx.lineTo(528, 418);
  ctx.lineTo(514, 426);
  ctx.closePath();
  ctx.fill();
}

function paintClearingDetails(ctx, changed) {
  // Big framing pines at both edges.
  drawPine(ctx, 34, 470, 330, '#1a3d2a', '#122c1e');
  drawPine(ctx, 578, 452, 300, '#1a3d2a', '#122c1e');
  drawPine(ctx, 556, 486, 210, '#1e4634', '#153325');

  // Owl on a bare branch, upper left.
  strokeLine(ctx, 30, 176, 140, 158, '#3a2a1c', 6);
  strokeLine(ctx, 96, 164, 122, 138, '#3a2a1c', 3.6);
  if (!changed.has('owl-gone')) {
    fillEllipse(ctx, 98, 146, 13, 17, '#6e5638');
    fillEllipse(ctx, 98, 152, 8.4, 11, '#c9b18a');
    fillCircle(ctx, 98, 128, 11.4, '#7d6440');
    fillTriangle(ctx, 88, 122, 90, 110, 96, 120, '#6e5638');
    fillTriangle(ctx, 100, 120, 106, 110, 108, 122, '#6e5638');
    fillCircle(ctx, 93.4, 128, 4.6, '#f2e8d2');
    fillCircle(ctx, 102.6, 128, 4.6, '#f2e8d2');
    fillCircle(ctx, 93.4, 128, 2.2, '#14181f');
    fillCircle(ctx, 102.6, 128, 2.2, '#14181f');
    fillTriangle(ctx, 95.6, 132, 100.4, 132, 98, 136.4, '#e8862e');
    strokeLine(ctx, 92, 162, 92, 166, '#e8b25e', 2.4);
    strokeLine(ctx, 104, 162, 104, 166, '#e8b25e', 2.4);
  }

  // Clothesline from cabin to a pine: shirts and a towel.
  ctx.strokeStyle = 'rgba(40,36,30,0.75)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(196, 252);
  ctx.quadraticCurveTo(140, 268, 82, 246);
  ctx.stroke();
  const shirt = (x, y, colour) => {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.moveTo(x - 13, y);
    ctx.lineTo(x - 20, y + 12);
    ctx.lineTo(x - 12, y + 17);
    ctx.lineTo(x - 12, y + 34);
    ctx.lineTo(x + 12, y + 34);
    ctx.lineTo(x + 12, y + 17);
    ctx.lineTo(x + 20, y + 12);
    ctx.lineTo(x + 13, y);
    ctx.quadraticCurveTo(x, y + 6, x - 13, y);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    ctx.fillRect(x + 4, y + 4, 8, 30);
  };
  shirt(158, 254, changed.has('shirt-colour') ? '#7a4a9e' : '#c0453a');
  shirt(118, 258, '#e8e2d2');
  ctx.fillStyle = '#4a7a9e';
  ctx.fillRect(88, 250, 20, 30);
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.fillRect(88, 258, 20, 4);
  ctx.fillRect(88, 268, 20, 4);

  // Split-rail fence running left, one plank the difference can take.
  const fenceRun = (x0, y0, segments, skipSegment) => {
    for (let i = 0; i < segments; i++) {
      const fx = x0 + i * 46;
      const fy = y0 + i * 7;
      ctx.fillStyle = '#5e4630';
      ctx.fillRect(fx, fy - 34, 7, 44);
      if (i === skipSegment) continue;
      ctx.save();
      ctx.translate(fx + 3, fy - 26);
      ctx.rotate(0.1);
      ctx.fillStyle = '#7a5c3e';
      ctx.fillRect(0, 0, 48, 8);
      ctx.restore();
      ctx.save();
      ctx.translate(fx + 3, fy - 10);
      ctx.rotate(0.1);
      ctx.fillStyle = '#6e5136';
      ctx.fillRect(0, 0, 48, 8);
      ctx.restore();
    }
  };
  fenceRun(16, 416, 4, changed.has('fence-plank') ? 1 : -1);
  fenceRun(392, 398, 3, -1);

  // Signpost where the path forks toward the pond.
  ctx.fillStyle = '#4c3626';
  ctx.fillRect(442, 420, 8, 62);
  drawSign(ctx, 404, 414, 84, 26, changed.has('signpost-word') ? 'PINE' : 'LAKE', '#3d2c1a', '#f5d9a0', 15);
  drawSign(ctx, 412, 444, 68, 22, 'CABIN', '#3d2c1a', '#e8cf9e', 12);

  // Beehive on a stand near the right pines.
  ctx.fillStyle = '#4c3626';
  ctx.fillRect(532, 332, 6, 26);
  ctx.fillRect(552, 332, 6, 26);
  const hiveTone = changed.has('beehive-colour') ? '#7a9e4c' : '#e0aa4e';
  for (let i = 0; i < 4; i++) {
    const w = 40 - i * 5;
    ctx.fillStyle = i % 2 ? hiveTone : '#c98f3a';
    if (changed.has('beehive-colour') && i % 2) ctx.fillStyle = '#5e8440';
    ctx.beginPath();
    ctx.ellipse(545, 326 - i * 11, w / 2, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  fillEllipse(ctx, 545, 330, 7, 3.4, '#3a2a1c');
  const bees = seededRandom(314);
  for (let i = 0; i < 6; i++) {
    fillCircle(ctx, 520 + bees() * 52, 282 + bees() * 44, 2, '#f2d492');
  }

  // Deer at the treeline, ears up.
  if (!changed.has('deer-gone')) {
    ctx.save();
    ctx.translate(-6, 30);
    ctx.fillStyle = '#8a6238';
    fillEllipse(ctx, 502, 362, 30, 17, '#8a6238');
    fillEllipse(ctx, 492, 366, 22, 13, '#9c7244');
    ctx.save();
    ctx.translate(526, 348);
    ctx.rotate(-0.5);
    ctx.fillRect(-6, -26, 12, 30);
    ctx.restore();
    fillEllipse(ctx, 538, 322, 13, 8.4, '#9c7244');
    fillEllipse(ctx, 550, 326, 6.4, 4.6, '#c9a468');
    fillCircle(ctx, 540, 319, 2, '#14181f');
    fillTriangle(ctx, 528, 314, 522, 300, 534, 310, '#8a6238');
    fillTriangle(ctx, 536, 312, 536, 297, 544, 309, '#8a6238');
    ctx.strokeStyle = '#c9b18a';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(532, 310);
    ctx.quadraticCurveTo(526, 292, 514, 288);
    ctx.moveTo(528, 298);
    ctx.lineTo(518, 294);
    ctx.moveTo(538, 308);
    ctx.quadraticCurveTo(540, 290, 550, 284);
    ctx.moveTo(542, 296);
    ctx.lineTo(552, 292);
    ctx.stroke();
    for (const [lx, bend] of [[482, 0], [494, 4], [514, 0], [524, 4]]) {
      strokeLine(ctx, lx, 374, lx + bend, 402, '#7a5636', 5);
      strokeLine(ctx, lx + bend, 402, lx + bend, 414, '#6e4c30', 4);
    }
    fillTriangle(ctx, 474, 350, 464, 364, 478, 366, '#e8dcc2');
    for (let i = 0; i < 6; i++) {
      fillCircle(ctx, 486 + (i % 3) * 13, 354 + Math.floor(i / 3) * 11, 2.4, 'rgba(245,234,214,0.75)');
    }
    ctx.restore();
  }

  // Fireflies rising over the grass.
  const flies = seededRandom(2718);
  for (let i = 0; i < 22; i++) {
    const x = flies() * 604;
    const y = 380 + flies() * 140;
    radialGlow(ctx, x, y, 7, 'rgba(255,240,160,0.8)', 0.55);
    fillCircle(ctx, x, y, 1.5, '#fff6c9');
  }

  const v = ctx.createRadialGradient(302, 260, 240, 302, 274, 460);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(6,14,10,0.32)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, 604, 548);
}

export function paintForestScene(ctx, changed) {
  paintDawnSky(ctx);
  paintMountainsAndForest(ctx);
  paintGround(ctx, changed);
  paintCabin(ctx, changed);
  paintClearingDetails(ctx, changed);
}
