// Header, HUD strip, footer controls and the overlay cards (title, pause,
// level complete, time out, game complete). The HUD's job is legibility at
// a glance: the remaining count is the biggest number on the screen.

import {
  STAGE_WIDTH, STAGE_HEIGHT, HEADER_HEIGHT, HUD_TOP, HUD_HEIGHT, FOOTER_TOP,
  INK_PANEL, AMBER, AMBER_DEEP, CREAM, MUTED, FOUND_GREEN, WRONG_RED,
  FONT_DISPLAY, FONT_UI,
} from './layout.js';
import {
  currentLevel, remainingCount, formatClock, HINT_SCORE_COST,
  MODES, modeName, progressLabel,
} from './game-state.js';
import { LEVELS, SCENES, TOTAL_DIFFERENCES } from './difference-sets.js';
import { isMuted } from './sound-effects.js';

// Clickable footer buttons, in stage coordinates. Input checks these first.
export const FOOTER_BUTTONS = [
  { id: 'menu', x: 902, y: FOOTER_TOP + 22, w: 98, h: 46, label: 'MENU' },
  { id: 'hint', x: 1012, y: FOOTER_TOP + 22, w: 118, h: 46, label: 'HINT' },
  { id: 'pause', x: 1142, y: FOOTER_TOP + 22, w: 52, h: 46, label: '❚❚' },
  { id: 'restart', x: 1202, y: FOOTER_TOP + 22, w: 52, h: 46, label: '↻' },
];

// Mode cards on the title menu, in stage coordinates. Input checks these
// when the menu is up; keys 1-4 pick the same modes.
export const MENU_BUTTONS = MODES.map((mode, i) => ({
  id: mode.id, x: 72 + i * 288, y: 466, w: 272, h: 122,
}));

// Painted thumbnails of all twelve worlds for the menu, cached once.
let sceneThumbs = null;
function getSceneThumbs() {
  if (sceneThumbs) return sceneThumbs;
  sceneThumbs = SCENES.map((scene) => {
    const canvas = document.createElement('canvas');
    canvas.width = 302;
    canvas.height = 274;
    const ctx = canvas.getContext('2d');
    ctx.scale(0.5, 0.5);
    scene.paintScene(ctx, new Set());
    return canvas;
  });
  return sceneThumbs;
}

function drawPill(ctx, x, y, w, h, fill, stroke) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }
}

function labelAndValue(ctx, x, y, label, value, valueColour = CREAM, align = 'left') {
  ctx.save();
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = MUTED;
  ctx.font = `bold 13px ${FONT_UI}`;
  ctx.fillText(label, x, y - 14);
  ctx.fillStyle = valueColour;
  ctx.font = `bold 27px ${FONT_UI}`;
  ctx.fillText(value, x, y + 13);
  ctx.restore();
}

