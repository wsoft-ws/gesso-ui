/** Motion: no bounce, no spring, no parallax. Honors prefers-reduced-motion. */
export const duration = {
  fast: "120ms",
  base: "200ms",
  slow: "320ms",
} as const;

export const easing = {
  standard: "cubic-bezier(.2,0,0,1)",
  exit: "cubic-bezier(.4,0,1,1)",
} as const;

export const zIndex = {
  base: 0,
  sticky: 100,
  overlay: 1000,
  modal: 1100,
  toast: 1200,
  tooltip: 1300,
} as const;

export const motion = { duration, easing, zIndex } as const;

export type Duration = typeof duration;
export type Easing = typeof easing;
export type ZIndex = typeof zIndex;
export type Motion = typeof motion;
