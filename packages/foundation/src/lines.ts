/** Line weights and the focus ring. 2px only ever appears as an emphasis state. */
export const lines = {
  width: "1px",
  widthStrong: "2px",
  focusWidth: "2px",
  focusOffset: "3px",
  shadowNone: "none",
} as const;

export type Lines = typeof lines;
export type LinesToken = keyof Lines;
