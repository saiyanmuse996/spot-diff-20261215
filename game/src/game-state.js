// Twin Harbor game state and rules: four modes (Campaign, Endless, Blitz,
// Daily), timer, scoring, combo streaks, hints and win/lose transitions.
// Rendering and input read this state and call these functions; nothing
// here touches the canvas or the DOM.

import { LEVELS, SCENES } from './difference-sets.js';
import { seededRandom } from './scene-kit.js';
import { createEffects, spawnFoundEffect, spawnWrongEffect } from './marker-effects.js';
import {
  playFindChime, playWrongBuzz, playHintPing, playLevelFanfare, playTimeOut, playTick,
} from './sound-effects.js';

export const HINTS_PER_LEVEL = 3;
export const HINT_SCORE_COST = 150;
export const WRONG_CLICK_SECONDS = 5;
export const BLITZ_WRONG_CLICK_SECONDS = 8;
export const COMBO_WINDOW_SECONDS = 8;

export const MODES = [
  {
    id: 'campaign', name: 'CAMPAIGN', key: '1',
    blurb: '12 worlds, 5 → 12 changes',
    detail: 'Tour every world in order.',
  },
  {
    id: 'endless', name: 'ENDLESS', key: '2',
    blurb: 'Random worlds, seeded sets',
    detail: 'New picture every round.',
  },
  {
    id: 'blitz', name: 'BLITZ', key: '3',
    blurb: '60 seconds, 1 hint, −8s a miss',
    detail: 'Fast eyes. Rounds get meaner.',
  },
  {
    id: 'daily', name: 'DAILY', key: '4',
    blurb: "Today's picture, 10 changes",
    detail: 'Same puzzle for everyone today.',
  },
];

export function createGame() {
  return {
    phase: 'title', // title | playing | paused | level-complete | time-out | game-complete
    mode: 'campaign',
    round: 1, // endless / blitz round counter
    runSeed: 1, // seed behind the current endless / blitz run
    dailyLabel: '',
    levelIndex: 0,
    level: LEVELS[0],
    levelSerial: 0, // bumps every picture so the renderer repaints panels
    score: 0,
    levelStartScore: 0,
    foundIds: new Set(),
    timeLeft: LEVELS[0].timeLimitSeconds,
    mistakes: 0,
    hintsLeft: HINTS_PER_LEVEL,
    hintsUsed: 0,
    hintsPerLevel: HINTS_PER_LEVEL,
    streak: 0,
    bestStreak: 0,
    lastFindAt: -Infinity,
    hintTargetId: null,
    hintUntil: 0,
    lastTickSecond: -1,
    levelResult: null, // {stars, timeBonus, timeLeft, mistakes, hintsUsed}
    effects: createEffects(),
    crosshair: { panel: 0, x: 302, y: 274, visible: false },
    pointer: { panel: -1, x: 0, y: 0, inside: false },
    staged: false, // screenshot staging freezes the clock
    announce: 'Twin Harbor. Choose a mode: 1 Campaign, 2 Endless, 3 Blitz, 4 Daily.',
  };
}

export function currentLevel(game) {
  return game.level;
}

export function remainingCount(game) {
  return currentLevel(game).differences.length - game.foundIds.size;
}

/** HUD progress text: campaign level, endless/blitz round, or the date. */
export function progressLabel(game) {
  if (game.mode === 'campaign') return `${game.levelIndex + 1} / ${LEVELS.length}`;
  if (game.mode === 'daily') return game.dailyLabel;
  return String(game.round);
}

export function modeName(game) {
  return MODES.find((m) => m.id === game.mode).name;
}

/** Seeded subset of a scene pool: same seed, same hidden changes. */
export function pickSeededDifferences(scene, count, seed) {
  const rand = seededRandom(seed);
  const order = scene.pool.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order.slice(0, count).map((i) => scene.pool[i]);
}

function roundLevel(scene, count, seed, timeLimitSeconds) {
  return {
    sceneId: scene.id,
    name: scene.name,
    subtitle: scene.subtitle,
    paintScene: scene.paintScene,
    differences: pickSeededDifferences(scene, count, seed),
    timeLimitSeconds,
  };
}

/** The daily puzzle: date-seeded world and changes, identical all day. */
export function dailyPuzzle(date = new Date()) {
  const seed = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
  const scene = SCENES[seed % SCENES.length];
  const label = `${date.getMonth() + 1}/${date.getDate()}`;
  return { seed, scene, label, level: roundLevel(scene, 10, seed * 7919, 200) };
}

