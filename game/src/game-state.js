// Twin Harbor game state and rules: levels, timer, scoring, combo streaks,
// hints and win/lose transitions. Rendering and input read this state and
// call these functions; nothing here touches the canvas or the DOM.

import { LEVELS } from './difference-sets.js';
import { createEffects, spawnFoundEffect, spawnWrongEffect } from './marker-effects.js';
import {
  playFindChime, playWrongBuzz, playHintPing, playLevelFanfare, playTimeOut, playTick,
} from './sound-effects.js';

export const HINTS_PER_LEVEL = 3;
export const HINT_SCORE_COST = 150;
export const WRONG_CLICK_SECONDS = 5;
export const COMBO_WINDOW_SECONDS = 8;

export function createGame() {
  return {
    phase: 'title', // title | playing | paused | level-complete | time-out | game-complete
    levelIndex: 0,
    score: 0,
    levelStartScore: 0,
    foundIds: new Set(),
    timeLeft: 0,
    mistakes: 0,
    hintsLeft: HINTS_PER_LEVEL,
    hintsUsed: 0,
    streak: 0,
    lastFindAt: -Infinity,
    hintTargetId: null,
    hintUntil: 0,
    lastTickSecond: -1,
    levelResult: null, // {stars, timeBonus, timeLeft, mistakes, hintsUsed}
    effects: createEffects(),
    crosshair: { panel: 0, x: 302, y: 274, visible: false },
    pointer: { panel: -1, x: 0, y: 0, inside: false },
    staged: false, // screenshot staging freezes the clock
    announce: '',
  };
}

export function currentLevel(game) {
  return LEVELS[game.levelIndex];
}

export function remainingCount(game) {
  return currentLevel(game).differences.length - game.foundIds.size;
}

export function startLevel(game, levelIndex, keepScore) {
  game.levelIndex = levelIndex;
  if (!keepScore) game.score = 0;
  game.levelStartScore = game.score;
  game.foundIds = new Set();
  game.timeLeft = currentLevel(game).timeLimitSeconds;
  game.mistakes = 0;
  game.hintsLeft = HINTS_PER_LEVEL;
  game.hintsUsed = 0;
  game.streak = 0;
  game.lastFindAt = -Infinity;
  game.hintTargetId = null;
  game.lastTickSecond = -1;
  game.levelResult = null;
  game.effects = createEffects();
  game.crosshair = { panel: 0, x: 302, y: 274, visible: false };
  game.phase = 'playing';
  const level = currentLevel(game);
  game.announce = `Level ${levelIndex + 1}, ${level.name}. Find ${level.differences.length} differences.`;
}

export function restartLevel(game) {
  game.score = game.levelStartScore;
  startLevel(game, game.levelIndex, true);
  game.score = game.levelStartScore;
}

export function advanceToNextLevel(game) {
  if (game.levelIndex + 1 >= LEVELS.length) {
    game.phase = 'game-complete';
    game.announce = `All four pictures cleared. Final score ${game.score}.`;
  } else {
    startLevel(game, game.levelIndex + 1, true);
  }
}

/**
 * The player marked a point in one panel. Returns 'found', 'already',
 * 'wrong' or 'ignored'. Either panel counts: the difference is the same
 * place in both pictures.
 */
export function markAt(game, panel, x, y, now) {
  if (game.phase !== 'playing') return 'ignored';
  const level = currentLevel(game);
  let nearest = null;
  let nearestDistance = Infinity;
  for (const difference of level.differences) {
    const distance = Math.hypot(x - difference.x, y - difference.y);
    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearest = difference;
    }
  }
  if (nearest && nearestDistance <= nearest.r + 12) {
    if (game.foundIds.has(nearest.id)) return 'already';
    return registerFind(game, nearest, now);
  }
  game.mistakes += 1;
  game.streak = 0;
  game.timeLeft = Math.max(0, game.timeLeft - WRONG_CLICK_SECONDS);
  spawnWrongEffect(game.effects, panel, x, y, now);
  playWrongBuzz();
  game.announce = `Not a difference. Minus ${WRONG_CLICK_SECONDS} seconds. ${remainingCount(game)} still to find.`;
  if (game.timeLeft <= 0) finishTimeOut(game);
  return 'wrong';
}

