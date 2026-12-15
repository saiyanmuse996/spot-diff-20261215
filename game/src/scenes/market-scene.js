// Scene 3: a market street in late-afternoon light, clock tower at the end
// of the lane, stalls crowding both sides. Painted per panel; the `changed`
// set toggles this panel's differences.

import {
  verticalGradient, radialGlow, fillCircle, fillEllipse, fillTriangle,
  strokeLine, drawWindow, drawLantern, drawCrate, drawBarrel, drawSign,
  drawBunting, seededRandom,
} from '../scene-kit.js';

export const MARKET_DIFFERENCES = [
  { id: 'clock-time', x: 302, y: 128, r: 38, label: 'The tower clock shows a different time' },
  { id: 'tower-flag-gone', x: 302, y: 52, r: 34, label: 'The tower flag is missing' },
  { id: 'tea-price', x: 490, y: 275, r: 36, label: 'The tea price changed' },
  { id: 'awning-stripe', x: 122, y: 322, r: 42, label: 'An awning changed its stripes' },
  { id: 'oranges-gone', x: 152, y: 428, r: 38, label: 'The oranges are gone' },
  { id: 'market-cat-gone', x: 436, y: 474, r: 36, label: 'The market cat wandered off' },
  { id: 'string-lantern-dark', x: 172, y: 232, r: 34, label: 'A string lantern went out' },
  { id: 'bunting-flag-gone', x: 435, y: 272, r: 36, label: 'A bunting flag is missing' },
  { id: 'upper-window-dark', x: 490, y: 212, r: 34, label: 'An upstairs window went dark' },
  { id: 'pigeon-gone', x: 262, y: 478, r: 36, label: 'A pigeon flew off' },
  { id: 'tulip-colour', x: 84, y: 482, r: 36, label: 'The tulips changed colour' },
  { id: 'book-stack', x: 528, y: 424, r: 36, label: 'A book is missing from the stack' },
];

