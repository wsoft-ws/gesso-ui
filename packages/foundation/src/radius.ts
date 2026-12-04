export const radius = {
  none: "0px",
  sm: "4px",
  md: "8px",
  lg: "16px",
  full: "9999px",
} as const;

export type Radius = typeof radius;
export type RadiusToken = keyof Radius;