/** Register a found difference: score, combo, effects, maybe the win. */
export function registerFind(game, difference, now) {
  game.foundIds.add(difference.id);
  game.streak = now - game.lastFindAt <= COMBO_WINDOW_SECONDS ? game.streak + 1 : 1;
  game.lastFindAt = now;
  const points = 100 + Math.min(game.streak - 1, 8) * 25;
  game.score += points;
  if (game.hintTargetId === difference.id) game.hintTargetId = null;
  spawnFoundEffect(game.effects, difference, now, `+${points}`);
  playFindChime(game.streak);
  const left = remainingCount(game);
  game.announce = left > 0
    ? `Found: ${difference.label}. ${left} to go.`
    : `Found: ${difference.label}. Picture complete.`;
  if (left === 0) finishLevel(game);
  return 'found';
}

/** Spend a hint: pulse a ring around one unfound difference for a few seconds. */
export function useHint(game, now) {
  if (game.phase !== 'playing' || game.hintsLeft <= 0) return null;
  const unfound = currentLevel(game).differences.filter((d) => !game.foundIds.has(d.id));
  if (unfound.length === 0) return null;
  // Point at the unfound difference nearest the middle of the picture, so
  // the hint helps without always giving away the same corner.
  const target = unfound.reduce((best, d) => {
    const score = Math.abs(d.x - 302) + Math.abs(d.y - 274);
    return score < best.score ? { d, score } : best;
  }, { d: unfound[0], score: Infinity }).d;
  game.hintsLeft -= 1;
  game.hintsUsed += 1;
  game.score = Math.max(0, game.score - HINT_SCORE_COST);
  game.hintTargetId = target.id;
  game.hintUntil = now + 4;
  playHintPing();
  game.announce = `Hint used. ${game.hintsLeft} hints left.`;
  return target;
}

function finishLevel(game) {
  const level = currentLevel(game);
  const timeBonus = Math.ceil(game.timeLeft) * 10;
  game.score += timeBonus;
  const timeFraction = game.timeLeft / level.timeLimitSeconds;
  let stars = 1;
  if (game.mistakes <= 4) stars = 2;
  if (game.mistakes <= 1 && timeFraction >= 0.25) stars = 3;
  game.levelResult = {
    stars,
    timeBonus,
    timeLeft: Math.ceil(game.timeLeft),
    mistakes: game.mistakes,
    hintsUsed: game.hintsUsed,
  };
  game.phase = 'level-complete';
  playLevelFanfare();
}

function finishTimeOut(game) {
  game.phase = 'time-out';
  playTimeOut();
  game.announce = `Time out. ${remainingCount(game)} differences were still hidden.`;
}

/** Advance the clock. Called every animation frame with elapsed seconds. */
export function tickGame(game, dt, now) {
  if (game.phase !== 'playing' || game.staged) return;
  game.timeLeft = Math.max(0, game.timeLeft - dt);
  const wholeSecond = Math.ceil(game.timeLeft);
  if (wholeSecond <= 10 && wholeSecond > 0 && wholeSecond !== game.lastTickSecond) {
    game.lastTickSecond = wholeSecond;
    playTick();
  }
  if (game.hintTargetId && now > game.hintUntil) game.hintTargetId = null;
  if (game.timeLeft <= 0) finishTimeOut(game);
}

export function togglePause(game) {
  if (game.phase === 'playing') {
    game.phase = 'paused';
    game.announce = 'Paused.';
  } else if (game.phase === 'paused') {
    game.phase = 'playing';
    game.announce = 'Resumed.';
  }
}

export function formatClock(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(whole / 60);
  const rest = whole % 60;
  return `${minutes}:${String(rest).padStart(2, '0')}`;
}
