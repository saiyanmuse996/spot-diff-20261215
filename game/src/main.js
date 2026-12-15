// Twin Harbor entry point: letterbox the 1280x800 stage into the window,
// run the frame loop, and stage screenshot scenes from the query string
// (?shot=cover|hint|market|win) using real game state, so every screenshot
// is an honest render of a moment a player could reach.

import { STAGE_WIDTH, STAGE_HEIGHT, INK } from './layout.js';
import {
  createGame, startLevel, registerFind, useHint, tickGame, currentLevel,
} from './game-state.js';
import { drawFrame } from './panel-renderer.js';
import { attachInput } from './input-controls.js';

const canvas = document.getElementById('game');
const statusLine = document.getElementById('status');
const ctx = canvas.getContext('2d');
const game = createGame();

let viewScale = 1;
let viewOffsetX = 0;
let viewOffsetY = 0;

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(window.innerWidth * ratio);
  canvas.height = Math.round(window.innerHeight * ratio);
  viewScale = Math.min(canvas.width / STAGE_WIDTH, canvas.height / STAGE_HEIGHT);
  viewOffsetX = (canvas.width - STAGE_WIDTH * viewScale) / 2;
  viewOffsetY = (canvas.height - STAGE_HEIGHT * viewScale) / 2;
}

function toStagePoint(event) {
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  const px = (event.clientX - rect.left) * ratio;
  const py = (event.clientY - rect.top) * ratio;
  return {
    x: (px - viewOffsetX) / viewScale,
    y: (py - viewOffsetY) / viewScale,
  };
}

function announce() {
  if (game.announce) statusLine.textContent = game.announce;
}

/** Mark the first `count` differences found through the real scoring path. */
function preFind(count, now) {
  const differences = currentLevel(game).differences;
  for (let i = 0; i < Math.min(count, differences.length); i++) {
    registerFind(game, differences[i], now - (count - i) * 2);
  }
}

/**
 * Screenshot staging. Each shot starts a real level, finds real differences
 * through registerFind, and freezes the clock so the frame is stable.
 */
function stageScreenshot(name) {
  const now = performance.now() / 1000;
  game.staged = true;
  if (name === 'cover') {
    startLevel(game, 0, false);
    preFind(2, now);
    game.timeLeft = 74;
    game.pointer = { panel: 1, x: 430, y: 300, inside: false };
  } else if (name === 'hint') {
    startLevel(game, 1, false);
    game.score = 640;
    preFind(2, now);
    game.timeLeft = 96;
    useHint(game, now);
    game.hintUntil = now + 600;
  } else if (name === 'market') {
    startLevel(game, 2, false);
    game.score = 1480;
    preFind(4, now);
    game.timeLeft = 121;
  } else if (name === 'win') {
    startLevel(game, 0, false);
    game.timeLeft = 63;
    preFind(5, now);
  } else {
    game.staged = false;
    return;
  }
  announce();
}

const shotName = new URLSearchParams(window.location.search).get('shot');
if (shotName) stageScreenshot(shotName);

attachInput(canvas, game, toStagePoint, announce);
window.addEventListener('resize', resizeCanvas);
resizeCanvas();
announce();

// Exposed for automated play tests: read state, drive the same functions
// the input handlers drive.
window.__twinHarbor = { game, startLevel, currentLevel };

let lastFrameAt = performance.now() / 1000;
function frame() {
  const now = performance.now() / 1000;
  const dt = Math.min(0.1, now - lastFrameAt);
  lastFrameAt = now;
  tickGame(game, dt, now);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(viewScale, 0, 0, viewScale, viewOffsetX, viewOffsetY);
  drawFrame(ctx, game, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
