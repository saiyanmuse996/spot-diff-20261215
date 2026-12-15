// Fixed logical stage for Twin Harbor. The canvas letterboxes this 1280x800
// stage into any window, so every scene, marker and HUD element is designed
// once in these coordinates and stays readable when a screenshot shrinks.

export const STAGE_WIDTH = 1280;
export const STAGE_HEIGHT = 800;

export const HEADER_HEIGHT = 58;
export const HUD_TOP = 58;
export const HUD_HEIGHT = 66;

// The two picture panels. Scenes are painted in panel space (604x548) and
// blitted into these rectangles; difference coordinates live in panel space.
export const PANEL_WIDTH = 604;
export const PANEL_HEIGHT = 548;
export const PANEL_TOP = 140;
export const PANEL_LEFT_X = 24;
export const PANEL_RIGHT_X = 652;
export const PANEL_CORNER_RADIUS = 14;

export const FOOTER_TOP = 702;

export const INK = '#0b0e14';
export const INK_PANEL = '#12161f';
export const AMBER = '#ffb347';
export const AMBER_DEEP = '#e8862e';
export const CREAM = '#f5ead6';
export const MUTED = '#8b93a5';
export const FOUND_GREEN = '#3ddc84';
export const WRONG_RED = '#ff5252';

export const FONT_DISPLAY = 'Georgia, "Times New Roman", serif';
export const FONT_UI = '"Segoe UI", "Helvetica Neue", Arial, sans-serif';

/** Rectangle of panel 0 (original) or 1 (changed) in stage coordinates. */
export function panelRect(panelIndex) {
  return {
    x: panelIndex === 0 ? PANEL_LEFT_X : PANEL_RIGHT_X,
    y: PANEL_TOP,
    w: PANEL_WIDTH,
    h: PANEL_HEIGHT,
  };
}

/** Which panel a stage point falls in, and where inside it. Null outside. */
export function stagePointToPanel(x, y) {
  for (let i = 0; i < 2; i++) {
    const r = panelRect(i);
    if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) {
      return { panel: i, x: x - r.x, y: y - r.y };
    }
  }
  return null;
}
