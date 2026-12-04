/** 4px base spacing scale. Keys are the multiplier (space[4] = 16px). */
export const spacing = {
  0: "0",
  1: "4px",
  2: "8px",
  3: "12px",
  4: "16px",
  5: "20px",
  6: "24px",
  8: "32px",
  10: "40px",
  12: "48px",
  16: "64px",
  24: "96px",
  32: "128px",
  48: "192px",
} as const;

export type Spacing = typeof spacing;
export type SpacingToken = keyof Spacing;

/** Layout constants: containers, grid, control heights. */
export const layout = {
  containerNarrow: "720px",
  containerMax: "1200px",
  containerWide: "1440px",
  gridColumns: 12,
  gutter: "24px",
  pageMargin: "clamp(24px, 5vw, 80px)",
  sectionGap: "clamp(64px, 10vw, 128px)",
  ratioGolden: 1.618,
  controlSm: "32px",
  controlMd: "44px",
  controlLg: "56px",
} as const;

export type Layout = typeof layout;

/** Documented breakpoints for media queries (not emitted as CSS custom properties). */
export const breakpoints = {
  sm: 640,
  md: 960,
  lg: 1280,
  xl: 1600,
} as const;

export type Breakpoints = typeof breakpoints;