function paintSkyAndTower(ctx, changed) {
  verticalGradient(ctx, 0, 0, 604, 390, [
    [0, '#7fb2d9'], [0.55, '#c9d9e2'], [1, '#f2d492'],
  ]);
  radialGlow(ctx, 92, 66, 90, 'rgba(255,240,190,0.9)', 0.85);
  fillCircle(ctx, 92, 66, 24, '#fff3cf');
  const cloud = (x, y, w) => {
    ctx.save();
    ctx.globalAlpha = 0.85;
    fillEllipse(ctx, x, y, w, w * 0.2, '#ffffff');
    fillEllipse(ctx, x - w * 0.42, y + 6, w * 0.55, w * 0.15, '#f4f8fa');
    fillEllipse(ctx, x + w * 0.45, y + 5, w * 0.6, w * 0.16, '#ffffff');
    ctx.restore();
  };
  cloud(180, 58, 62);
  cloud(470, 44, 74);
  cloud(540, 104, 48);

  // Clock tower closing the vista at the end of the street.
  const tx = 262;
  ctx.fillStyle = '#c9a87c';
  ctx.fillRect(tx, 108, 80, 252);
  ctx.fillStyle = 'rgba(90,60,30,0.16)';
  ctx.fillRect(tx + 54, 108, 26, 252);
  const bricks = seededRandom(1357);
  ctx.strokeStyle = 'rgba(120,84,48,0.35)';
  ctx.lineWidth = 1.4;
  for (let y = 122; y < 356; y += 15) {
    strokeLine(ctx, tx + 3, y, tx + 77, y, 'rgba(120,84,48,0.35)', 1.4);
    for (let i = 0; i < 3; i++) {
      const bx = tx + 8 + bricks() * 64;
      strokeLine(ctx, bx, y, bx, y + 15, 'rgba(120,84,48,0.3)', 1.2);
    }
  }
  // Belfry arches and spire.
  ctx.fillStyle = '#a8845c';
  ctx.fillRect(tx - 6, 92, 92, 20);
  for (const ax of [tx + 12, tx + 34, tx + 56]) {
    ctx.fillStyle = '#3a2c20';
    ctx.beginPath();
    ctx.arc(ax + 6, 102, 6, Math.PI, 0);
    ctx.rect(ax, 102, 12, 10);
    ctx.fill();
  }
  fillTriangle(ctx, tx - 10, 94, tx + 90, 94, tx + 40, 30, '#4a6a72');
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.beginPath();
  ctx.moveTo(tx + 40, 30);
  ctx.lineTo(tx + 90, 94);
  ctx.lineTo(tx + 58, 94);
  ctx.closePath();
  ctx.fill();
  strokeLine(ctx, tx + 40, 30, tx + 40, 14, '#3a2c20', 2.6);
  if (!changed.has('tower-flag-gone')) {
    ctx.fillStyle = '#c0453a';
    ctx.beginPath();
    ctx.moveTo(tx + 40, 14);
    ctx.quadraticCurveTo(tx + 56, 18, tx + 68, 15);
    ctx.quadraticCurveTo(tx + 56, 24, tx + 40, 27);
    ctx.closePath();
    ctx.fill();
  }
  // Clock face: the hands are one of the differences.
  fillCircle(ctx, 302, 128, 27, '#f7efda');
  ctx.strokeStyle = '#4a3826';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.arc(302, 128, 27, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const inner = i % 3 === 0 ? 19 : 22.5;
    strokeLine(ctx, 302 + Math.cos(a) * inner, 128 + Math.sin(a) * inner,
      302 + Math.cos(a) * 25, 128 + Math.sin(a) * 25, '#4a3826', i % 3 === 0 ? 2.6 : 1.5);
  }
  const hourAngle = ((changed.has('clock-time') ? 5 : 4) / 12) * Math.PI * 2 - Math.PI / 2;
  strokeLine(ctx, 302, 128, 302 + Math.cos(hourAngle) * 14, 128 + Math.sin(hourAngle) * 14, '#2c2118', 4);
  strokeLine(ctx, 302, 128, 302, 128 - 20, '#2c2118', 2.8);
  fillCircle(ctx, 302, 128, 3, '#b03a30');
  drawWindow(ctx, 290, 196, 24, 34, false);
  drawWindow(ctx, 290, 262, 24, 34, true);
  // Arched gateway at the tower foot.
  ctx.fillStyle = '#3a2c20';
  ctx.beginPath();
  ctx.arc(302, 322, 22, Math.PI, 0);
  ctx.rect(280, 322, 44, 40);
  ctx.fill();
  ctx.fillStyle = '#57402c';
  ctx.fillRect(284, 322, 15, 40);
  ctx.fillRect(305, 322, 15, 40);
}