function beginPicture(game, level, hints) {
  game.level = level;
  game.levelSerial += 1;
  game.levelStartScore = game.score;
  game.foundIds = new Set();
  game.timeLeft = level.timeLimitSeconds;
  game.mistakes = 0;
  game.hintsPerLevel = hints;
  game.hintsLeft = hints;
  game.hintsUsed = 0;
  game.streak = 0;
  game.lastFindAt = -Infinity;
  game.hintTargetId = null;
  game.lastTickSecond = -1;
  game.levelResult = null;
  game.effects = createEffects();
  game.crosshair = { panel: 0, x: 302, y: 274, visible: false };
  game.phase = 'playing';
  game.announce = `${modeName(game)}, ${level.name}. Find ${level.differences.length} differences.`;
}

export function startLevel(game, levelIndex, keepScore) {
  game.mode = 'campaign';
  game.levelIndex = levelIndex;
  if (!keepScore) game.score = 0;
  beginPicture(game, LEVELS[levelIndex], HINTS_PER_LEVEL);
}

function startSeededRound(game) {
  const seed = (game.runSeed * 2654435761 + game.round * 40503) >>> 0;
  const rand = seededRandom(seed);
  const scene = SCENES[Math.floor(rand() * SCENES.length)];
  if (game.mode === 'blitz') {
    const count = Math.min(10, 5 + game.round);
    const seconds = Math.max(35, 66 - game.round * 4);
    beginPicture(game, roundLevel(scene, count, seed, seconds), 1);
  } else {
    const count = Math.min(12, 6 + game.round);
    beginPicture(game, roundLevel(scene, count, seed, 150), HINTS_PER_LEVEL);
  }
}

/** Start any mode fresh from the menu. Seed is injectable for tests/shots. */
export function startMode(game, mode, seed = (Date.now() % 2147483647)) {
  game.mode = mode;
  game.score = 0;
  game.bestStreak = 0;
  game.round = 1;
  game.runSeed = seed >>> 0 || 1;
  if (mode === 'campaign') {
    startLevel(game, 0, false);
  } else if (mode === 'daily') {
    const daily = dailyPuzzle();
    game.dailyLabel = daily.label;
    beginPicture(game, daily.level, HINTS_PER_LEVEL);
  } else {
    startSeededRound(game);
  }
}

export function goToMenu(game) {
  game.phase = 'title';
  game.announce = 'Twin Harbor menu. Choose a mode: 1 Campaign, 2 Endless, 3 Blitz, 4 Daily.';
}

export function restartLevel(game) {
  game.score = game.levelStartScore;
  beginPicture(game, game.level, game.hintsPerLevel);
  game.score = game.levelStartScore;
  game.levelStartScore = game.score;
}

export function advanceToNextLevel(game) {
  if (game.mode === 'campaign') {
    if (game.levelIndex + 1 >= LEVELS.length) {
      game.phase = 'game-complete';
      game.announce = `All twelve worlds cleared. Final score ${game.score}.`;
    } else {
      startLevel(game, game.levelIndex + 1, true);
    }
  } else if (game.mode === 'daily') {
    game.phase = 'game-complete';
    game.announce = `Daily picture cleared. Final score ${game.score}.`;
  } else {
    game.round += 1;
    startSeededRound(game);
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
  const penalty = game.mode === 'blitz' ? BLITZ_WRONG_CLICK_SECONDS : WRONG_CLICK_SECONDS;
  game.mistakes += 1;
  game.streak = 0;
  game.timeLeft = Math.max(0, game.timeLeft - penalty);
  spawnWrongEffect(game.effects, panel, x, y, now, `-${penalty}s`);
  playWrongBuzz();
  game.announce = `Not a difference. Minus ${penalty} seconds. ${remainingCount(game)} still to find.`;
  if (game.timeLeft <= 0) finishTimeOut(game);
  return 'wrong';
}

/** Register a found difference: score, combo, effects, maybe the win. */
export function registerFind(game, difference, now) {
  game.foundIds.add(difference.id);
  game.streak = now - game.lastFindAt <= COMBO_WINDOW_SECONDS ? game.streak + 1 : 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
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
  const timeBonus = Math.ceil(game.timeLeft) * (game.mode === 'blitz' ? 5 : 10);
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
