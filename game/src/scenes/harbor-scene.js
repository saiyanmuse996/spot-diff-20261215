// Scene 1: a fishing harbor at dusk. Painted fresh into a 604x548 panel;
// the `changed` set names which differences this panel carries, so the
// original panel is simply the same painting with an empty set.

import {
  verticalGradient, radialGlow, fillCircle, fillEllipse, fillTriangle,
  strokeLine, drawWindow, drawLantern, drawCrate, drawBarrel, drawBird,
  drawSign, seededRandom,
} from '../scene-kit.js';

export const HARBOR_DIFFERENCES = [
  { id: 'gull-gone', x: 148, y: 92, r: 34, label: 'A gull has flown off' },
  { id: 'lantern-dark', x: 88, y: 448, r: 36, label: 'The dock lantern went out' },
  { id: 'sail-stripe', x: 246, y: 292, r: 40, label: 'The sail stripe changed colour' },
  { id: 'sign-number', x: 462, y: 466, r: 38, label: 'The pier number changed' },
  { id: 'buoy-colour', x: 404, y: 394, r: 34, label: 'The buoy changed colour' },
  { id: 'window-dark', x: 66, y: 286, r: 32, label: 'A cottage window went dark' },
  { id: 'flag-gone', x: 232, y: 204, r: 32, label: 'The mast flag is missing' },
  { id: 'crate-gone', x: 548, y: 472, r: 38, label: 'A crate is missing from the stack' },
  { id: 'lighthouse-band', x: 524, y: 196, r: 36, label: 'The lighthouse band changed colour' },
  { id: 'rope-gone', x: 332, y: 502, r: 34, label: 'The rope coil is gone' },
  { id: 'barrel-gone', x: 158, y: 494, r: 36, label: 'A barrel is missing' },
  { id: 'cat-gone', x: 416, y: 508, r: 34, label: 'The harbor cat wandered off' },
];

function paintSky(ctx, changed) {
  verticalGradient(ctx, 0, 0, 604, 336, [
    [0, '#232a4d'], [0.42, '#5b3a63'], [0.72, '#c65f3d'], [1, '#f2a65a'],
  ]);
  // Early stars up top, sun sinking at the horizon.
  const rand = seededRandom(7101);
  for (let i = 0; i < 46; i++) {
    const x = rand() * 604;
    const y = rand() * 130;
    ctx.save();
    ctx.globalAlpha = 0.25 + rand() * 0.6;
    fillCircle(ctx, x, y, 0.8 + rand() * 1.3, '#ffe9c9');
    ctx.restore();
  }
  radialGlow(ctx, 302, 330, 150, 'rgba(255,170,80,0.85)', 0.8);
  fillCircle(ctx, 302, 332, 34, '#ffd98f');
  fillCircle(ctx, 302, 332, 27, '#ffe9b8');
  // Layered dusk clouds.
  const cloud = (x, y, w, colour, alpha) => {
    ctx.save();
    ctx.globalAlpha = alpha;
    fillEllipse(ctx, x, y, w, w * 0.16, colour);
    fillEllipse(ctx, x - w * 0.4, y + 5, w * 0.55, w * 0.12, colour);
    fillEllipse(ctx, x + w * 0.42, y + 4, w * 0.6, w * 0.13, colour);
    ctx.restore();
  };
  cloud(120, 70, 95, '#3a2c52', 0.85);
  cloud(430, 52, 120, '#34284c', 0.8);
  cloud(250, 128, 80, '#7a4460', 0.7);
  cloud(520, 118, 70, '#8a4a5e', 0.65);
  cloud(90, 168, 64, '#a85a52', 0.55);
  cloud(390, 196, 58, '#b8644e', 0.5);
  // Gulls wheeling over the water.
  drawBird(ctx, 96, 118, 13, '#2c2438');
  if (!changed.has('gull-gone')) drawBird(ctx, 148, 92, 16, '#241d30');
  drawBird(ctx, 206, 140, 11, '#332a40', -1);
  drawBird(ctx, 452, 84, 12, '#2c2438');
  drawBird(ctx, 500, 132, 9, '#3a2f45', -1);
  drawBird(ctx, 348, 66, 10, '#2c2438');
}

