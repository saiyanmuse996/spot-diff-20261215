// Scene 4: a hilltop observatory under a deep night sky, the final and
// hardest picture. Painted per panel; the `changed` set toggles differences.

import {
  verticalGradient, radialGlow, fillCircle, fillEllipse, fillTriangle,
  strokeLine, drawWindow, drawLantern, drawPine, drawSign,
  drawCrescentMoon, seededRandom,
} from '../scene-kit.js';

export const OBSERVATORY_DIFFERENCES = [
  { id: 'moon-phase', x: 516, y: 82, r: 40, label: 'The moon changed phase' },
  { id: 'shooting-star-gone', x: 176, y: 96, r: 40, label: 'The shooting star vanished' },
  { id: 'constellation-star', x: 408, y: 148, r: 36, label: 'A constellation star is missing' },
  { id: 'planet-ring-gone', x: 452, y: 84, r: 34, label: 'The ringed planet lost its ring' },
  { id: 'satellite-gone', x: 326, y: 58, r: 36, label: 'The satellite is gone' },
  { id: 'telescope-angle', x: 238, y: 228, r: 42, label: 'The telescope swung to a new target' },
  { id: 'observatory-window-dark', x: 196, y: 348, r: 34, label: 'An observatory window went dark' },
  { id: 'campfire-out', x: 466, y: 438, r: 38, label: 'The campfire burned down' },
  { id: 'tent-stripe', x: 534, y: 398, r: 38, label: 'The tent stripe changed colour' },
  { id: 'path-lamp-dark', x: 344, y: 456, r: 36, label: 'A path lamp went out' },
  { id: 'sign-word', x: 118, y: 478, r: 40, label: 'The sign word changed' },
  { id: 'pine-gone', x: 84, y: 392, r: 40, label: 'A pine is missing from the ridge' },
];

