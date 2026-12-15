// The four levels of Twin Harbor: which scene, which of its differences are
// in play, and how long the player gets. Counts rise 5, 7, 9, 12 while the
// scenes themselves get busier, so later pictures hide their changes deeper.

import { paintHarborScene, HARBOR_DIFFERENCES } from './scenes/harbor-scene.js';
import { paintForestScene, FOREST_DIFFERENCES } from './scenes/forest-scene.js';
import { paintMarketScene, MARKET_DIFFERENCES } from './scenes/market-scene.js';
import { paintObservatoryScene, OBSERVATORY_DIFFERENCES } from './scenes/observatory-scene.js';

function pickDifferences(pool, ids) {
  return ids.map((id) => {
    const found = pool.find((d) => d.id === id);
    if (!found) throw new Error(`unknown difference ${id}`);
    return found;
  });
}

export const LEVELS = [
  {
    name: 'Harbor Dusk',
    subtitle: 'Five changes hide in the last light',
    paintScene: paintHarborScene,
    differences: pickDifferences(HARBOR_DIFFERENCES, [
      'gull-gone', 'lantern-dark', 'sail-stripe', 'sign-number', 'buoy-colour',
    ]),
    timeLimitSeconds: 120,
  },
  {
    name: 'Cabin Clearing',
    subtitle: 'Seven changes in the morning woods',
    paintScene: paintForestScene,
    differences: pickDifferences(FOREST_DIFFERENCES, [
      'owl-gone', 'cabin-window-dark', 'smoke-gone', 'deer-gone',
      'door-lantern-dark', 'duck-gone', 'shirt-colour',
    ]),
    timeLimitSeconds: 150,
  },
  {
    name: 'Market Lane',
    subtitle: 'Nine changes among the stalls',
    paintScene: paintMarketScene,
    differences: pickDifferences(MARKET_DIFFERENCES, [
      'clock-time', 'tower-flag-gone', 'tea-price', 'awning-stripe',
      'oranges-gone', 'market-cat-gone', 'string-lantern-dark',
      'bunting-flag-gone', 'upper-window-dark',
    ]),
    timeLimitSeconds: 180,
  },
  {
    name: 'Observatory Hill',
    subtitle: 'Twelve changes under a deep sky',
    paintScene: paintObservatoryScene,
    differences: pickDifferences(OBSERVATORY_DIFFERENCES, [
      'moon-phase', 'shooting-star-gone', 'constellation-star', 'planet-ring-gone',
      'satellite-gone', 'telescope-angle', 'observatory-window-dark', 'campfire-out',
      'tent-stripe', 'path-lamp-dark', 'sign-word', 'pine-gone',
    ]),
    timeLimitSeconds: 240,
  },
];
