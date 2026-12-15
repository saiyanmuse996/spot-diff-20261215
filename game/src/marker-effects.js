// Transient visual effects: the glowing ring that stamps a found difference,
// the red X and shake for a miss, the pulsing hint ring, sparkle bursts and
// floating score text. Effects are pure decoration over the game state.

import { FOUND_GREEN, WRONG_RED, AMBER, CREAM } from './layout.js';

export function createEffects() {
  return {
    foundPulses: [], // {x, y, startedAt} in panel space, drawn on both panels
    wrongMarks: [], // {panel, x, y, startedAt}
    sparkles: [], // {panel, x, y, vx, vy, startedAt, colour}
    floaters: [], // {panel, x, y, text, colour, startedAt}
    shakeUntil: 0,
    shakeStartedAt: 0,
  };
}

export function spawnFoundEffect(effects, difference, now, scoreText) {
  effects.foundPulses.push({ x: difference.x, y: difference.y, startedAt: now });
  for (let panel = 0; panel < 2; panel++) {
    for (let i = 0; i < 22; i++) {
      const angle = (i / 22) * Math.PI * 2 + panel * 0.4;
      const speed = 46 + (i % 4) * 22;
      effects.sparkles.push({
        panel,
        x: difference.x,
        y: difference.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 26,
        startedAt: now,
        colour: i % 3 === 0 ? AMBER : FOUND_GREEN,
      });
    }
  }
  effects.floaters.push({
    panel: 1, x: difference.x, y: difference.y - 34,
    text: scoreText, colour: FOUND_GREEN, startedAt: now,
  });
}

export function spawnWrongEffect(effects, panel, x, y, now, penaltyText = '-5s') {
  effects.wrongMarks.push({ panel, x, y, startedAt: now });
  effects.floaters.push({
    panel, x, y: y - 26, text: penaltyText, colour: WRONG_RED, startedAt: now,
  });
  effects.shakeStartedAt = now;
  effects.shakeUntil = now + 0.32;
}

/** Horizontal shake offset for the whole stage, decaying after a miss. */
export function shakeOffset(effects, now) {
  if (now >= effects.shakeUntil) return 0;
  const t = (now - effects.shakeStartedAt) / 0.32;
  return Math.sin(t * Math.PI * 6) * 7 * (1 - t);
}