function paintFarShore(ctx, changed) {
  // Headland hills behind the harbor mouth.
  ctx.fillStyle = '#3d2f4a';
  ctx.beginPath();
  ctx.moveTo(0, 336);
  ctx.lineTo(0, 292);
  ctx.quadraticCurveTo(90, 252, 190, 288);
  ctx.quadraticCurveTo(280, 316, 360, 336);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#46345a';
  ctx.beginPath();
  ctx.moveTo(604, 336);
  ctx.lineTo(604, 300);
  ctx.quadraticCurveTo(520, 268, 440, 300);
  ctx.quadraticCurveTo(400, 318, 380, 336);
  ctx.closePath();
  ctx.fill();

  // Fisher cottages along the left shore.
  const cottage = (x, y, w, h, wall, roof, litWindows) => {
    ctx.fillStyle = wall;
    ctx.fillRect(x, y, w, h);
    fillTriangle(ctx, x - 6, y, x + w + 6, y, x + w / 2, y - h * 0.62, roof);
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fillRect(x + w * 0.62, y, w * 0.38, h);
    litWindows.forEach(([wx, wy, lit]) => drawWindow(ctx, x + wx, y + wy, 13, 16, lit));
    ctx.fillStyle = '#2e2015';
    ctx.fillRect(x + w / 2 - 7, y + h - 26, 14, 26);
  };
  cottage(18, 278, 74, 58, '#7a5a44', '#4a2e2a', [[10, 12, true], [48, 12, !changed.has('window-dark')]]);
  cottage(104, 290, 62, 46, '#8a6a4c', '#55342c', [[8, 10, true], [38, 10, true]]);
  cottage(176, 300, 50, 36, '#6e5040', '#422a26', [[8, 8, true], [30, 8, false]]);
  // Chimney smoke curls.
  ctx.save();
  ctx.globalAlpha = 0.35;
  fillEllipse(ctx, 66, 238, 9, 6, '#d8c8d8');
  fillEllipse(ctx, 74, 224, 12, 7, '#d8c8d8');
  fillEllipse(ctx, 86, 208, 15, 8, '#d8c8d8');
  ctx.restore();
}

