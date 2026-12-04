import { layout, lines, motion, radius, spacing, typography } from "@varnish-ui/foundation";
import { darkSemanticColor, lightSemanticColor } from "./semanticColor";

export const lightTheme = {
  name: "light",
  color: lightSemanticColor,
  spacing,
  layout,
  radius,
  typography,
  lines,
  motion,
} as const;

export const darkTheme = {
  ...lightTheme,
  name: "dark",
  color: darkSemanticColor,
} as const;

export type Theme = typeof lightTheme;
