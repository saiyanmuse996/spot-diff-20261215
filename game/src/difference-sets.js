// The eight painted worlds of Twin Harbor and the campaign that tours them.
// Every scene carries a pool of twelve hand-placed differences (96 in all);
// the campaign asks for 5, then 6, 7 ... up to all 12, while Endless,
// Blitz and Daily draw seeded subsets from the same pools, so no two
// rounds hide quite the same changes.

import { paintHarborScene, HARBOR_DIFFERENCES } from './scenes/harbor-scene.js';
import { paintAlpineScene, ALPINE_DIFFERENCES } from './scenes/alpine-scene.js';
import { paintForestScene, FOREST_DIFFERENCES } from './scenes/forest-scene.js';
import { paintOasisScene, OASIS_DIFFERENCES } from './scenes/oasis-scene.js';
import { paintMarketScene, MARKET_DIFFERENCES } from './scenes/market-scene.js';
import { paintRainforestScene, RAINFOREST_DIFFERENCES } from './scenes/rainforest-scene.js';
import { paintUnderseaScene, UNDERSEA_DIFFERENCES } from './scenes/undersea-scene.js';
import { paintObservatoryScene, OBSERVATORY_DIFFERENCES } from './scenes/observatory-scene.js';

export const SCENES = [
  {
    id: 'harbor', name: 'Harbor Dusk', subtitle: 'Five changes hide in the last light',
    paintScene: paintHarborScene, pool: HARBOR_DIFFERENCES,
  },
  {
    id: 'alpine', name: 'Alpine Village', subtitle: 'Six changes in the blue-hour snow',
    paintScene: paintAlpineScene, pool: ALPINE_DIFFERENCES,
  },
  {
    id: 'forest', name: 'Cabin Clearing', subtitle: 'Seven changes in the morning woods',
    paintScene: paintForestScene, pool: FOREST_DIFFERENCES,
  },
  {
    id: 'oasis', name: 'Desert Oasis', subtitle: 'Eight changes in the golden hour',
    paintScene: paintOasisScene, pool: OASIS_DIFFERENCES,
  },
  {
    id: 'market', name: 'Market Lane', subtitle: 'Nine changes among the stalls',
    paintScene: paintMarketScene, pool: MARKET_DIFFERENCES,
  },
  {
    id: 'rainforest', name: 'Rainforest Falls', subtitle: 'Ten changes in the mist',
    paintScene: paintRainforestScene, pool: RAINFOREST_DIFFERENCES,
  },
  {
    id: 'undersea', name: 'Undersea Reef', subtitle: 'Eleven changes in the blue',
    paintScene: paintUnderseaScene, pool: UNDERSEA_DIFFERENCES,
  },
  {
    id: 'observatory', name: 'Observatory Hill', subtitle: 'Twelve changes under a deep sky',
    paintScene: paintObservatoryScene, pool: OBSERVATORY_DIFFERENCES,
  },
];

export const TOTAL_DIFFERENCES = SCENES.reduce((sum, scene) => sum + scene.pool.length, 0);

/** The campaign: one picture per world, counts rising 5 to 12. */
export const LEVELS = SCENES.map((scene, i) => ({
  sceneId: scene.id,
  name: scene.name,
  subtitle: scene.subtitle,
  paintScene: scene.paintScene,
  differences: scene.pool.slice(0, 5 + i),
  timeLimitSeconds: 110 + i * 18,
}));
