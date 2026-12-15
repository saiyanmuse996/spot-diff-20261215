// Mouse and keyboard play. Clicking either picture marks a difference; the
// arrow keys drive a crosshair that mirrors onto the other picture, Enter
// marks with it. H hints, P pauses, R restarts, N advances, M mutes.

import { PANEL_WIDTH, PANEL_HEIGHT, stagePointToPanel } from './layout.js';
import {
  restartLevel, advanceToNextLevel, markAt, useHint, togglePause,
  startMode, goToMenu, MODES,
} from './game-state.js';
import { FOOTER_BUTTONS, MENU_BUTTONS } from './hud.js';
import { unlockAudio, toggleMute } from './sound-effects.js';

function nowSeconds() {
  return performance.now() / 1000;
}

/** What a click or Enter does when an overlay card is up. */
function advanceOverlay(game) {
  if (game.phase === 'title') startMode(game, 'campaign');
  else if (game.phase === 'level-complete') advanceToNextLevel(game);
  else if (game.phase === 'time-out') {
    if (game.mode === 'blitz') startMode(game, 'blitz');
    else restartLevel(game);
  } else if (game.phase === 'game-complete') goToMenu(game);
  else if (game.phase === 'paused') togglePause(game);
}

export function attachInput(canvas, game, toStagePoint, onAnnounce) {
  canvas.addEventListener('pointermove', (event) => {
    const point = toStagePoint(event);
    const hit = stagePointToPanel(point.x, point.y);
    if (hit) {
      game.pointer = { panel: hit.panel, x: hit.x, y: hit.y, inside: true };
    } else {
      game.pointer.inside = false;
    }
  });
  canvas.addEventListener('pointerleave', () => {
    game.pointer.inside = false;
  });

  canvas.addEventListener('pointerdown', (event) => {
    unlockAudio();
    const point = toStagePoint(event);
    for (const button of FOOTER_BUTTONS) {
      if (point.x >= button.x && point.x <= button.x + button.w
        && point.y >= button.y && point.y <= button.y + button.h) {
        if (button.id === 'hint') useHint(game, nowSeconds());
        else if (button.id === 'pause') togglePause(game);
        else if (button.id === 'menu') goToMenu(game);
        else if (button.id === 'restart' && game.phase !== 'title') restartLevel(game);
        onAnnounce();
        return;
      }
    }
    if (game.phase === 'title') {
      const card = MENU_BUTTONS.find((b) => point.x >= b.x && point.x <= b.x + b.w
        && point.y >= b.y && point.y <= b.y + b.h);
      if (card) startMode(game, card.id);
      onAnnounce();
      return;
    }
    if (game.phase !== 'playing') {
      advanceOverlay(game);
      onAnnounce();
      return;
    }
    const hit = stagePointToPanel(point.x, point.y);
    if (hit) {
      game.crosshair.visible = false;
      markAt(game, hit.panel, hit.x, hit.y, nowSeconds());
      onAnnounce();
    }
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key;
    const lower = key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(lower)) {
      event.preventDefault();
    }
    unlockAudio();
    const crosshair = game.crosshair;
    const step = event.shiftKey ? 42 : 15;

    if (lower.startsWith('arrow')) {
      if (game.phase !== 'playing') return;
      crosshair.visible = true;
      game.pointer.inside = false;
      if (lower === 'arrowleft') crosshair.x -= step;
      if (lower === 'arrowright') crosshair.x += step;
      if (lower === 'arrowup') crosshair.y -= step;
      if (lower === 'arrowdown') crosshair.y += step;
      // Walking off one picture steps onto the other at the same height.
      if (crosshair.x < 0) {
        if (crosshair.panel === 1) {
          crosshair.panel = 0;
          crosshair.x = PANEL_WIDTH - 1;
        } else {
          crosshair.x = 0;
        }
      }
      if (crosshair.x > PANEL_WIDTH) {
        if (crosshair.panel === 0) {
          crosshair.panel = 1;
          crosshair.x = 1;
        } else {
          crosshair.x = PANEL_WIDTH;
        }
      }
      crosshair.y = Math.max(0, Math.min(PANEL_HEIGHT, crosshair.y));
      return;
    }

    if (key === 'Enter' || key === ' ') {
      if (game.phase === 'playing' && crosshair.visible) {
        markAt(game, crosshair.panel, crosshair.x, crosshair.y, nowSeconds());
      } else if (game.phase !== 'playing') {
        advanceOverlay(game);
      }
      onAnnounce();
      return;
    }
    const modeKey = MODES.find((m) => m.key === key);
    if (game.phase === 'title' && modeKey) startMode(game, modeKey.id);
    else if (key === 'Escape') goToMenu(game);
    else if (lower === 'h') useHint(game, nowSeconds());
    else if (lower === 'p') togglePause(game);
    else if (lower === 'r' && game.phase === 'time-out' && game.mode === 'blitz') startMode(game, 'blitz');
    else if (lower === 'r' && game.phase !== 'title' && game.phase !== 'game-complete') restartLevel(game);
    else if (lower === 'n' && game.phase === 'level-complete') advanceToNextLevel(game);
    else if (lower === 'm') {
      game.announce = toggleMute() ? 'Sound off.' : 'Sound on.';
    } else return;
    onAnnounce();
  });
}