/** The permanent marker stamped on a found difference, on both panels. */
export function drawFoundMarker(ctx, difference, pulseAge) {
  const { x, y } = difference;
  const ringRadius = 27;
  ctx.save();
  // Soft halo so the marker reads even on a busy, bright scene.
  const halo = ctx.createRadialGradient(x, y, ringRadius * 0.4, x, y, ringRadius * 1.7);
  halo.addColorStop(0, 'rgba(61,220,132,0.20)');
  halo.addColorStop(1, 'rgba(61,220,132,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y, ringRadius * 1.7, 0, Math.PI * 2);
  ctx.fill();
  // Expanding echo ring right after the find.
  if (pulseAge !== null && pulseAge < 0.7) {
    const t = pulseAge / 0.7;
    ctx.globalAlpha = (1 - t) * 0.85;
    ctx.strokeStyle = FOUND_GREEN;
    ctx.lineWidth = 4 - t * 2.4;
    ctx.beginPath();
    ctx.arc(x, y, ringRadius + t * 30, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  // Dark outline, bright ring, check badge.
  ctx.strokeStyle = 'rgba(8,20,14,0.85)';
  ctx.lineWidth = 7.5;
  ctx.beginPath();
  ctx.arc(x, y, ringRadius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = FOUND_GREEN;
  ctx.lineWidth = 4.4;
  ctx.beginPath();
  ctx.arc(x, y, ringRadius, 0, Math.PI * 2);
  ctx.stroke();
  const badgeX = x + ringRadius * 0.72;
  const badgeY = y - ringRadius * 0.72;
  ctx.fillStyle = FOUND_GREEN;
  ctx.beginPath();
  ctx.arc(badgeX, badgeY, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(8,20,14,0.85)';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.strokeStyle = '#0b2417';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(badgeX - 5.4, badgeY + 0.4);
  ctx.lineTo(badgeX - 1.6, badgeY + 4.4);
  ctx.lineTo(badgeX + 5.8, badgeY - 4.2);
  ctx.stroke();
  ctx.restore();
}

/** Pulsing amber ring that points at one unfound difference. */
export function drawHintRing(ctx, difference, now) {
  const { x, y } = difference;
  const pulse = 0.5 + 0.5 * Math.sin(now * 5.2);
  ctx.save();
  for (let i = 0; i < 2; i++) {
    const t = ((now * 0.9 + i * 0.5) % 1);
    ctx.globalAlpha = (1 - t) * 0.8;
    ctx.strokeStyle = AMBER;
    ctx.lineWidth = 3.6 - t * 1.8;
    ctx.beginPath();
    ctx.arc(x, y, 24 + t * 38, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 0.65 + pulse * 0.35;
  ctx.strokeStyle = AMBER;
  ctx.lineWidth = 4;
  ctx.setLineDash([9, 7]);
  ctx.lineDashOffset = -now * 26;
  ctx.beginPath();
  ctx.arc(x, y, 30, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

export function drawWrongMark(ctx, mark, now) {
  const age = now - mark.startedAt;
  if (age > 0.85) return;
  const alpha = age < 0.55 ? 1 : 1 - (age - 0.55) / 0.3;
  const size = 15 + Math.min(age * 60, 6);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = 'rgba(30,6,6,0.85)';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(mark.x - size, mark.y - size);
  ctx.lineTo(mark.x + size, mark.y + size);
  ctx.moveTo(mark.x + size, mark.y - size);
  ctx.lineTo(mark.x - size, mark.y + size);
  ctx.stroke();
  ctx.strokeStyle = WRONG_RED;
  ctx.lineWidth = 4.6;
  ctx.beginPath();
  ctx.moveTo(mark.x - size, mark.y - size);
  ctx.lineTo(mark.x + size, mark.y + size);
  ctx.moveTo(mark.x + size, mark.y - size);
  ctx.lineTo(mark.x - size, mark.y + size);
  ctx.stroke();
  ctx.restore();
}

export function drawSparklesAndFloaters(ctx, effects, panel, now) {
  ctx.save();
  for (const s of effects.sparkles) {
    if (s.panel !== panel) continue;
    const age = now - s.startedAt;
    if (age > 0.75) continue;
    const x = s.x + s.vx * age;
    const y = s.y + s.vy * age + 130 * age * age;
    ctx.globalAlpha = 1 - age / 0.75;
    ctx.fillStyle = s.colour;
    ctx.beginPath();
    ctx.arc(x, y, 3.2 - age * 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.font = 'bold 21px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const f of effects.floaters) {
    if (f.panel !== panel) continue;
    const age = now - f.startedAt;
    if (age > 1.15) continue;
    ctx.globalAlpha = age < 0.8 ? 1 : 1 - (age - 0.8) / 0.35;
    const y = f.y - age * 40;
    ctx.lineWidth = 4.4;
    ctx.strokeStyle = 'rgba(8,12,10,0.85)';
    ctx.strokeText(f.text, f.x, y);
    ctx.fillStyle = f.colour;
    ctx.fillText(f.text, f.x, y);
  }
  ctx.restore();
}

/** Prune finished effects so the lists stay short. */
export function pruneEffects(effects, now) {
  effects.foundPulses = effects.foundPulses.filter((p) => now - p.startedAt < 0.8);
  effects.wrongMarks = effects.wrongMarks.filter((m) => now - m.startedAt < 0.9);
  effects.sparkles = effects.sparkles.filter((s) => now - s.startedAt < 0.8);
  effects.floaters = effects.floaters.filter((f) => now - f.startedAt < 1.2);
}

export { CREAM };
