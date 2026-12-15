// Shared painting kit for the twelve Twin Harbor scenes: a seeded random
// generator (so both panels scatter stars, pebbles and planks identically)
// plus the small shape helpers every scene builds its detail from.

/** Deterministic PRNG. Same seed, same scatter, on both panels. */
export function seededRandom(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/** Vertical gradient fill over a rectangle. Stops: [[offset, colour], ...]. */
export function verticalGradient(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [offset, colour] of stops) g.addColorStop(offset, colour);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

/** Soft radial glow, used for lanterns, windows, lamps and the moon. */
export function radialGlow(ctx, x, y, radius, colour, alpha) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, colour);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function roundedRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function fillRoundedRect(ctx, x, y, w, h, r, colour) {
  roundedRectPath(ctx, x, y, w, h, r);
  ctx.fillStyle = colour;
  ctx.fill();
}

export function fillCircle(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function fillEllipse(ctx, x, y, rx, ry, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function fillTriangle(ctx, x1, y1, x2, y2, x3, y3, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fill();
}

export function strokeLine(ctx, x1, y1, x2, y2, colour, width) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

/** A lit or dark window with frame and cross muntins. */
export function drawWindow(ctx, x, y, w, h, lit, litColour = '#ffd98a') {
  ctx.fillStyle = '#2a2118';
  ctx.fillRect(x - 2, y - 2, w + 4, h + 4);
  if (lit) {
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, litColour);
    g.addColorStop(1, '#e8a94e');
    ctx.fillStyle = g;
  } else {
    ctx.fillStyle = '#1c2733';
  }
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(42,33,24,0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h / 2);
  ctx.lineTo(x + w, y + h / 2);
  ctx.stroke();
  if (lit) radialGlow(ctx, x + w / 2, y + h / 2, w * 1.6, 'rgba(255,190,90,0.55)', 0.5);
}

/** A hanging lantern on a short bracket: cap, glass, flame, halo. */
export function drawLantern(ctx, x, y, lit, scale = 1) {
  const s = scale;
  if (lit) radialGlow(ctx, x, y + 8 * s, 34 * s, 'rgba(255,180,80,0.8)', 0.75);
  ctx.fillStyle = '#241a10';
  ctx.beginPath();
  ctx.moveTo(x - 9 * s, y);
  ctx.lineTo(x + 9 * s, y);
  ctx.lineTo(x + 5 * s, y - 7 * s);
  ctx.lineTo(x - 5 * s, y - 7 * s);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = lit ? '#ffcf7d' : '#3a4149';
  ctx.fillRect(x - 6 * s, y, 12 * s, 15 * s);
  if (lit) fillEllipse(ctx, x, y + 8 * s, 3 * s, 5 * s, '#fff3cf');
  ctx.strokeStyle = '#241a10';
  ctx.lineWidth = 1.6 * s;
  ctx.strokeRect(x - 6 * s, y, 12 * s, 15 * s);
  ctx.fillStyle = '#241a10';
  ctx.fillRect(x - 7 * s, y + 15 * s, 14 * s, 3 * s);
}

/** A wooden crate with cross brace and plank seams. */
export function drawCrate(ctx, x, y, size, tone = '#8a6238') {
  ctx.fillStyle = tone;
  ctx.fillRect(x, y, size, size);
  ctx.fillStyle = 'rgba(255,235,200,0.13)';
  ctx.fillRect(x, y, size, size * 0.22);
  ctx.strokeStyle = 'rgba(46,30,16,0.8)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(x + 1.5, y + 1.5, size - 3, size - 3);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + size, y + size);
  ctx.moveTo(x + size, y);
  ctx.lineTo(x, y + size);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(46,30,16,0.35)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(x, y + size / 3);
  ctx.lineTo(x + size, y + size / 3);
  ctx.moveTo(x, y + (2 * size) / 3);
  ctx.lineTo(x + size, y + (2 * size) / 3);
  ctx.stroke();
}

/** A banded barrel with a lit rim. */
export function drawBarrel(ctx, x, y, w, h, tone = '#6e4a2a') {
  ctx.fillStyle = tone;
  ctx.beginPath();
  ctx.moveTo(x + 3, y);
  ctx.quadraticCurveTo(x - 3, y + h / 2, x + 3, y + h);
  ctx.lineTo(x + w - 3, y + h);
  ctx.quadraticCurveTo(x + w + 3, y + h / 2, x + w - 3, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,235,200,0.16)';
  ctx.fillRect(x + w * 0.18, y + 2, w * 0.16, h - 4);
  ctx.fillStyle = '#33383f';
  ctx.fillRect(x - 1, y + h * 0.16, w + 2, 4);
  ctx.fillRect(x - 1, y + h * 0.78, w + 2, 4);
  fillEllipse(ctx, x + w / 2, y, w / 2 - 2, 4, '#96703f');
}

/** A simple pine tree: trunk plus three layered fronds. */
export function drawPine(ctx, x, baseY, height, tone = '#1e4634', dark = '#14301f') {
  const w = height * 0.42;
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(x - height * 0.03, baseY - height * 0.14, height * 0.06, height * 0.14);
  for (let i = 0; i < 3; i++) {
    const tierW = w * (1 - i * 0.26);
    const tierBase = baseY - height * (0.1 + i * 0.27);
    const tierTop = tierBase - height * 0.42;
    fillTriangle(ctx, x - tierW / 2, tierBase, x + tierW / 2, tierBase, x, tierTop, i % 2 ? dark : tone);
    ctx.fillStyle = 'rgba(255,240,210,0.10)';
    ctx.beginPath();
    ctx.moveTo(x, tierTop);
    ctx.lineTo(x + tierW / 2, tierBase);
    ctx.lineTo(x + tierW * 0.12, tierBase);
    ctx.closePath();
    ctx.fill();
  }
}

/** A bird silhouette: two arcs for wings, small body. flip mirrors it. */
export function drawBird(ctx, x, y, size, colour = '#20242e', flip = 1) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = Math.max(1.6, size * 0.16);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - size * flip, y);
  ctx.quadraticCurveTo(x - size * 0.45 * flip, y - size * 0.62, x, y - size * 0.08);
  ctx.quadraticCurveTo(x + size * 0.45 * flip, y - size * 0.62, x + size * flip, y);
  ctx.stroke();
}

