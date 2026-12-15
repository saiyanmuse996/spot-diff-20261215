# Twin Harbor — 12 Painted Worlds, 144 Hidden Changes, 4 Modes

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/saiyanmuse996/spot-diff-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/saiyanmuse996/spot-diff-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A spot-the-difference game about two pictures that are almost — but not
quite — the same.

**Twelve hand-painted-by-code worlds, 144 hidden changes, four modes.**
Each world is shown twice side by side and carries a pool of twelve
hand-placed differences: a fishing harbor at dusk, an alpine village in
blue-hour snow, a cabin clearing at dawn, a desert oasis at golden hour,
a market lane in late-afternoon light, a rainforest waterfall in the
mist, an undersea reef in the blue, a hilltop observatory under a deep
night sky, a sakura shrine in falling blossom, an autumn maple town, an
aurora ice camp under polar lights, and a hot-air balloon valley at
sunrise. Every scene is drawn procedurally on canvas (no image files),
seeded so both panels match exactly except for the differences: a gull
that flew off, a cable car that never arrived, a camel saddle changed,
a treasure chest shut, a clock showing a different hour, a crane gone
from the dawn, a weathervane missing, a campfire gone out, a rainbow
faded over the balloons.

## Modes

- **Campaign** — tour all twelve worlds in order, 5 changes in the harbor
  rising to all 12 from the observatory onward (116 changes in one run).
- **Endless** — a random world every round with a seeded set of changes
  drawn from its pool of twelve; rounds grow from 7 to 12 changes and
  never repeat the same picture twice in a row of seeds.
- **Blitz** — 60-second rounds, one hint, a wrong click costs 8 seconds.
  Each cleared round is faster and hides more changes.
- **Daily** — one date-seeded picture with 10 changes, the same for
  everyone today, a different world tomorrow.

## How to play

- Click a difference in **either** picture. Found differences get a
  glowing ring and check on both panels, sparkles and a score floater,
  and the big counter shows how many remain.
- A wrong click costs time (5 seconds, 8 in Blitz) and breaks your
  combo. Quick consecutive finds build a streak bonus, shown live in
  the header.
- Hints (H key or the HINT button) pulse a ring around one hidden
  change, at a cost of 150 points each.
- Hovering shows a magnifier lens. Clearing a picture banks a time
  bonus and earns up to three stars.

### Controls

| Input | Action |
| --- | --- |
| Mouse click | Mark a difference in either picture, or pick a mode card |
| 1 / 2 / 3 / 4 | Campaign / Endless / Blitz / Daily from the menu |
| Arrow keys | Move the crosshair (mirrored on the other picture) |
| Enter / Space | Mark with the crosshair, or advance overlays |
| H | Hint |
| P | Pause |
| R | Restart the picture |
| N | Next picture or round after a clear |
| Esc | Back to the mode menu |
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

- `game/src/scenes/` — one file per painted world (harbor, alpine, forest,
  oasis, market, rainforest, undersea, observatory, shrine, maple, aurora,
  balloon), each exporting its twelve-difference pool and paint function.
- `game/src/difference-sets.js` — the twelve worlds, their pools, and the
  twelve campaign levels (5 to 12 changes, 116 in one run).
- `game/src/game-state.js` — rules: the four modes, seeded round and daily
  generation, timer, scoring, combo, hints, win/lose.
- `game/src/panel-renderer.js` — panel painting, markers, magnifier lens,
  picture transitions and ambient motes.
- `game/src/hud.js` — header, HUD strip, footer, the mode menu with live
  painted world thumbnails, and overlay cards.
- `game/src/input-controls.js` — mouse and keyboard play, menu picking.
- `game/src/marker-effects.js` — rings, sparkles, wrong-click X, shake.
- `game/src/sound-effects.js` — synthesized WebAudio sound.
- `game/src/scene-kit.js` — shared painting helpers and the seeded RNG.

MIT licensed; see `LICENSE`.
