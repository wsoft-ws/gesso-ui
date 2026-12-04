import type { Preview, Decorator } from "@storybook/react";
import { darkSemanticColor, lightTheme, themeToFullCssText } from "@varnish-ui/theme";
import "../src/styles/index.css";

/**
 * Components only reference CSS custom properties (e.g. `var(--bg-canvas)`).
 * Consuming apps are responsible for injecting the theme's variables;
 * Storybook does it here so stories render with the real design tokens,
 * light on `:root` and dark under `[data-theme="dark"]`.
 */
const themeStyleTag = document.createElement("style");
themeStyleTag.innerHTML = themeToFullCssText(lightTheme, darkSemanticColor);
document.head.appendChild(themeStyleTag);

const withTheme: Decorator = (Story, context) => {
  document.documentElement.setAttribute("data-theme", context.globals.theme ?? "light");
  return Story();
};

const preview: Preview = {
  globalTypes: {
    theme: {
      name: "Theme",
      description: "Light or dark theme",
      toolbar: {
        icon: "mirror",
        items: ["light", "dark"],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "light",
  },
  decorators: [withTheme],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