function paintTownhouses(ctx, changed) {
  // A row of narrow houses each side, stepping down toward the viewer.
  const house = (x, y, w, h, wall, roof, windows) => {
    ctx.fillStyle = wall;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(90,60,30,0.14)';
    ctx.fillRect(x + w * 0.68, y, w * 0.32, h);
    fillTriangle(ctx, x - 5, y, x + w + 5, y, x + w / 2, y - 30, roof);
    ctx.fillStyle = 'rgba(255,255,255,0.10)';
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y - 30);
    ctx.lineTo(x + w + 5, y);
    ctx.lineTo(x + w * 0.72, y);
    ctx.closePath();
    ctx.fill();
    for (const [wx, wy, lit] of windows) drawWindow(ctx, x + wx, y + wy, 20, 28, lit);
    // Window boxes with geraniums.
    for (const [wx, wy] of windows) {
      ctx.fillStyle = '#5e4630';
      ctx.fillRect(x + wx - 3, y + wy + 30, 26, 7);
      for (let i = 0; i < 4; i++) {
        fillCircle(ctx, x + wx + 2 + i * 6, y + wy + 29, 2.8, i % 2 ? '#d65a6e' : '#3d7a4c');
      }
    }
  };
  house(-8, 150, 96, 216, '#d9a05e', '#8a4a3a', [[14, 22, true], [52, 22, false], [14, 84, false], [52, 84, true]]);
  house(92, 178, 84, 188, '#b8c4b0', '#5e6a52', [[12, 20, false], [48, 20, true], [12, 78, true], [48, 78, false]]);
  house(180, 204, 72, 162, '#d98c6e', '#7a4438', [[10, 18, true], [40, 18, false], [10, 72, false], [40, 72, true]]);
  house(356, 204, 72, 162, '#a8bcc9', '#4a5e6e', [[10, 18, false], [40, 18, true], [10, 72, true], [40, 72, false]]);
  house(432, 178, 84, 188, '#e0c084', '#8a5e3a', [[12, 20, true], [48, 20, !changed.has('upper-window-dark')], [12, 78, false], [48, 78, true]]);
  house(520, 150, 96, 216, '#c47a6e', '#6e3e34', [[14, 22, false], [52, 22, true], [14, 84, true], [52, 84, false]]);
  // Shop signs at street level.
  drawSign(ctx, 26, 268, 92, 28, 'BAKERY', '#4a3421', '#f5d9a0', 16);
  drawSign(ctx, 452, 262, 76, 26, changed.has('tea-price') ? 'TEA · 8' : 'TEA · 5', '#33523e', '#f5ead6', 15);
  drawSign(ctx, 514, 268, 80, 28, 'BOOKS', '#3a3a5e', '#e8e2f2', 16);
  // Chimneys with a wisp each.
  for (const cx of [40, 560]) {
    ctx.fillStyle = '#8a6a52';
    ctx.fillRect(cx, 104, 16, 30);
    ctx.save();
    ctx.globalAlpha = 0.4;
    fillEllipse(ctx, cx + 10, 92, 9, 6, '#ffffff');
    fillEllipse(ctx, cx + 18, 78, 12, 7, '#ffffff');
    ctx.restore();
  }
}

function paintStreet(ctx, changed) {
  // Cobblestone lane widening toward the viewer, over a full-width base
  // so no bare canvas shows beneath the stalls.
  ctx.fillStyle = '#877a66';
  ctx.fillRect(0, 356, 604, 192);
  ctx.fillStyle = '#9a8d7a';
  ctx.beginPath();
  ctx.moveTo(196, 366);
  ctx.lineTo(412, 366);
  ctx.lineTo(604, 548);
  ctx.lineTo(0, 548);
  ctx.closePath();
  ctx.fill();
  const rand = seededRandom(2468);
  for (let row = 0; row < 9; row++) {
    const t = row / 8;
    const y = 372 + t * t * 168;
    const half = 108 + t * 196;
    const stonesAcross = 7 + Math.floor(t * 8);
    for (let i = 0; i < stonesAcross; i++) {
      const x = 302 - half + (2 * half * (i + 0.5)) / stonesAcross + (rand() - 0.5) * 6;
      const rx = (half / stonesAcross) * 0.82;
      const ry = 4 + t * 9;
      fillEllipse(ctx, x, y, rx, ry, row % 2 ? '#a89a84' : '#8f8271');
      fillEllipse(ctx, x - rx * 0.24, y - ry * 0.3, rx * 0.55, ry * 0.5, 'rgba(255,244,220,0.20)');
    }
  }
  // Long afternoon shadows raking across the lane.
  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = '#3a3049';
  ctx.beginPath();
  ctx.moveTo(120, 548);
  ctx.lineTo(300, 380);
  ctx.lineTo(352, 380);
  ctx.lineTo(280, 548);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(430, 548);
  ctx.lineTo(540, 420);
  ctx.lineTo(576, 432);
  ctx.lineTo(540, 548);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Pigeons pecking in the middle of the lane.
  const pigeon = (x, y, s, flip) => {
    fillEllipse(ctx, x, y, 13 * s, 8.4 * s, '#8a93a5');
    fillEllipse(ctx, x - 2 * s * flip, y - 2 * s, 9 * s, 6 * s, '#a5aebf');
    fillCircle(ctx, x + 12 * s * flip, y - 7 * s, 5.2 * s, '#5e6a7d');
    fillTriangle(ctx, x + 16 * s * flip, y - 7 * s, x + 21 * s * flip, y - 5.6 * s, x + 16 * s * flip, y - 4.6 * s, '#e8862e');
    fillCircle(ctx, x + 13.4 * s * flip, y - 8.4 * s, 1.3 * s, '#d64541');
    fillTriangle(ctx, x - 11 * s * flip, y - 2 * s, x - 22 * s * flip, y + 3 * s, x - 10 * s * flip, y + 4 * s, '#6e7a8c');
    strokeLine(ctx, x - 2 * s, y + 8 * s, x - 2 * s, y + 13 * s, '#c0453a', 1.8);
    strokeLine(ctx, x + 4 * s, y + 8 * s, x + 4 * s, y + 13 * s, '#c0453a', 1.8);
  };
  pigeon(322, 462, 1.05, 1);
  if (!changed.has('pigeon-gone')) pigeon(262, 484, 1.2, -1);
  pigeon(368, 500, 1.3, 1);
  pigeon(296, 424, 0.8, 1);
  // Scattered crumbs they are after.
  const crumbs = seededRandom(1123);
  for (let i = 0; i < 16; i++) {
    fillCircle(ctx, 252 + crumbs() * 140, 452 + crumbs() * 62, 1.7, '#e8d9ae');
  }
}