export function drawHeaderAndHud(ctx, game, now) {
  const level = currentLevel(game);
  // Header: wordmark left, picture name centre, score right.
  ctx.save();
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillStyle = AMBER;
  ctx.font = `bold 27px ${FONT_DISPLAY}`;
  ctx.fillText('TWIN HARBOR', 26, HEADER_HEIGHT / 2 + 1);
  // Mode pill beside the wordmark.
  const modeLabel = game.phase === 'title' ? 'MENU' : modeName(game);
  ctx.font = `bold 14px ${FONT_UI}`;
  const modeW = ctx.measureText(modeLabel).width + 30;
  drawPill(ctx, 258, HEADER_HEIGHT / 2 - 14, modeW, 28,
    game.mode === 'blitz' && game.phase !== 'title' ? 'rgba(255,82,82,0.22)' : 'rgba(255,179,71,0.18)',
    game.mode === 'blitz' && game.phase !== 'title' ? WRONG_RED : AMBER);
  ctx.fillStyle = game.mode === 'blitz' && game.phase !== 'title' ? '#ffb3b3' : AMBER;
  ctx.textAlign = 'center';
  ctx.fillText(modeLabel, 258 + modeW / 2, HEADER_HEIGHT / 2 + 1);
  ctx.fillStyle = CREAM;
  ctx.font = `italic 21px ${FONT_DISPLAY}`;
  ctx.fillText(level.name, STAGE_WIDTH / 2 + 60, HEADER_HEIGHT / 2 + 1);
  // Combo pill when a streak is alive; the content tally otherwise.
  const comboText = game.streak >= 2 ? `COMBO x${game.streak}` : `${SCENES.length} WORLDS - ${TOTAL_DIFFERENCES} CHANGES`;
  ctx.font = `bold 13px ${FONT_UI}`;
  const comboW = ctx.measureText(comboText).width + 28;
  const comboX = STAGE_WIDTH - 118 - comboW;
  const comboPulse = game.streak >= 2 ? 0.75 + Math.sin(now * 6) * 0.25 : 1;
  ctx.save();
  ctx.globalAlpha = comboPulse;
  drawPill(ctx, comboX, HEADER_HEIGHT / 2 - 14, comboW, 28,
    game.streak >= 2 ? 'rgba(61,220,132,0.2)' : 'rgba(245,234,214,0.07)',
    game.streak >= 2 ? FOUND_GREEN : 'rgba(245,234,214,0.3)');
  ctx.fillStyle = game.streak >= 2 ? FOUND_GREEN : MUTED;
  ctx.fillText(comboText, comboX + comboW / 2, HEADER_HEIGHT / 2 + 1);
  ctx.restore();
  ctx.textAlign = 'right';
  ctx.fillStyle = MUTED;
  ctx.font = `bold 13px ${FONT_UI}`;
  ctx.fillText('SCORE', STAGE_WIDTH - 26, HEADER_HEIGHT / 2 - 13);
  ctx.fillStyle = CREAM;
  ctx.font = `bold 27px ${FONT_UI}`;
  ctx.fillText(String(game.score), STAGE_WIDTH - 26, HEADER_HEIGHT / 2 + 14);
  ctx.restore();

  // HUD strip.
  const hudY = HUD_TOP + HUD_HEIGHT / 2;
  ctx.save();
  ctx.fillStyle = INK_PANEL;
  ctx.beginPath();
  ctx.roundRect(24, HUD_TOP + 4, STAGE_WIDTH - 48, HUD_HEIGHT - 6, 14);
  ctx.fill();
  ctx.strokeStyle = 'rgba(245,234,214,0.14)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.restore();

  labelAndValue(ctx, 52, hudY, modeName(game), progressLabel(game));

  // Found pips: one dot per difference, green when found.
  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = MUTED;
  ctx.font = `bold 13px ${FONT_UI}`;
  ctx.fillText('FOUND', 168, hudY - 14);
  const total = level.differences.length;
  const pipGap = Math.min(24, 210 / total);
  for (let i = 0; i < total; i++) {
    const px = 176 + i * pipGap;
    ctx.beginPath();
    ctx.arc(px, hudY + 13, 7.4, 0, Math.PI * 2);
    if (i < game.foundIds.size) {
      ctx.fillStyle = FOUND_GREEN;
      ctx.fill();
    } else {
      ctx.strokeStyle = 'rgba(245,234,214,0.45)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }
  ctx.fillStyle = CREAM;
  ctx.font = `bold 19px ${FONT_UI}`;
  ctx.fillText(`${game.foundIds.size}/${total}`, 184 + total * pipGap, hudY + 14);
  ctx.restore();

  // The remaining counter: biggest thing in the HUD.
  const left = remainingCount(game);
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const urgent = game.phase === 'playing' && game.timeLeft <= 15;
  const pulse = urgent ? 1 + Math.sin(now * 7) * 0.05 : 1;
  ctx.translate(STAGE_WIDTH / 2, hudY + 2);
  ctx.scale(pulse, pulse);
  ctx.fillStyle = left === 0 ? FOUND_GREEN : AMBER;
  ctx.font = `bold 46px ${FONT_UI}`;
  ctx.fillText(left === 0 ? 'ALL FOUND' : `${left} LEFT`, 0, 0);
  ctx.restore();

  // Timer bar with the clock beside it; turns red under fifteen seconds.
  const barX = 792;
  const barW = 216;
  const fraction = Math.max(0, Math.min(1, game.timeLeft / level.timeLimitSeconds));
  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = MUTED;
  ctx.font = `bold 13px ${FONT_UI}`;
  ctx.fillText('TIME', barX, hudY - 14);
  drawPill(ctx, barX, hudY + 4, barW, 16, 'rgba(245,234,214,0.12)', null);
  const timeColour = game.timeLeft <= 15 ? WRONG_RED : game.timeLeft <= 40 ? AMBER_DEEP : AMBER;
  if (fraction > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(barX, hudY + 4, barW, 16, 8);
    ctx.clip();
    ctx.fillStyle = timeColour;
    ctx.fillRect(barX, hudY + 4, barW * fraction, 16);
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.fillRect(barX, hudY + 4, barW * fraction, 6);
    ctx.restore();
  }
  ctx.fillStyle = game.timeLeft <= 15 ? WRONG_RED : CREAM;
  ctx.font = `bold 27px ${FONT_UI}`;
  ctx.fillText(formatClock(game.timeLeft), barX + barW + 16, hudY + 13);
  ctx.restore();

  // Hints remaining as little lamps.
  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = MUTED;
  ctx.font = `bold 13px ${FONT_UI}`;
  ctx.fillText('HINTS', 1128, hudY - 14);
  for (let i = 0; i < 3; i++) {
    const hx = 1140 + i * 34;
    const lit = i < game.hintsLeft;
    if (lit) {
      const glow = ctx.createRadialGradient(hx, hudY + 13, 0, hx, hudY + 13, 17);
      glow.addColorStop(0, 'rgba(255,205,110,0.75)');
      glow.addColorStop(1, 'rgba(255,205,110,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(hx, hudY + 13, 17, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = lit ? '#ffcf7d' : 'rgba(245,234,214,0.18)';
    ctx.beginPath();
    ctx.arc(hx, hudY + 13, 8.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = lit ? AMBER_DEEP : 'rgba(245,234,214,0.3)';
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }
  ctx.restore();
}

export function drawFooter(ctx, game) {
  ctx.save();
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillStyle = MUTED;
  ctx.font = `16px ${FONT_UI}`;
  ctx.fillText(
    `Click a difference in either picture · arrows + Enter · H hint (-${HINT_SCORE_COST}) · P pause · R restart · Esc menu · M ${isMuted() ? 'unmute' : 'mute'}`,
    26, FOOTER_TOP + 45,
  );
  // Buttons.
  for (const button of FOOTER_BUTTONS) {
    const disabled = button.id === 'hint' && (game.hintsLeft <= 0 || game.phase !== 'playing');
    drawPill(ctx, button.x, button.y, button.w, button.h,
      disabled ? 'rgba(245,234,214,0.06)' : 'rgba(255,179,71,0.16)',
      disabled ? 'rgba(245,234,214,0.18)' : AMBER);
    ctx.fillStyle = disabled ? MUTED : AMBER;
    ctx.font = `bold ${button.id === 'hint' || button.id === 'menu' ? 18 : 20}px ${FONT_UI}`;
    ctx.textAlign = 'center';
    const label = button.id === 'hint' ? `HINT · ${game.hintsLeft}` : button.label;
    ctx.fillText(label, button.x + button.w / 2, button.y + button.h / 2 + 1);
  }
  ctx.restore();
}

function dimStage(ctx, alpha = 0.62) {
  ctx.fillStyle = `rgba(6,8,14,${alpha})`;
  ctx.fillRect(0, 0, STAGE_WIDTH, STAGE_HEIGHT);
}

function overlayCard(ctx, w, h) {
  const x = (STAGE_WIDTH - w) / 2;
  const y = (STAGE_HEIGHT - h) / 2;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 34;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = '#151a26';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 22);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,179,71,0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 22);
  ctx.stroke();
  return { x, y, w, h };
}

function drawStars(ctx, centreX, y, earned, now) {
  for (let i = 0; i < 3; i++) {
    const x = centreX + (i - 1) * 84;
    const pop = 1 + Math.max(0, Math.sin(now * 3 + i)) * 0.05;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(pop, pop);
    ctx.beginPath();
    for (let p = 0; p < 10; p++) {
      const radius = p % 2 === 0 ? 34 : 15;
      const angle = (p / 10) * Math.PI * 2 - Math.PI / 2;
      const px = Math.cos(angle) * radius;
      const py = Math.sin(angle) * radius;
      if (p === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    if (i < earned) {
      const g = ctx.createLinearGradient(0, -34, 0, 34);
      g.addColorStop(0, '#ffd98f');
      g.addColorStop(1, AMBER_DEEP);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = '#8a5a1e';
    } else {
      ctx.fillStyle = 'rgba(245,234,214,0.10)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(245,234,214,0.3)';
    }
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.restore();
  }
}

export function drawOverlay(ctx, game, now) {
  if (game.phase === 'playing') return;
  const level = currentLevel(game);
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (game.phase === 'title') {
    dimStage(ctx, 0.72);
    ctx.fillStyle = AMBER;
    ctx.font = `bold 68px ${FONT_DISPLAY}`;
    ctx.fillText('TWIN HARBOR', STAGE_WIDTH / 2, 106);
    ctx.fillStyle = CREAM;
    ctx.font = `italic 25px ${FONT_DISPLAY}`;
    ctx.fillText('Two pictures. A handful of quiet changes.', STAGE_WIDTH / 2, 150);
    ctx.font = `bold 19px ${FONT_UI}`;
    ctx.fillStyle = '#ffd98f';
    ctx.fillText(`${SCENES.length} painted worlds  ·  ${TOTAL_DIFFERENCES} hidden changes  ·  4 modes`, STAGE_WIDTH / 2, 184);
    // The twelve worlds, painted live as thumbnails in two rows of six.
    const thumbs = getSceneThumbs();
    SCENES.forEach((scene, i) => {
      const col = i % 6;
      const row = Math.floor(i / 6);
      const x = 58 + col * 196;
      const y = 202 + row * 122;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, y, 184, 96, 10);
      ctx.clip();
      ctx.drawImage(thumbs[i], 0, 24, 302, 231, x, y, 184, 96);
      ctx.fillStyle = 'rgba(8,10,18,0.66)';
      ctx.fillRect(x, y + 70, 184, 26);
      ctx.restore();
      ctx.strokeStyle = 'rgba(245,234,214,0.4)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(x, y, 184, 96, 10);
      ctx.stroke();
      ctx.fillStyle = '#f2e8d5';
      ctx.font = `bold 12.5px ${FONT_UI}`;
      ctx.fillText(scene.name.toUpperCase(), x + 92, y + 84);
      ctx.fillStyle = MUTED;
      ctx.font = `12px ${FONT_UI}`;
      ctx.fillText(`${scene.pool.length} changes`, x + 92, y + 112);
    });
    // Mode cards.
    MODES.forEach((mode, i) => {
      const card = MENU_BUTTONS[i];
      const cx = card.x + card.w / 2;
      const glow = mode.id === 'campaign' ? 0.55 + Math.sin(now * 3.2) * 0.3 : 0.4;
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.55)';
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 6;
      ctx.fillStyle = mode.id === 'blitz' ? '#241722' : '#151a26';
      ctx.beginPath();
      ctx.roundRect(card.x, card.y, card.w, card.h, 18);
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = mode.id === 'blitz'
        ? 'rgba(255,82,82,0.75)' : `rgba(255,179,71,${glow})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(card.x, card.y, card.w, card.h, 18);
      ctx.stroke();
      // Key badge.
      drawPill(ctx, card.x + 16, card.y + 16, 34, 26, 'rgba(255,179,71,0.18)', AMBER);
      ctx.fillStyle = AMBER;
      ctx.font = `bold 15px ${FONT_UI}`;
      ctx.fillText(mode.key, card.x + 33, card.y + 30);
      ctx.fillStyle = mode.id === 'blitz' ? '#ffb3b3' : AMBER;
      ctx.font = `bold 27px ${FONT_DISPLAY}`;
      ctx.fillText(mode.name, cx, card.y + 34);
      ctx.fillStyle = CREAM;
      ctx.font = `bold 16px ${FONT_UI}`;
      ctx.fillText(mode.blurb, cx, card.y + 70);
      ctx.fillStyle = MUTED;
      ctx.font = `14.5px ${FONT_UI}`;
      ctx.fillText(mode.detail, cx, card.y + 96);
    });
    ctx.fillStyle = '#cfd6e2';
    ctx.font = `17px ${FONT_UI}`;
    ctx.fillText(
      'Click a difference in either picture before the clock runs out. Wrong clicks cost time; quick finds build a combo.',
      STAGE_WIDTH / 2, 632,
    );
    const pulse = 0.75 + Math.sin(now * 3.4) * 0.25;
    ctx.save();
    ctx.globalAlpha = pulse;
    ctx.fillStyle = AMBER;
    ctx.font = `bold 21px ${FONT_UI}`;
    ctx.fillText('Pick a mode, or press 1-4', STAGE_WIDTH / 2, 668);
    ctx.restore();
  } else if (game.phase === 'paused') {
    dimStage(ctx, 0.6);
    ctx.fillStyle = CREAM;
    ctx.font = `bold 54px ${FONT_DISPLAY}`;
    ctx.fillText('Paused', STAGE_WIDTH / 2, 368);
    ctx.fillStyle = MUTED;
    ctx.font = `20px ${FONT_UI}`;
    ctx.fillText('Press P to keep looking, Esc for the menu', STAGE_WIDTH / 2, 428);
  } else if (game.phase === 'level-complete' && game.levelResult) {
    dimStage(ctx, 0.52);
    const card = overlayCard(ctx, 560, 430);
    const cx = STAGE_WIDTH / 2;
    ctx.fillStyle = AMBER;
    ctx.font = `bold 44px ${FONT_DISPLAY}`;
    ctx.fillText(`${level.name} complete`, cx, card.y + 62);
    drawStars(ctx, cx, card.y + 140, game.levelResult.stars, now);
    ctx.fillStyle = CREAM;
    ctx.font = `21px ${FONT_UI}`;
    const rows = [
      `Time left  ${formatClock(game.levelResult.timeLeft)}   ·   time bonus  +${game.levelResult.timeBonus}`,
      `Wrong clicks  ${game.levelResult.mistakes}   ·   hints used  ${game.levelResult.hintsUsed}   ·   best combo x${Math.max(1, game.bestStreak)}`,
      `Score  ${game.score}`,
    ];
    rows.forEach((row, i) => ctx.fillText(row, cx, card.y + 222 + i * 38));
    const last = (game.mode === 'campaign' && game.levelIndex + 1 >= LEVELS.length)
      || game.mode === 'daily';
    const nextLabel = last ? 'Finish  ·  N'
      : game.mode === 'campaign' ? 'Next picture  ·  N' : `Round ${game.round + 1}  ·  N`;
    drawPill(ctx, cx - 130, card.y + 336, 260, 54, AMBER, null);
    ctx.fillStyle = '#241a08';
    ctx.font = `bold 23px ${FONT_UI}`;
    ctx.fillText(nextLabel, cx, card.y + 364);
  } else if (game.phase === 'time-out') {
    dimStage(ctx, 0.58);
    const card = overlayCard(ctx, 520, 340);
    const cx = STAGE_WIDTH / 2;
    ctx.fillStyle = WRONG_RED;
    ctx.font = `bold 46px ${FONT_DISPLAY}`;
    ctx.fillText(game.mode === 'blitz' ? 'Blitz over' : 'Out of time', cx, card.y + 70);
    ctx.fillStyle = CREAM;
    ctx.font = `21px ${FONT_UI}`;
    ctx.fillText(
      `${remainingCount(game)} of ${level.differences.length} changes stayed hidden in ${level.name}.`,
      cx, card.y + 140,
    );
    ctx.fillStyle = MUTED;
    ctx.font = `18px ${FONT_UI}`;
    ctx.fillText(
      game.mode === 'blitz'
        ? `You reached round ${game.round}. Score ${game.score}.`
        : 'The pictures have not moved. Look again, slower.',
      cx, card.y + 182,
    );
    drawPill(ctx, cx - 130, card.y + 232, 260, 54, AMBER, null);
    ctx.fillStyle = '#241a08';
    ctx.font = `bold 23px ${FONT_UI}`;
    ctx.fillText(game.mode === 'blitz' ? 'New blitz  ·  R' : 'Try again  ·  R', cx, card.y + 260);
  } else if (game.phase === 'game-complete') {
    dimStage(ctx, 0.55);
    const card = overlayCard(ctx, 600, 400);
    const cx = STAGE_WIDTH / 2;
    ctx.fillStyle = AMBER;
    ctx.font = `bold 48px ${FONT_DISPLAY}`;
    ctx.fillText(game.mode === 'daily' ? 'Daily cleared' : 'Every world cleared', cx, card.y + 72);
    drawStars(ctx, cx, card.y + 152, 3, now);
    ctx.fillStyle = CREAM;
    ctx.font = `23px ${FONT_UI}`;
    ctx.fillText(
      game.mode === 'daily'
        ? `${level.name} - all ten of today's changes found.`
        : 'Harbor to balloon valley, twelve worlds - all changes found.',
      cx, card.y + 228,
    );
    ctx.font = `bold 34px ${FONT_UI}`;
    ctx.fillText(`Final score  ${game.score}`, cx, card.y + 282);
    drawPill(ctx, cx - 130, card.y + 316, 260, 54, AMBER, null);
    ctx.fillStyle = '#241a08';
    ctx.font = `bold 23px ${FONT_UI}`;
    ctx.fillText('Back to menu  ·  Enter', cx, card.y + 344);
  }
  ctx.restore();
}
