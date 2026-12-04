import { colorPrimitives } from "@gesso-ui/foundation";

/**
 * Semantic color tokens. Components should reference these names
 * (e.g. "primary", "textPrimary") rather than raw palette steps
 * (e.g. "blue.600"), so the mapping can change without touching components.
 */
export const lightSemanticColor = {
  background: colorPrimitives.white,
  surface: colorPrimitives.gray[50],
  border: colorPrimitives.gray[200],
  textPrimary: colorPrimitives.gray[900],
  textSecondary: colorPrimitives.gray[600],
  textOnPrimary: colorPrimitives.white,
  primary: colorPrimitives.blue[600],
  primaryHover: colorPrimitives.blue[700],
  primaryActive: colorPrimitives.blue[800],
  danger: colorPrimitives.red[600],
  dangerHover: colorPrimitives.red[700],
  success: colorPrimitives.green[600],
  disabledBackground: colorPrimitives.gray[200],
  disabledText: colorPrimitives.gray[400],
} as const;

export type SemanticColor = typeof lightSemanticColor;
export type SemanticColorToken = keyof SemanticColor;