function paintLighthouse(ctx, changed) {
  // Rocky point, striped tower, lamp room and a sweeping beam.
  ctx.fillStyle = '#2e2438';
  ctx.beginPath();
  ctx.moveTo(468, 348);
  ctx.lineTo(500, 312);
  ctx.lineTo(556, 306);
  ctx.lineTo(604, 330);
  ctx.lineTo(604, 356);
  ctx.lineTo(468, 356);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,200,150,0.14)';
  ctx.beginPath();
  ctx.moveTo(500, 312);
  ctx.lineTo(556, 306);
  ctx.lineTo(540, 330);
  ctx.lineTo(492, 332);
  ctx.closePath();
  ctx.fill();

  const beam = ctx.createLinearGradient(524, 150, 300, 210);
  beam.addColorStop(0, 'rgba(255,230,160,0.34)');
  beam.addColorStop(1, 'rgba(255,230,160,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(524, 142);
  ctx.lineTo(286, 186);
  ctx.lineTo(300, 238);
  ctx.lineTo(524, 160);
  ctx.closePath();
  ctx.fill();

  const towerX = 508;
  const towerTop = 164;
  const towerBase = 316;
  const bands = 5;
  for (let i = 0; i < bands; i++) {
    const y0 = towerTop + ((towerBase - towerTop) / bands) * i;
    const y1 = towerTop + ((towerBase - towerTop) / bands) * (i + 1);
    const inset0 = 4 + i * 1.6;
    const inset1 = 4 + (i + 1) * 1.6;
    let colour = i % 2 === 0 ? '#e8ddc8' : '#b03a30';
    if (i === 1 && changed.has('lighthouse-band')) colour = '#2c4a72';
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.moveTo(towerX + inset0, y0);
    ctx.lineTo(towerX + 34 - inset0, y0);
    ctx.lineTo(towerX + 34 - inset1, y1);
    ctx.lineTo(towerX + inset1, y1);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.fillRect(towerX + 22, towerTop, 10, towerBase - towerTop);
  drawWindow(ctx, towerX + 12, 232, 10, 13, true);
  drawWindow(ctx, towerX + 12, 274, 10, 13, false);
  // Gallery and lamp.
  ctx.fillStyle = '#2a2432';
  ctx.fillRect(towerX - 2, towerTop - 8, 38, 8);
  radialGlow(ctx, towerX + 17, towerTop - 22, 44, 'rgba(255,225,150,0.9)', 0.9);
  ctx.fillStyle = '#ffe9a8';
  ctx.fillRect(towerX + 6, towerTop - 30, 22, 22);
  ctx.strokeStyle = '#2a2432';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(towerX + 6, towerTop - 30, 22, 22);
  ctx.beginPath();
  ctx.moveTo(towerX + 17, towerTop - 30);
  ctx.lineTo(towerX + 17, towerTop - 8);
  ctx.stroke();
  fillTriangle(ctx, towerX + 1, towerTop - 30, towerX + 33, towerTop - 30, towerX + 17, towerTop - 48, '#8a2f28');
}

function paintSea(ctx, changed) {
  verticalGradient(ctx, 0, 336, 604, 112, [
    [0, '#7a4a52'], [0.25, '#4a3a5e'], [1, '#26304e'],
  ]);
  // Sun path glittering toward the viewer.
  const rand = seededRandom(4242);
  for (let row = 0; row < 15; row++) {
    const y = 342 + row * 7;
    const spread = 16 + row * 5.2;
    const dashes = 3 + Math.floor(row / 3);
    for (let i = 0; i < dashes; i++) {
      const x = 302 + (rand() - 0.5) * 2 * spread;
      const w = 8 + rand() * (10 + row * 1.6);
      ctx.save();
      ctx.globalAlpha = 0.28 + rand() * 0.5;
      ctx.fillStyle = row % 3 === 0 ? '#ffd98f' : '#f2a65a';
      ctx.fillRect(x - w / 2, y, w, 2.2);
      ctx.restore();
    }
  }
  // Ambient wave strokes everywhere else.
  const waves = seededRandom(991);
  ctx.strokeStyle = 'rgba(200,210,240,0.28)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 42; i++) {
    const x = waves() * 580;
    const y = 344 + waves() * 96;
    const w = 10 + waves() * 22;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w / 2, y - 2.4, x + w, y);
    ctx.stroke();
  }
  // Channel buoy bobbing right of the sun path.
  const buoyColour = changed.has('buoy-colour') ? '#2e9e6b' : '#d64541';
  fillEllipse(ctx, 404, 408, 17, 4, 'rgba(10,14,26,0.45)');
  fillTriangle(ctx, 392, 404, 416, 404, 404, 378, buoyColour);
  ctx.fillStyle = '#f2e8d8';
  ctx.fillRect(396, 392, 16, 5);
  strokeLine(ctx, 404, 378, 404, 368, '#2a2432', 2.4);
  fillCircle(ctx, 404, 366, 3.6, '#ffd98f');
  radialGlow(ctx, 404, 366, 15, 'rgba(255,205,110,0.8)', 0.7);
}