/** Scattered stars in a sky band, seeded so panels match. */
export function drawStars(ctx, seed, count, width, top, bottom, colour = '#ffffff') {
  const rand = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = rand() * width;
    const y = top + rand() * (bottom - top);
    const r = 0.7 + rand() * 1.5;
    ctx.save();
    ctx.globalAlpha = 0.35 + rand() * 0.65;
    fillCircle(ctx, x, y, r, colour);
    ctx.restore();
  }
}

/**
 * Crescent moon with halo. phase 0..1 controls how much shadow covers it:
 * near 0 the moon is almost full, near 0.6 a thin crescent. The lit shape
 * is the outer disc minus an offset shadow disc, traced as a polygon so
 * the sky gradient behind it is never punched through.
 */
export function drawCrescentMoon(ctx, x, y, r, phase = 0.35) {
  radialGlow(ctx, x, y, r * 3.2, 'rgba(220,230,255,0.5)', 0.55);
  const shadowR = r * 0.94;
  const dx = r * (1.25 - phase * 1.7);
  const dy = -r * 0.16;
  const d = Math.hypot(dx, dy);
  const a = (r * r - shadowR * shadowR + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, r * r - a * a));
  const baseX = x + (dx * a) / d;
  const baseY = y + (dy * a) / d;
  const p1 = { x: baseX - (h * dy) / d, y: baseY + (h * dx) / d };
  const p2 = { x: baseX + (h * dy) / d, y: baseY - (h * dx) / d };
  // Walk the outer rim the long way round (through the left edge), then
  // come back along the shadow rim.
  const outerStart = Math.atan2(p1.y - y, p1.x - x);
  let outerEnd = Math.atan2(p2.y - y, p2.x - x);
  while (outerEnd < outerStart) outerEnd += Math.PI * 2;
  const innerStart = Math.atan2(p2.y - (y + dy), p2.x - (x + dx));
  let innerEnd = Math.atan2(p1.y - (y + dy), p1.x - (x + dx));
  while (innerEnd > innerStart) innerEnd -= Math.PI * 2;
  ctx.save();
  ctx.beginPath();
  const steps = 44;
  for (let i = 0; i <= steps; i++) {
    const angle = outerStart + ((outerEnd - outerStart) * i) / steps;
    const px = x + Math.cos(angle) * r;
    const py = y + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  for (let i = 1; i <= steps; i++) {
    const angle = innerStart + ((innerEnd - innerStart) * i) / steps;
    ctx.lineTo(x + dx + Math.cos(angle) * shadowR, y + dy + Math.sin(angle) * shadowR);
  }
  ctx.closePath();
  ctx.clip();
  fillCircle(ctx, x, y, r, '#f2ecd8');
  fillCircle(ctx, x - r * 0.34, y - r * 0.28, r * 0.15, 'rgba(190,185,160,0.55)');
  fillCircle(ctx, x - r * 0.5, y + r * 0.34, r * 0.11, 'rgba(190,185,160,0.5)');
  fillCircle(ctx, x - r * 0.08, y + r * 0.52, r * 0.09, 'rgba(190,185,160,0.45)');
  ctx.restore();
}

/** Painted sign board with centred text. */
export function drawSign(ctx, x, y, w, h, text, board = '#3d2c1a', ink = '#f5d9a0', fontSize = 15) {
  fillRoundedRect(ctx, x, y, w, h, 4, board);
  ctx.strokeStyle = 'rgba(245,217,160,0.5)';
  ctx.lineWidth = 1.5;
  roundedRectPath(ctx, x + 3, y + 3, w - 6, h - 6, 3);
  ctx.stroke();
  ctx.fillStyle = ink;
  ctx.font = `bold ${fontSize}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + h / 2 + 1);
}

/** String of triangular bunting between two points, sagging in the middle. */
export function drawBunting(ctx, x1, y1, x2, y2, sag, colours, flagCount, skipIndex = -1) {
  ctx.strokeStyle = 'rgba(30,24,18,0.75)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  ctx.stroke();
  for (let i = 0; i < flagCount; i++) {
    if (i === skipIndex) continue;
    const t = (i + 0.5) / flagCount;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
    fillTriangle(ctx, px - 8, py, px + 8, py, px, py + 17, colours[i % colours.length]);
  }
}
