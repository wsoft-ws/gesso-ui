/** Inter Bold (Latin) + Noto Sans JP Bold (Japanese). Everything is weight 700. */
export const fontFamily = {
  sans: '"Inter","Noto Sans JP",system-ui,-apple-system,"Hiragino Sans",sans-serif',
  mono: 'ui-monospace,"SFMono-Regular",Menlo,Consolas,monospace',
} as const;

export const fontWeight = {
  bold: 700,
  regular: 400,
} as const;

export const fontSize = {
  micro: "11px",
  caption: "12px",
  small: "14px",
  body: "16px",
  lead: "20px",
  h6: "16px",
  h5: "18px",
  h4: "20px",
  h3: "24px",
  h2: "32px",
  h1: "48px",
  display: "64px",
  displayXl: "96px",
} as const;

export const lineHeight = {
  tight: 1.15,
  heading: 1.4,
  ui: 1.5,
  body: 1.8,
} as const;

export const letterSpacing = {
  display: "-0.02em",
  heading: "0.01em",
  body: "0.04em",
  ui: "0.04em",
  caption: "0.08em",
} as const;

export const measure = "40em";
export const paragraphGap = "1.5em";

export const typography = {
  fontFamily,
  fontWeight,
  fontSize,
  lineHeight,
  letterSpacing,
  measure,
  paragraphGap,
} as const;

export type FontFamily = typeof fontFamily;
export type FontFamilyToken = keyof FontFamily;
export type FontWeight = typeof fontWeight;
export type FontWeightToken = keyof FontWeight;
export type FontSize = typeof fontSize;
export type FontSizeToken = keyof FontSize;
export type LineHeight = typeof lineHeight;
export type LineHeightToken = keyof LineHeight;
export type LetterSpacing = typeof letterSpacing;
export type LetterSpacingToken = keyof LetterSpacing;
export type Typography = typeof typography;