function paintNightSky(ctx, changed) {
  verticalGradient(ctx, 0, 0, 604, 400, [
    [0, '#070d24'], [0.5, '#122040'], [0.85, '#1d3358'], [1, '#2a4468'],
  ]);
  // Milky way: a soft diagonal river of faint star dust.
  ctx.save();
  ctx.translate(302, 150);
  ctx.rotate(-0.42);
  for (let band = 0; band < 3; band++) {
    const g = ctx.createLinearGradient(0, -70 + band * 34, 0, -6 + band * 34);
    g.addColorStop(0, 'rgba(190,205,255,0)');
    g.addColorStop(0.5, `rgba(190,205,255,${0.10 - band * 0.025})`);
    g.addColorStop(1, 'rgba(190,205,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(-420, -70 + band * 34, 840, 64);
  }
  const dust = seededRandom(60606);
  for (let i = 0; i < 340; i++) {
    const x = (dust() - 0.5) * 800;
    const y = (dust() + dust() - 1) * 62;
    ctx.save();
    ctx.globalAlpha = 0.14 + dust() * 0.5;
    fillCircle(ctx, x, y, 0.6 + dust() * 1.1, '#dfe8ff');
    ctx.restore();
  }
  ctx.restore();
  // Field stars, a few with sparkle crosses.
  const rand = seededRandom(11235);
  for (let i = 0; i < 190; i++) {
    const x = rand() * 604;
    const y = rand() * 360;
    ctx.save();
    ctx.globalAlpha = 0.3 + rand() * 0.7;
    fillCircle(ctx, x, y, 0.7 + rand() * 1.5, '#ffffff');
    ctx.restore();
  }
  for (const [x, y] of [[120, 180], [286, 120], [560, 200], [64, 262], [486, 250]]) {
    radialGlow(ctx, x, y, 13, 'rgba(220,232,255,0.8)', 0.7);
    fillCircle(ctx, x, y, 2.2, '#ffffff');
    strokeLine(ctx, x - 8, y, x + 8, y, 'rgba(230,240,255,0.65)', 1.4);
    strokeLine(ctx, x, y - 8, x, y + 8, 'rgba(230,240,255,0.65)', 1.4);
  }
  // The dipper constellation, joined by faint lines; one star can vanish.
  const dipper = [[352, 176], [380, 162], [408, 148], [434, 156], [452, 182], [478, 190], [470, 216], [442, 210]];
  ctx.strokeStyle = 'rgba(170,195,240,0.4)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  dipper.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
  dipper.forEach(([x, y], i) => {
    if (i === 2 && changed.has('constellation-star')) return;
    radialGlow(ctx, x, y, 10, 'rgba(200,220,255,0.75)', 0.7);
    fillCircle(ctx, x, y, 2.6, '#ffffff');
  });
  // Ringed planet and the crescent moon.
  radialGlow(ctx, 452, 84, 30, 'rgba(240,220,180,0.6)', 0.6);
  fillCircle(ctx, 452, 84, 11, '#e3c491');
  fillEllipse(ctx, 452, 80, 11, 3.4, '#cfa96e');
  if (!changed.has('planet-ring-gone')) {
    ctx.save();
    ctx.translate(452, 84);
    ctx.rotate(-0.32);
    ctx.strokeStyle = 'rgba(240,224,190,0.9)';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.ellipse(0, 0, 21, 6, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(240,224,190,0.45)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(0, 0, 26, 7.6, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  drawCrescentMoon(ctx, 516, 82, 27, changed.has('moon-phase') ? 0.05 : 0.45);
  // Shooting star with a tapering tail.
  if (!changed.has('shooting-star-gone')) {
    const tail = ctx.createLinearGradient(118, 66, 196, 104);
    tail.addColorStop(0, 'rgba(255,255,255,0)');
    tail.addColorStop(1, 'rgba(255,255,255,0.95)');
    ctx.strokeStyle = tail;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(118, 66);
    ctx.lineTo(192, 102);
    ctx.stroke();
    radialGlow(ctx, 196, 104, 16, 'rgba(255,255,255,0.9)', 0.9);
    fillCircle(ctx, 196, 104, 3, '#ffffff');
  }
  // Satellite drifting across, panels spread.
  if (!changed.has('satellite-gone')) {
    ctx.save();
    ctx.translate(326, 58);
    ctx.rotate(0.5);
    ctx.fillStyle = '#c8d2dc';
    ctx.fillRect(-7, -4, 14, 8);
    ctx.fillStyle = '#3a5e8c';
    ctx.fillRect(-30, -6, 20, 12);
    ctx.fillRect(10, -6, 20, 12);
    ctx.strokeStyle = 'rgba(200,220,255,0.6)';
    ctx.lineWidth = 1.2;
    for (let i = 1; i < 4; i++) {
      strokeLine(ctx, -30 + i * 5, -6, -30 + i * 5, 6, 'rgba(200,220,255,0.6)', 1.2);
      strokeLine(ctx, 10 + i * 5, -6, 10 + i * 5, 6, 'rgba(200,220,255,0.6)', 1.2);
    }
    fillCircle(ctx, 0, 0, 2.4, '#ff6b5e');
    ctx.restore();
    radialGlow(ctx, 326, 58, 18, 'rgba(200,220,255,0.55)', 0.5);
  }
}

function paintHill(ctx, changed) {
  // The great grass hill the observatory sits on, falling to the right.
  const hill = ctx.createLinearGradient(0, 330, 0, 548);
  hill.addColorStop(0, '#24443a');
  hill.addColorStop(0.55, '#183028');
  hill.addColorStop(1, '#0e2019');
  ctx.fillStyle = hill;
  ctx.beginPath();
  ctx.moveTo(0, 400);
  ctx.quadraticCurveTo(150, 338, 320, 352);
  ctx.quadraticCurveTo(480, 366, 604, 420);
  ctx.lineTo(604, 548);
  ctx.lineTo(0, 548);
  ctx.closePath();
  ctx.fill();
  // Moonlit rim along the crest.
  ctx.strokeStyle = 'rgba(190,215,230,0.35)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, 400);
  ctx.quadraticCurveTo(150, 338, 320, 352);
  ctx.quadraticCurveTo(480, 366, 604, 420);
  ctx.stroke();
  // Distant ridge and valley lights far below left.
  ctx.fillStyle = '#101e33';
  ctx.beginPath();
  ctx.moveTo(0, 548);
  ctx.lineTo(0, 452);
  ctx.quadraticCurveTo(90, 428, 170, 452);
  ctx.quadraticCurveTo(230, 470, 250, 548);
  ctx.closePath();
  ctx.fill();
  const valley = seededRandom(4815);
  for (let i = 0; i < 26; i++) {
    const x = 8 + valley() * 190;
    const y = 462 + valley() * 74;
    ctx.save();
    ctx.globalAlpha = 0.5 + valley() * 0.5;
    fillCircle(ctx, x, y, 1.6, '#ffd98f');
    ctx.restore();
  }
  // Grass strokes and pale stones on the slope.
  const rand = seededRandom(90210);
  ctx.strokeStyle = 'rgba(140,200,170,0.28)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 110; i++) {
    const x = rand() * 604;
    const y = 392 + rand() * 150;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 2, y - 6, x + 5, y - 9);
    ctx.stroke();
  }
  for (let i = 0; i < 14; i++) {
    fillEllipse(ctx, rand() * 604, 420 + rand() * 118, 4 + rand() * 8, 2.6 + rand() * 3, 'rgba(160,175,185,0.4)');
  }
  // Pines silhouetted along the ridge; one is a difference.
  if (!changed.has('pine-gone')) drawPine(ctx, 84, 430, 108, '#12291f', '#0b1d15');
  drawPine(ctx, 34, 452, 132, '#10241b', '#0a1a12');
  drawPine(ctx, 132, 424, 78, '#14301f', '#0d2016');
  drawPine(ctx, 420, 408, 84, '#12291f', '#0b1d15');
  drawPine(ctx, 580, 452, 140, '#10241b', '#0a1a12');
  drawPine(ctx, 548, 478, 96, '#14301f', '#0d2016');

  // Winding path from the observatory door down past the lamps.
  ctx.fillStyle = '#5e5a4c';
  ctx.beginPath();
  ctx.moveTo(252, 404);
  ctx.quadraticCurveTo(320, 446, 356, 486);
  ctx.quadraticCurveTo(382, 516, 392, 548);
  ctx.lineTo(316, 548);
  ctx.quadraticCurveTo(300, 500, 262, 456);
  ctx.quadraticCurveTo(238, 428, 232, 406);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(220,232,240,0.13)';
  ctx.beginPath();
  ctx.moveTo(248, 406);
  ctx.quadraticCurveTo(312, 448, 346, 488);
  ctx.quadraticCurveTo(366, 516, 374, 548);
  ctx.lineTo(344, 548);
  ctx.quadraticCurveTo(330, 496, 292, 452);
  ctx.quadraticCurveTo(264, 424, 256, 406);
  ctx.closePath();
  ctx.fill();
  // Path lamps; the nearer one can go dark.
  const pathLamp = (x, y, lit, s) => {
    ctx.fillStyle = '#1c242e';
    ctx.fillRect(x - 2.4 * s, y, 4.8 * s, 40 * s);
    drawLantern(ctx, x, y - 12 * s, lit, s);
  };
  pathLamp(300, 428, true, 0.85);
  pathLamp(344, 472, !changed.has('path-lamp-dark'), 1.05);

  // Rustic fence along the lower slope.
  for (let i = 0; i < 6; i++) {
    const fx = 420 + i * 34;
    const fy = 500 + i * 6;
    ctx.fillStyle = '#2c2118';
    ctx.fillRect(fx, fy - 26, 6, 34);
    if (i < 5) {
      ctx.save();
      ctx.translate(fx + 3, fy - 20);
      ctx.rotate(0.16);
      ctx.fillStyle = '#3d2c1e';
      ctx.fillRect(0, 0, 36, 6);
      ctx.fillRect(0, 13, 36, 6);
      ctx.restore();
    }
  }
}

function paintObservatory(ctx, changed) {
  const cx = 238;
  // Cylindrical stone tower.
  const tower = ctx.createLinearGradient(cx - 74, 0, cx + 74, 0);
  tower.addColorStop(0, '#8a93a0');
  tower.addColorStop(0.42, '#c3cad2');
  tower.addColorStop(0.78, '#7d8794');
  tower.addColorStop(1, '#565f6b');
  ctx.fillStyle = tower;
  ctx.fillRect(cx - 74, 292, 148, 116);
  const stones = seededRandom(777777);
  ctx.strokeStyle = 'rgba(60,68,78,0.4)';
  ctx.lineWidth = 1.4;
  for (let y = 308; y < 404; y += 16) {
    strokeLine(ctx, cx - 72, y, cx + 72, y, 'rgba(60,68,78,0.4)', 1.4);
    for (let i = 0; i < 4; i++) {
      const bx = cx - 66 + stones() * 132;
      strokeLine(ctx, bx, y, bx, y + 16, 'rgba(60,68,78,0.32)', 1.2);
    }
  }
  ctx.fillStyle = 'rgba(255,240,210,0.10)';
  ctx.fillRect(cx - 74, 292, 148, 7);
  // Annex wing with its own lit window.
  ctx.fillStyle = '#9aa3ae';
  ctx.fillRect(cx - 128, 336, 58, 72);
  fillTriangle(ctx, cx - 134, 336, cx - 64, 336, cx - 99, 306, '#3d4a5e');
  drawWindow(ctx, cx - 112, 352, 24, 30, true);
  // Windows and arched door spilling warm light.
  drawWindow(ctx, cx - 54, 330, 26, 36, !changed.has('observatory-window-dark'));
  drawWindow(ctx, cx + 30, 330, 26, 36, true);
  ctx.fillStyle = '#2c2118';
  ctx.beginPath();
  ctx.arc(cx, 372, 17, Math.PI, 0);
  ctx.rect(cx - 17, 372, 34, 36);
  ctx.fill();
  radialGlow(ctx, cx, 388, 34, 'rgba(255,190,100,0.55)', 0.6);
  ctx.fillStyle = '#57402c';
  ctx.fillRect(cx - 13, 362, 26, 46);
  drawWindow(ctx, cx - 8, 368, 16, 16, true);
  fillCircle(ctx, cx + 9, 392, 2.8, '#d8b25e');

  // The great dome, slit open, telescope reaching for the sky.
  const domeY = 292;
  const dome = ctx.createLinearGradient(cx - 84, 0, cx + 84, 0);
  dome.addColorStop(0, '#5e7a8c');
  dome.addColorStop(0.4, '#9db8c6');
  dome.addColorStop(0.75, '#6e8a9c');
  dome.addColorStop(1, '#42586a');
  ctx.fillStyle = dome;
  ctx.beginPath();
  ctx.arc(cx, domeY, 84, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  // Dome panel seams.
  ctx.strokeStyle = 'rgba(30,44,58,0.45)';
  ctx.lineWidth = 1.6;
  for (const t of [-0.66, -0.34, 0.34, 0.66]) {
    ctx.beginPath();
    ctx.moveTo(cx + t * 84, domeY);
    ctx.quadraticCurveTo(cx + t * 96, domeY - 58, cx + t * 26, domeY - 80);
    ctx.stroke();
  }
  for (const ry of [30, 56]) {
    ctx.beginPath();
    ctx.ellipse(cx, domeY, 84, ry, 0, Math.PI, 0);
    ctx.stroke();
  }
  ctx.fillStyle = '#33465a';
  ctx.fillRect(cx - 88, domeY - 6, 176, 10);
  // Open slit: dark wedge from crown to rim.
  ctx.fillStyle = '#0a1220';
  ctx.beginPath();
  ctx.moveTo(cx - 13, domeY - 82);
  ctx.lineTo(cx + 15, domeY - 82);
  ctx.lineTo(cx + 22, domeY - 4);
  ctx.lineTo(cx - 20, domeY - 4);
  ctx.closePath();
  ctx.fill();
  // Telescope tube poking through the slit; its angle is a difference.
  ctx.save();
  ctx.translate(cx + 2, domeY - 26);
  ctx.rotate(changed.has('telescope-angle') ? -0.98 : -0.52);
  const tube = ctx.createLinearGradient(0, -11, 0, 11);
  tube.addColorStop(0, '#e8e2d2');
  tube.addColorStop(0.5, '#b8b2a2');
  tube.addColorStop(1, '#7d7868');
  ctx.fillStyle = tube;
  ctx.fillRect(-16, -11, 104, 22);
  ctx.fillStyle = '#8a6238';
  ctx.fillRect(64, -13, 10, 26);
  ctx.fillRect(-4, -13, 8, 26);
  ctx.fillStyle = '#2c3e50';
  ctx.fillRect(84, -9, 8, 18);
  radialGlow(ctx, 92, 0, 14, 'rgba(170,210,255,0.8)', 0.8);
  fillCircle(ctx, 92, 0, 3.4, '#cfe6ff');
  ctx.fillStyle = '#57402c';
  ctx.fillRect(-30, -4, 16, 8);
  ctx.restore();
  // Mount pier visible in the slit.
  ctx.fillStyle = '#3a4654';
  ctx.beginPath();
  ctx.moveTo(cx - 8, domeY - 4);
  ctx.lineTo(cx + 12, domeY - 4);
  ctx.lineTo(cx + 6, domeY - 34);
  ctx.lineTo(cx - 2, domeY - 34);
  ctx.closePath();
  ctx.fill();
  // Red aircraft beacon on the dome crown.
  radialGlow(ctx, cx - 62, domeY - 58, 15, 'rgba(255,90,80,0.8)', 0.8);
  fillCircle(ctx, cx - 62, domeY - 58, 3.2, '#ff6b5e');
}

function paintCamp(ctx, changed) {
  // Tent with a striped flysheet.
  const tx = 534;
  const ty = 438;
  fillEllipse(ctx, tx, ty + 4, 58, 9, 'rgba(4,10,8,0.55)');
  fillTriangle(ctx, tx - 52, ty, tx + 52, ty, tx, ty - 62, '#c97a3a');
  ctx.fillStyle = changed.has('tent-stripe') ? '#4a7a9e' : '#a83a32';
  ctx.beginPath();
  ctx.moveTo(tx - 30, ty - 26);
  ctx.lineTo(tx + 30, ty - 26);
  ctx.lineTo(tx + 18, ty - 44);
  ctx.lineTo(tx - 18, ty - 44);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,235,200,0.16)';
  ctx.beginPath();
  ctx.moveTo(tx, ty - 62);
  ctx.lineTo(tx + 52, ty);
  ctx.lineTo(tx + 26, ty);
  ctx.closePath();
  ctx.fill();
  // Dark doorway with a warm interior glow.
  ctx.fillStyle = '#2c1c10';
  ctx.beginPath();
  ctx.moveTo(tx - 15, ty);
  ctx.lineTo(tx + 15, ty);
  ctx.lineTo(tx, ty - 38);
  ctx.closePath();
  ctx.fill();
  radialGlow(ctx, tx, ty - 12, 22, 'rgba(255,190,100,0.7)', 0.75);
  fillTriangle(ctx, tx - 15, ty, tx, ty - 38, tx - 26, ty - 4, '#e09a52');
  fillTriangle(ctx, tx + 15, ty, tx, ty - 38, tx + 26, ty - 4, '#b86e34');
  strokeLine(ctx, tx, ty - 62, tx, ty - 76, '#3a2c20', 2.4);
  fillTriangle(ctx, tx, ty - 76, tx, ty - 66, tx + 17, ty - 71, '#f2d492');
  // Guy ropes and pegs.
  strokeLine(ctx, tx - 44, ty - 12, tx - 66, ty + 2, 'rgba(230,225,210,0.6)', 1.5);
  strokeLine(ctx, tx + 44, ty - 12, tx + 66, ty + 2, 'rgba(230,225,210,0.6)', 1.5);

  // Campfire: stone ring, logs, layered flames (or cold embers).
  const fx = 466;
  const fy = 452;
  fillEllipse(ctx, fx, fy + 8, 34, 9, 'rgba(4,10,8,0.5)');
  if (!changed.has('campfire-out')) {
    radialGlow(ctx, fx, fy - 14, 62, 'rgba(255,150,60,0.75)', 0.85);
  }
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    fillEllipse(ctx, fx + Math.cos(a) * 26, fy + Math.sin(a) * 8, 7, 4.6, '#6e7680');
  }
  ctx.strokeStyle = '#4c3626';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(fx - 16, fy + 4);
  ctx.lineTo(fx + 14, fy - 4);
  ctx.moveTo(fx + 16, fy + 4);
  ctx.lineTo(fx - 14, fy - 4);
  ctx.stroke();
  if (!changed.has('campfire-out')) {
    const flame = (w, h, colour, sway) => {
      ctx.fillStyle = colour;
      ctx.beginPath();
      ctx.moveTo(fx - w, fy);
      ctx.quadraticCurveTo(fx - w * 0.7, fy - h * 0.55, fx + sway, fy - h);
      ctx.quadraticCurveTo(fx + w * 0.8, fy - h * 0.5, fx + w, fy);
      ctx.quadraticCurveTo(fx, fy + 6, fx - w, fy);
      ctx.fill();
    };
    flame(15, 40, '#e8641e', 4);
    flame(10.4, 30, '#f59a2e', -3);
    flame(6, 20, '#ffd98f', 2);
    const sparks = seededRandom(1618);
    for (let i = 0; i < 12; i++) {
      ctx.save();
      ctx.globalAlpha = 0.5 + sparks() * 0.5;
      fillCircle(ctx, fx - 14 + sparks() * 30, fy - 34 - sparks() * 40, 1.5, '#ffcf7d');
      ctx.restore();
    }
  } else {
    fillEllipse(ctx, fx, fy - 2, 13, 5, '#3a3230');
    fillCircle(ctx, fx - 5, fy - 3, 2.2, '#8a4a2e');
    fillCircle(ctx, fx + 6, fy - 2, 1.8, '#6e3a24');
    ctx.save();
    ctx.globalAlpha = 0.2;
    fillEllipse(ctx, fx + 4, fy - 26, 8, 13, '#aeb8c2');
    fillEllipse(ctx, fx + 10, fy - 48, 11, 16, '#aeb8c2');
    ctx.restore();
  }
  // Log seats and a kettle tripod.
  ctx.fillStyle = '#5e4630';
  ctx.fillRect(fx - 52, fy + 12, 40, 11);
  fillEllipse(ctx, fx - 52, fy + 17.5, 5, 5.5, '#c9a468');
  ctx.fillRect(fx + 16, fy + 14, 38, 11);
  fillEllipse(ctx, fx + 54, fy + 19.5, 5, 5.5, '#c9a468');

  // Star-chart board and the wooden sign at the path foot.
  ctx.fillStyle = '#3d2c1e';
  ctx.fillRect(66, 492, 7, 40);
  ctx.fillRect(160, 492, 7, 40);
  drawSign(ctx, 44, 458, 148, 36, changed.has('sign-word') ? 'MARS WATCH' : 'STAR WATCH', '#24344a', '#f5d9a0', 17);
  const chartStars = seededRandom(424242);
  for (let i = 0; i < 14; i++) {
    fillCircle(ctx, 56 + chartStars() * 124, 464 + chartStars() * 24, 1.3, 'rgba(240,246,255,0.8)');
  }
  // Telescope on a tripod aimed at the moon, beside the sign.
  ctx.strokeStyle = '#2c3644';
  ctx.lineWidth = 3.4;
  strokeLine(ctx, 232, 500, 218, 540, '#2c3644', 3.4);
  strokeLine(ctx, 232, 500, 248, 540, '#2c3644', 3.4);
  strokeLine(ctx, 232, 500, 232, 542, '#2c3644', 3.4);
  ctx.save();
  ctx.translate(232, 498);
  ctx.rotate(-0.72);
  ctx.fillStyle = '#c9a85e';
  ctx.fillRect(-12, -6, 58, 12);
  ctx.fillStyle = '#8a6f34';
  ctx.fillRect(38, -7.4, 9, 14.8);
  ctx.fillStyle = '#57402c';
  ctx.fillRect(-22, -3.4, 12, 6.8);
  ctx.restore();
  // Fireflies over the lower grass.
  const flies = seededRandom(31415);
  for (let i = 0; i < 16; i++) {
    const x = flies() * 604;
    const y = 440 + flies() * 96;
    radialGlow(ctx, x, y, 6.4, 'rgba(255,240,160,0.75)', 0.5);
    fillCircle(ctx, x, y, 1.4, '#fff6c9');
  }

  const v = ctx.createRadialGradient(302, 250, 240, 302, 274, 470);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(2,4,14,0.4)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, 604, 548);
}

export function paintObservatoryScene(ctx, changed) {
  paintNightSky(ctx, changed);
  paintHill(ctx, changed);
  paintObservatory(ctx, changed);
  paintCamp(ctx, changed);
}
