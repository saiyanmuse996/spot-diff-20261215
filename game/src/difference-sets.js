// The twelve painted worlds of Twin Harbor and the campaign that tours them.
// Every scene carries a pool of twelve hand-placed differences (144 in all);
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
import { paintShrineScene, SHRINE_DIFFERENCES } from './scenes/shrine-scene.js';
import { paintMapleScene, MAPLE_DIFFERENCES } from './scenes/maple-scene.js';
import { paintAuroraScene, AURORA_DIFFERENCES } from './scenes/aurora-scene.js';
import { paintBalloonScene, BALLOON_DIFFERENCES } from './scenes/balloon-scene.js';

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
  {
    id: 'shrine', name: 'Sakura Shrine', subtitle: 'Twelve changes in the falling blossom',
    paintScene: paintShrineScene, pool: SHRINE_DIFFERENCES,
  },
  {
    id: 'maple', name: 'Maple Town', subtitle: 'Twelve changes in the autumn leaves',
    paintScene: paintMapleScene, pool: MAPLE_DIFFERENCES,
  },
  {
    id: 'aurora', name: 'Aurora Camp', subtitle: 'Twelve changes under the polar lights',
    paintScene: paintAuroraScene, pool: AURORA_DIFFERENCES,
  },
  {
    id: 'balloon', name: 'Balloon Valley', subtitle: 'Twelve changes at sunrise',
    paintScene: paintBalloonScene, pool: BALLOON_DIFFERENCES,
  },
];

export const TOTAL_DIFFERENCES = SCENES.reduce((sum, scene) => sum + scene.pool.length, 0);

/** The campaign: one picture per world, counts rising 5 to 12 then holding
 * at 12 for the last five worlds (116 changes in one run). */
export const LEVELS = SCENES.map((scene, i) => ({
  sceneId: scene.id,
  name: scene.name,
  subtitle: scene.subtitle,
  paintScene: scene.paintScene,
  differences: scene.pool.slice(0, Math.min(12, 5 + i)),
  timeLimitSeconds: 110 + Math.min(i, 7) * 18 + Math.max(0, i - 7) * 10,
}));
