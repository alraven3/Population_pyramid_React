export const BAR_HEIGHT = 20;
export const BAR_WIDTH = 380;
export const CENTER_OFFSET = 20;
export const AGE_BRACKET_COUNT = 21;
export const CHART_HEIGHT = AGE_BRACKET_COUNT * BAR_HEIGHT;

// The SVG's internal coordinate system. The rendered size is controlled
// entirely by CSS (width: 100%) + viewBox, so these never change — the
// browser scales everything (bars, axes, text) proportionally.
export const VIEWBOX_WIDTH = 1200;
export const VIEWBOX_HEIGHT = 520;

// Below this measured container width (real px, from ResizeObserver) we
// switch to "compact" mode: fewer axis ticks and thinned-out age labels.
export const COMPACT_BREAKPOINT = 640;
