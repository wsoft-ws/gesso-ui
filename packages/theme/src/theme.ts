import { radius, spacing, typography } from "@gesso-ui/foundation";
import { lightSemanticColor } from "./semanticColor";

export const lightTheme = {
  name: "light",
  color: lightSemanticColor,
  spacing,
  radius,
  typography,
} as const;

export type Theme = typeof lightTheme;
