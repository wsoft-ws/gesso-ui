export const fontFamily = {
  base: "'Hiragino Sans', 'Inter', system-ui, -apple-system, sans-serif",
  mono: "'SF Mono', 'Menlo', monospace",
} as const;

export const fontSize = {
  xs: "12px",
  sm: "14px",
  md: "16px",
  lg: "20px",
  xl: "24px",
  "2xl": "32px",
} as const;

export const fontWeight = {
  regular: 400,
  medium: 500,
  bold: 700,
} as const;

export const lineHeight = {
  tight: 1.2,
  normal: 1.5,
  loose: 1.8,
} as const;

export const typography = {
  fontFamily,
  fontSize,
  fontWeight,
  lineHeight,
} as const;

export type FontFamily = typeof fontFamily;
export type FontFamilyToken = keyof FontFamily;
export type FontSize = typeof fontSize;
export type FontSizeToken = keyof FontSize;
export type FontWeight = typeof fontWeight;
export type FontWeightToken = keyof FontWeight;
export type LineHeight = typeof lineHeight;
export type LineHeightToken = keyof LineHeight;
export type Typography = typeof typography;