function paintBoats(ctx, changed) {
  // Main sailboat, centre left, sail catching the last light.
  const hullY = 356;
  fillEllipse(ctx, 238, hullY + 26, 62, 7, 'rgba(10,14,26,0.5)');
  strokeLine(ctx, 232, hullY, 232, 196, '#3a2a1c', 3.4);
  if (!changed.has('flag-gone')) {
    fillTriangle(ctx, 232, 196, 232, 210, 254, 203, '#d64541');
  }
  // Mainsail with its stripe.
  ctx.fillStyle = '#f2e3c2';
  ctx.beginPath();
  ctx.moveTo(236, 208);
  ctx.quadraticCurveTo(282, 272, 288, 348);
  ctx.lineTo(236, 348);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(236, 208);
  ctx.quadraticCurveTo(282, 272, 288, 348);
  ctx.lineTo(236, 348);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = changed.has('sail-stripe') ? '#2a8a8f' : '#c0392b';
  ctx.fillRect(230, 280, 70, 20);
  ctx.fillStyle = 'rgba(120,80,40,0.16)';
  ctx.fillRect(230, 330, 70, 20);
  ctx.restore();
  // Jib.
  ctx.fillStyle = '#e8d5ae';
  ctx.beginPath();
  ctx.moveTo(228, 216);
  ctx.quadraticCurveTo(196, 282, 182, 348);
  ctx.lineTo(228, 348);
  ctx.closePath();
  ctx.fill();
  strokeLine(ctx, 232, 200, 182, 350, 'rgba(30,24,18,0.6)', 1.4);
  strokeLine(ctx, 232, 200, 290, 350, 'rgba(30,24,18,0.6)', 1.4);
  // Hull.
  ctx.fillStyle = '#5e3a26';
  ctx.beginPath();
  ctx.moveTo(178, hullY);
  ctx.lineTo(296, hullY);
  ctx.quadraticCurveTo(282, hullY + 24, 252, hullY + 26);
  ctx.lineTo(206, hullY + 26);
  ctx.quadraticCurveTo(186, hullY + 20, 178, hullY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a5a34';
  ctx.fillRect(178, hullY - 4, 118, 6);
  drawLantern(ctx, 286, hullY - 16, true, 0.8);

  // Small fishing boat right, nets draped over the side.
  fillEllipse(ctx, 462, 372, 44, 5, 'rgba(10,14,26,0.45)');
  ctx.fillStyle = '#37505e';
  ctx.beginPath();
  ctx.moveTo(424, 348);
  ctx.lineTo(500, 348);
  ctx.quadraticCurveTo(492, 368, 470, 370);
  ctx.lineTo(442, 370);
  ctx.quadraticCurveTo(430, 364, 424, 348);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f2e8d8';
  ctx.fillRect(448, 326, 30, 22);
  drawWindow(ctx, 456, 331, 12, 12, true);
  strokeLine(ctx, 488, 348, 488, 308, '#3a2a1c', 2.6);
  drawLantern(ctx, 488, 310, true, 0.75);
  ctx.strokeStyle = 'rgba(220,225,210,0.5)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(428 + i * 6, 352);
    ctx.quadraticCurveTo(436 + i * 6, 366, 446 + i * 6, 356);
    ctx.stroke();
  }

  // Rowboat tied near the dock, number painted on the bow.
  fillEllipse(ctx, 118, 432, 52, 6, 'rgba(10,14,26,0.5)');
  ctx.fillStyle = '#7a4a2e';
  ctx.beginPath();
  ctx.moveTo(68, 408);
  ctx.lineTo(170, 408);
  ctx.quadraticCurveTo(160, 430, 132, 432);
  ctx.lineTo(94, 432);
  ctx.quadraticCurveTo(76, 428, 68, 408);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#96683e';
  ctx.fillRect(68, 404, 102, 6);
  ctx.fillStyle = '#5e3a26';
  ctx.fillRect(96, 412, 44, 5);
  strokeLine(ctx, 140, 414, 178, 398, '#8a6238', 3);
  ctx.fillStyle = '#f5d9a0';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('7', 84, 420);
}