function paintFestoonLights(ctx, changed) {
  // Lantern strings and bunting sagging across the street.
  const lanternString = (x1, y1, x2, y2, sag, count, darkIndex) => {
    ctx.strokeStyle = 'rgba(44,36,28,0.8)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
    ctx.stroke();
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
      const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
      strokeLine(ctx, px, py, px, py + 7, 'rgba(44,36,28,0.8)', 1.6);
      drawLantern(ctx, px, py + 9, i !== darkIndex, 0.92);
    }
  };
  lanternString(60, 168, 330, 196, 34, 6, changed.has('string-lantern-dark') ? 2 : -1);
  lanternString(300, 188, 560, 160, 30, 6, -1);
  drawBunting(ctx, 84, 238, 352, 258, 26,
    ['#c0453a', '#f2d492', '#4a7a9e', '#e88ca0', '#5e9e6b'], 9, -1);
  drawBunting(ctx, 330, 244, 572, 226, 24,
    ['#f2d492', '#c0453a', '#5e9e6b', '#e88ca0', '#4a7a9e'], 8,
    changed.has('bunting-flag-gone') ? 3 : -1);
}

function paintStalls(ctx, changed) {
  // Left stall: striped awning over fruit crates.
  const stallFrame = (x, y, w) => {
    ctx.fillStyle = '#4c3626';
    ctx.fillRect(x, y, 7, 150);
    ctx.fillRect(x + w - 7, y, 7, 150);
    ctx.fillStyle = '#6e4c30';
    ctx.fillRect(x - 8, y + 96, w + 16, 12);
    ctx.fillStyle = '#5e4028';
    ctx.fillRect(x - 8, y + 108, w + 16, 44);
    for (let i = 0; i < 6; i++) {
      strokeLine(ctx, x + 8 + i * (w / 6), y + 110, x + 8 + i * (w / 6), y + 150, 'rgba(30,20,12,0.5)', 1.8);
    }
  };
  const stripedAwning = (x, y, w, colourA, colourB) => {
    const stripes = 9;
    for (let i = 0; i < stripes; i++) {
      const sx = x + (w / stripes) * i;
      ctx.fillStyle = i % 2 ? colourB : colourA;
      ctx.beginPath();
      ctx.moveTo(sx, y);
      ctx.lineTo(sx + w / stripes, y);
      ctx.lineTo(sx + w / stripes + 10, y + 40);
      ctx.lineTo(sx + 10, y + 40);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(sx + w / stripes / 2 + 10, y + 40, w / stripes / 2, 0, Math.PI);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(90,50,20,0.18)';
    ctx.fillRect(x + 6, y + 30, w, 12);
  };

  stallFrame(28, 348, 196);
  stripedAwning(16, 300, 220, changed.has('awning-stripe') ? '#2a8a8f' : '#c0453a', '#f5ead6');
  // Fruit pyramids on the counter.
  const fruitPile = (cx, cy, colour, leafColour) => {
    const rows = [5, 4, 3];
    rows.forEach((count, row) => {
      for (let i = 0; i < count; i++) {
        const fx = cx + (i - (count - 1) / 2) * 17;
        const fy = cy - row * 14;
        fillCircle(ctx, fx, fy, 9.4, colour);
        fillCircle(ctx, fx - 3, fy - 3.4, 3.2, 'rgba(255,255,255,0.4)');
        fillEllipse(ctx, fx + 3, fy - 9, 4.4, 2.2, leafColour);
      }
    });
  };
  fruitPile(76, 436, '#b03a30', '#3d7a4c');
  if (!changed.has('oranges-gone')) fruitPile(152, 436, '#e8862e', '#2e6a3e');
  else {
    ctx.fillStyle = '#8a6238';
    ctx.fillRect(116, 428, 72, 12);
  }
  drawCrate(ctx, 36, 462, 44);
  drawCrate(ctx, 88, 470, 38, '#96703f');
  drawBarrel(ctx, 196, 452, 36, 52);
  // Tulip buckets in front of the stall.
  const tulipColour = changed.has('tulip-colour') ? '#8a5ea8' : '#d64541';
  for (const [bx, colour] of [[62, tulipColour], [104, '#f2b84b']]) {
    ctx.fillStyle = '#5e6a72';
    ctx.beginPath();
    ctx.moveTo(bx - 15, 500);
    ctx.lineTo(bx + 15, 500);
    ctx.lineTo(bx + 11, 534);
    ctx.lineTo(bx - 11, 534);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(bx - 12, 500, 5, 32);
    const rand = seededRandom(bx);
    for (let i = 0; i < 7; i++) {
      const fx = bx - 12 + rand() * 24;
      const fy = 470 + rand() * 18;
      strokeLine(ctx, bx, 502, fx, fy + 8, '#2e6a3e', 2.2);
      ctx.fillStyle = colour;
      ctx.beginPath();
      ctx.moveTo(fx - 5.4, fy);
      ctx.quadraticCurveTo(fx - 5.4, fy + 10, fx, fy + 11);
      ctx.quadraticCurveTo(fx + 5.4, fy + 10, fx + 5.4, fy);
      ctx.lineTo(fx + 2.6, fy - 4.6);
      ctx.lineTo(fx, fy - 1);
      ctx.lineTo(fx - 2.6, fy - 4.6);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Right stall: books, jars and the cat asleep on a crate.
  stallFrame(386, 348, 196);
  stripedAwning(374, 300, 220, '#33523e', '#f5ead6');
  const jar = (x, y, colour) => {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.moveTo(x - 9, y);
    ctx.quadraticCurveTo(x - 12, y + 18, x - 8, y + 30);
    ctx.lineTo(x + 8, y + 30);
    ctx.quadraticCurveTo(x + 12, y + 18, x + 9, y);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#8a6238';
    ctx.fillRect(x - 7, y - 5, 14, 6);
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(x - 6, y + 4, 4, 22);
  };
  jar(420, 404, '#c97a3a');
  jar(448, 404, '#a83a32');
  jar(476, 404, '#7a9e4c');
  // Book stack, one volume the difference can lift away.
  const bookColours = ['#7a3a4a', '#33526e', '#c98f3a', '#3d6a4c'];
  const bookCount = changed.has('book-stack') ? 3 : 4;
  for (let i = 0; i < bookCount; i++) {
    const bw = 52 - i * 5;
    const bx = 528 - bw / 2 + (i % 2 ? 3 : -2);
    const by = 442 - i * 13;
    ctx.fillStyle = bookColours[i];
    ctx.fillRect(bx, by, bw, 12);
    ctx.fillStyle = '#f2e8d2';
    ctx.fillRect(bx + 3, by + 2.4, bw - 7, 7.2);
    ctx.fillStyle = bookColours[i];
    ctx.fillRect(bx, by, 6, 12);
  }
  drawCrate(ctx, 404, 470, 48);
  drawCrate(ctx, 520, 462, 44, '#96703f');
  drawBarrel(ctx, 472, 462, 34, 50, '#7d5636');
  if (!changed.has('market-cat-gone')) {
    // Ginger cat curled asleep on the crate.
    fillEllipse(ctx, 428, 466, 21, 10.4, '#d98c4a');
    fillEllipse(ctx, 420, 460, 13, 8, '#e8a05c');
    fillCircle(ctx, 410, 458, 8.6, '#e8a05c');
    fillTriangle(ctx, 403, 453, 404, 443, 410, 451, '#d98c4a');
    fillTriangle(ctx, 412, 451, 417, 442, 419, 452, '#d98c4a');
    ctx.strokeStyle = '#c97a3a';
    ctx.lineWidth = 2.2;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(428 + i * 7, 462, 5.4, Math.PI * 1.15, Math.PI * 1.75);
      ctx.stroke();
    }
    ctx.strokeStyle = '#d98c4a';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(448, 470);
    ctx.quadraticCurveTo(462, 466, 458, 454);
    ctx.stroke();
    strokeLine(ctx, 405, 459, 410, 459, '#8a5a2e', 1.8);
    fillCircle(ctx, 408, 464, 1.8, '#c97a8a');
  }

  // Bicycle leaning by the left stall, basket of baguettes.
  ctx.strokeStyle = '#33526e';
  ctx.lineWidth = 3.4;
  for (const wx of [238, 292]) {
    ctx.beginPath();
    ctx.arc(wx, 506, 21, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(120,130,140,0.7)';
    ctx.lineWidth = 1.3;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      strokeLine(ctx, wx, 506, wx + Math.cos(a) * 20, 506 + Math.sin(a) * 20, 'rgba(120,130,140,0.7)', 1.3);
    }
    ctx.strokeStyle = '#33526e';
    ctx.lineWidth = 3.4;
  }
  strokeLine(ctx, 238, 506, 262, 472, '#33526e', 3.4);
  strokeLine(ctx, 262, 472, 292, 506, '#33526e', 3.4);
  strokeLine(ctx, 262, 472, 284, 470, '#33526e', 3.4);
  strokeLine(ctx, 284, 470, 292, 506, '#33526e', 3.4);
  strokeLine(ctx, 256, 466, 268, 466, '#2c2118', 4.4);
  strokeLine(ctx, 284, 470, 288, 458, '#2c2118', 3);
  ctx.fillStyle = '#a87c48';
  ctx.beginPath();
  ctx.moveTo(288, 458);
  ctx.lineTo(314, 458);
  ctx.lineTo(308, 480);
  ctx.lineTo(292, 480);
  ctx.closePath();
  ctx.fill();
  for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.translate(296 + i * 6, 452);
    ctx.rotate(-0.24 + i * 0.2);
    fillEllipse(ctx, 0, 0, 4.4, 17, '#d9a85e');
    ctx.restore();
  }

  const v = ctx.createRadialGradient(302, 260, 250, 302, 274, 470);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(40,24,10,0.26)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, 604, 548);
}

export function paintMarketScene(ctx, changed) {
  paintSkyAndTower(ctx, changed);
  paintTownhouses(ctx, changed);
  paintStreet(ctx, changed);
  paintFestoonLights(ctx, changed);
  paintStalls(ctx, changed);
}
