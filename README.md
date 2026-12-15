# Twin Harbor

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/saiyanmuse996/spot-diff-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/saiyanmuse996/spot-diff-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A spot-the-difference game about two pictures that are almost — but not
quite — the same.

Four hand-painted-by-code scenes, each shown twice side by side: a fishing
harbor at dusk, a cabin clearing at dawn, a market lane in late-afternoon
light, and a hilltop observatory under a deep night sky. Every scene is
drawn procedurally on canvas (no image files), seeded so both panels match
exactly except for the differences: a gull that flew off, a lantern gone
dark, a pier number quietly changed, a clock showing a different hour.

## How to play

- Find every difference before the clock runs out: 5 in the harbor, then
  7, 9 and finally 12 under the observatory sky.
- Click a difference in **either** picture. Found differences get a glowing
  ring and check on both panels, and the big counter shows how many remain.
- A wrong click costs 5 seconds and breaks your combo. Quick consecutive
  finds build a streak bonus.
- Three hints per picture (H key or the HINT button) pulse a ring around
  one hidden change, at a cost of 150 points each.
- Hovering shows a magnifier lens. Clearing a picture banks a time bonus
  and earns up to three stars.

### Controls

| Input | Action |
| --- | --- |
| Mouse click | Mark a difference in either picture |
| Arrow keys | Move the crosshair (mirrored on the other picture) |
| Enter / Space | Mark with the crosshair, or advance overlays |
| H | Hint |
| P | Pause |
| R | Restart the picture |
| N | Next picture after a clear |
| M | Mute |

All sound is synthesized with WebAudio — find chimes, a miss buzz, a hint
ping, a clear fanfare and a quiet ambient pad. No audio files, no network,
no build step.

## Run it

Serve the `game/` folder with any static file server and open
`game/index.html` in a desktop browser, for example:

```
npx serve game
```

`main.ts` at the repository root is the make.fun hand-in program: it copies
`game/` and `screenshots/` to the output directory and writes
`dossier.json`. Try it locally with `MAKEFUN_OUTPUT_DIR=out node main.ts`.

## Layout

- `game/src/scenes/` — one file per painted scene, each exporting its
  difference pool and paint function.
- `game/src/difference-sets.js` — the four levels: scene, differences, clock.
- `game/src/game-state.js` — rules: timer, scoring, combo, hints, win/lose.
- `game/src/panel-renderer.js` — panel painting, markers, magnifier lens.
- `game/src/hud.js` — header, HUD strip, footer, overlay cards.
- `game/src/input-controls.js` — mouse and keyboard play.
- `game/src/marker-effects.js` — rings, sparkles, wrong-click X, shake.
- `game/src/sound-effects.js` — synthesized WebAudio sound.
- `game/src/scene-kit.js` — shared painting helpers and the seeded RNG.

MIT licensed; see `LICENSE`.
