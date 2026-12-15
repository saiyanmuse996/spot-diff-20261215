// Draws the two picture panels: each scene is painted once per level into an
// offscreen canvas (original with no changes, changed with the level's
// difference set), then blitted every frame under markers, hint rings, the
// keyboard crosshair and the magnifier lens.

import {
  STAGE_WIDTH, STAGE_HEIGHT, PANEL_WIDTH, PANEL_HEIGHT, PANEL_CORNER_RADIUS,
  INK, AMBER, CREAM, MUTED, FOUND_GREEN, FONT_UI, panelRect,
} from './layout.js';
import { currentLevel } from './game-state.js';
import {
  drawFoundMarker, drawHintRing, drawWrongMark, drawSparklesAndFloaters,
  pruneEffects, shakeOffset,
} from './marker-effects.js';
import { drawHeaderAndHud, drawFooter, drawOverlay } from './hud.js';

let cachedLevelSerial = -1;
let panelCanvases = [null, null];
let transitionStartedAt = -Infinity;

function paintPanelCanvases(game) {
  const level = currentLevel(game);
  panelCanvases = [0, 1].map((panel) => {
    const canvas = document.createElement('canvas');
    canvas.width = PANEL_WIDTH;
    canvas.height = PANEL_HEIGHT;
    const ctx = canvas.getContext('2d');
    const changed = panel === 1
      ? new Set(level.differences.map((d) => d.id))
      : new Set();
    level.paintScene(ctx, changed);
    return canvas;
  });
  cachedLevelSerial = game.levelSerial;
}

function roundedPanelClip(ctx, rect) {
  ctx.beginPath();
  ctx.moveTo(rect.x + PANEL_CORNER_RADIUS, rect.y);
  ctx.arcTo(rect.x + rect.w, rect.y, rect.x + rect.w, rect.y + rect.h, PANEL_CORNER_RADIUS);
  ctx.arcTo(rect.x + rect.w, rect.y + rect.h, rect.x, rect.y + rect.h, PANEL_CORNER_RADIUS);
  ctx.arcTo(rect.x, rect.y + rect.h, rect.x, rect.y, PANEL_CORNER_RADIUS);
  ctx.arcTo(rect.x, rect.y, rect.x + rect.w, rect.y, PANEL_CORNER_RADIUS);
  ctx.closePath();
}

function drawPanelLabel(ctx, rect, text, accent) {
  ctx.save();
  ctx.font = `bold 15px ${FONT_UI}`;
  const width = ctx.measureText(text).width + 30;
  const x = rect.x + 14;
  const y = rect.y + 12;
  ctx.fillStyle = 'rgba(10,13,20,0.72)';
  ctx.beginPath();
  ctx.roundRect(x, y, width, 28, 14);
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.fillStyle = CREAM;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + width / 2, y + 15);
  ctx.restore();
}

