import type { Theme } from "./theme";

export const CSS_VAR_PREFIX = "--gesso";

const toKebabCase = (value: string): string =>
  value.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

/**
 * Flattens a theme object into a CSS custom property map, e.g.
 * `{ color: { primary: "#2563eb" } }` -> `{ "--gesso-color-primary": "#2563eb" }`.
 */
export const themeToCssVariables = (theme: Theme): Record<string, string> => {
  const variables: Record<string, string> = {};

  const walk = (node: unknown, path: string[]): void => {
    if (node === null || typeof node !== "object") {
      variables[
        [CSS_VAR_PREFIX, ...path.map(toKebabCase)].join("-")
      ] = String(node);
      return;
    }
    for (const [key, value] of Object.entries(node as Record<string, unknown>)) {
      walk(value, [...path, key]);
    }
  };

  const { name, typography, ...tokenGroups } = theme;
  void name;
  // `typography`'s children (fontFamily, fontSize, ...) are flattened without
  // a leading "typography" segment, e.g. `--gesso-font-family-base`.
  walk(tokenGroups, []);
  walk(typography, []);

  return variables;
};

/** Renders the theme's CSS variables as a `:root { ... }` stylesheet string. */
export const themeToCssText = (theme: Theme, selector = ":root"): string => {
  const variables = themeToCssVariables(theme);
  const lines = Object.entries(variables).map(([key, value]) => `  ${key}: ${value};`);
  return `${selector} {\n${lines.join("\n")}\n}`;
};