function paintDock(ctx, changed) {
  // Foreground pier: plank bands converging slightly, posts into the water.
  verticalGradient(ctx, 0, 446, 604, 102, [[0, '#5e4230'], [1, '#3c2a1e']]);
  const rand = seededRandom(31337);
  for (let row = 0; row < 5; row++) {
    const y = 446 + row * 21;
    ctx.fillStyle = row % 2 ? 'rgba(255,225,180,0.05)' : 'rgba(0,0,0,0.10)';
    ctx.fillRect(0, y, 604, 21);
    strokeLine(ctx, 0, y, 604, y, 'rgba(24,16,10,0.8)', 2);
    for (let i = 0; i < 7; i++) {
      const x = ((i * 97 + row * 41) % 604) + rand() * 8;
      strokeLine(ctx, x, y + 2, x - 4, y + 19, 'rgba(24,16,10,0.55)', 1.6);
    }
  }
  for (const px of [36, 196, 356, 516]) {
    ctx.fillStyle = '#33241a';
    ctx.fillRect(px, 428, 13, 44);
    fillEllipse(ctx, px + 6.5, 428, 7, 3.4, '#4c3626');
  }
  // Mooring rope sagging between two posts.
  ctx.strokeStyle = '#c9b18a';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(42, 436);
  ctx.quadraticCurveTo(122, 458, 202, 436);
  ctx.stroke();

  // Lantern posts framing the pier.
  const lanternPost = (x, lit) => {
    ctx.fillStyle = '#2e2118';
    ctx.fillRect(x - 3, 452, 6, 78);
    ctx.fillRect(x - 3, 446, 22, 5);
    drawLantern(ctx, x + 14, 456, lit, 1.15);
  };
  lanternPost(74, !changed.has('lantern-dark'));
  lanternPost(560, true);

  // Cargo: crates, barrels, sacks, coiled rope.
  drawCrate(ctx, 512, 492, 46);
  if (!changed.has('crate-gone')) drawCrate(ctx, 524, 450, 42, '#96703f');
  drawCrate(ctx, 466, 500, 38, '#7a5636');
  if (!changed.has('barrel-gone')) drawBarrel(ctx, 142, 478, 34, 48);
  drawBarrel(ctx, 182, 486, 30, 42, '#7d5636');
  fillEllipse(ctx, 252, 522, 26, 15, '#a8895c');
  fillEllipse(ctx, 252, 512, 17, 11, '#bfa06e');
  strokeLine(ctx, 240, 506, 264, 506, '#8a6f45', 2.4);
  if (!changed.has('rope-gone')) {
    for (let i = 0; i < 3; i++) {
      ctx.strokeStyle = i % 2 ? '#b39b6d' : '#c9b18a';
      ctx.lineWidth = 4.4;
      ctx.beginPath();
      ctx.ellipse(332, 508 - i * 4, 26 - i * 5, 9 - i * 1.6, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  // Fish crates with a silvery catch.
  drawCrate(ctx, 282, 492, 40, '#6e7a72');
  const fishRand = seededRandom(5150);
  for (let i = 0; i < 7; i++) {
    const fx = 288 + fishRand() * 28;
    const fy = 488 + fishRand() * 8;
    fillEllipse(ctx, fx, fy, 7, 2.6, '#c8d4dc');
    fillTriangle(ctx, fx + 6, fy, fx + 11, fy - 3, fx + 11, fy + 3, '#9fb4c0');
  }

  // Pier sign on its post.
  ctx.fillStyle = '#2e2118';
  ctx.fillRect(458, 478, 7, 56);
  drawSign(ctx, 424, 450, 76, 30, changed.has('sign-number') ? 'PIER 6' : 'PIER 9', '#3d2c1a', '#f5d9a0', 16);

  // The harbor cat, sitting where the fish crates are.
  if (!changed.has('cat-gone')) {
    ctx.fillStyle = '#221c26';
    fillEllipse(ctx, 416, 520, 13, 10, '#221c26');
    fillCircle(ctx, 408, 502, 8.5, '#221c26');
    fillTriangle(ctx, 401, 498, 403, 488, 408, 496, '#221c26');
    fillTriangle(ctx, 410, 496, 415, 487, 417, 497, '#221c26');
    ctx.strokeStyle = '#221c26';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(428, 524);
    ctx.quadraticCurveTo(442, 520, 440, 504);
    ctx.stroke();
    fillCircle(ctx, 405, 501, 1.5, '#ffd98f');
    fillCircle(ctx, 411, 501, 1.5, '#ffd98f');
  }

  // Vignette to seat the scene in its frame.
  const v = ctx.createRadialGradient(302, 260, 240, 302, 274, 460);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(8,6,16,0.34)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, 604, 548);
}

export function paintHarborScene(ctx, changed) {
  paintSky(ctx, changed);
  paintFarShore(ctx, changed);
  paintSea(ctx, changed);
  paintLighthouse(ctx, changed);
  paintBoats(ctx, changed);
  paintDock(ctx, changed);
}
