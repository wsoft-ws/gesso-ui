/** Lines, not surfaces: square corners everywhere except intrinsically round controls. */
export const radius = {
  none: "0",
  round: "999px",
} as const;

export type Radius = typeof radius;
export type RadiusToken = keyof Radius;