function drawCrosshair(ctx, x, y, active, now) {
  ctx.save();
  const pulse = active ? 1 + Math.sin(now * 6) * 0.06 : 1;
  const r = 20 * pulse;
  ctx.globalAlpha = active ? 1 : 0.45;
  ctx.strokeStyle = 'rgba(8,12,10,0.8)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = active ? AMBER : CREAM;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineCap = 'round';
  for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * (r + 3), y + dy * (r + 3));
    ctx.lineTo(x + dx * (r + 13), y + dy * (r + 13));
    ctx.stroke();
  }
  ctx.fillStyle = active ? AMBER : CREAM;
  ctx.beginPath();
  ctx.arc(x, y, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** Circular zoom lens following the pointer over either panel. */
function drawMagnifier(ctx, game) {
  const pointer = game.pointer;
  if (!pointer.inside || game.phase !== 'playing') return;
  const rect = panelRect(pointer.panel);
  const centreX = rect.x + pointer.x;
  const centreY = rect.y + pointer.y;
  const lensRadius = 76;
  const zoom = 1.9;
  const sourceRadius = lensRadius / zoom;
  ctx.save();
  ctx.beginPath();
  ctx.arc(centreX, centreY, lensRadius, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(
    panelCanvases[pointer.panel],
    pointer.x - sourceRadius, pointer.y - sourceRadius,
    sourceRadius * 2, sourceRadius * 2,
    centreX - lensRadius, centreY - lensRadius,
    lensRadius * 2, lensRadius * 2,
  );
  // Found markers inside the lens, at lens scale.
  const level = currentLevel(game);
  for (const difference of level.differences) {
    if (!game.foundIds.has(difference.id)) continue;
    const lx = centreX + (difference.x - pointer.x) * zoom;
    const ly = centreY + (difference.y - pointer.y) * zoom;
    if (Math.hypot(lx - centreX, ly - centreY) > lensRadius + 30) continue;
    ctx.strokeStyle = FOUND_GREEN;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(lx, ly, 27 * zoom, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
  ctx.save();
  ctx.strokeStyle = 'rgba(8,12,16,0.9)';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(centreX, centreY, lensRadius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = AMBER;
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.arc(centreX, centreY, lensRadius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = AMBER;
  ctx.beginPath();
  ctx.arc(centreX, centreY, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawOnePanel(ctx, game, panel, now) {
  const rect = panelRect(panel);
  const level = currentLevel(game);
  // Drop shadow and frame.
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 26;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = '#000';
  roundedPanelClip(ctx, rect);
  ctx.fill();
  ctx.restore();

  ctx.save();
  roundedPanelClip(ctx, rect);
  ctx.clip();
  ctx.drawImage(panelCanvases[panel], rect.x, rect.y);
  ctx.translate(rect.x, rect.y);
  // Hint ring under the found markers.
  if (game.hintTargetId) {
    const target = level.differences.find((d) => d.id === game.hintTargetId);
    if (target) drawHintRing(ctx, target, now);
  }
  for (const difference of level.differences) {
    if (!game.foundIds.has(difference.id)) continue;
    const pulse = game.effects.foundPulses.find(
      (p) => Math.abs(p.x - difference.x) < 1 && Math.abs(p.y - difference.y) < 1,
    );
    drawFoundMarker(ctx, difference, pulse ? now - pulse.startedAt : null);
  }
  for (const mark of game.effects.wrongMarks) {
    if (mark.panel === panel) drawWrongMark(ctx, mark, now);
  }
  drawSparklesAndFloaters(ctx, game.effects, panel, now);
  // Keyboard crosshair: bright on its panel, mirrored faintly on the other.
  if (game.crosshair.visible && (game.phase === 'playing' || game.phase === 'paused')) {
    drawCrosshair(ctx, game.crosshair.x, game.crosshair.y, game.crosshair.panel === panel, now);
  }
  ctx.restore();

  ctx.save();
  roundedPanelClip(ctx, rect);
  ctx.strokeStyle = 'rgba(245,234,214,0.28)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
  drawPanelLabel(ctx, rect, panel === 0 ? 'A · ORIGINAL' : 'B · CHANGED', panel === 0 ? MUTED : AMBER);
}

/** Paint the whole stage for one frame. */
export function drawFrame(ctx, game, now) {
  if (cachedLevelSerial !== game.levelSerial) {
    paintPanelCanvases(game);
    transitionStartedAt = now;
  }
  pruneEffects(game.effects, now);

  // Deep ink backdrop with a warm pool of light behind the panels.
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, STAGE_WIDTH, STAGE_HEIGHT);
  const pool = ctx.createRadialGradient(640, 400, 120, 640, 420, 760);
  pool.addColorStop(0, 'rgba(255,179,71,0.10)');
  pool.addColorStop(0.6, 'rgba(90,110,160,0.05)');
  pool.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = pool;
  ctx.fillRect(0, 0, STAGE_WIDTH, STAGE_HEIGHT);

  // Ambient dust motes drifting through the lamplight.
  ctx.save();
  for (let i = 0; i < 42; i++) {
    const mx = ((i * 173.3 + now * (6 + (i % 5) * 2.4)) % (STAGE_WIDTH + 40)) - 20;
    const my = 90 + ((i * 97.7 + Math.sin(now * 0.6 + i) * 16) % 640);
    ctx.globalAlpha = 0.1 + (i % 4) * 0.05;
    ctx.fillStyle = '#ffdf9e';
    ctx.beginPath();
    ctx.arc(mx, my, 1.3 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // New pictures slide in from their own side and settle.
  const tAge = game.staged ? 1 : Math.min(1, Math.max(0, (now - transitionStartedAt) / 0.45));
  const ease = 1 - (1 - tAge) * (1 - tAge);
  ctx.save();
  ctx.translate(shakeOffset(game.effects, now), 0);
  ctx.save();
  ctx.globalAlpha = 0.35 + 0.65 * ease;
  ctx.translate(-(1 - ease) * 34, 0);
  drawOnePanel(ctx, game, 0, now);
  ctx.restore();
  ctx.save();
  ctx.globalAlpha = 0.35 + 0.65 * ease;
  ctx.translate((1 - ease) * 34, 0);
  drawOnePanel(ctx, game, 1, now);
  ctx.restore();
  drawMagnifier(ctx, game);
  ctx.restore();

  if (game.phase !== 'title') {
    drawHeaderAndHud(ctx, game, now);
    drawFooter(ctx, game);
  }
  drawOverlay(ctx, game, now);
}
