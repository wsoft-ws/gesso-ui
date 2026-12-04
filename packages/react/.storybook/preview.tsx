import type { Preview } from "@storybook/react";
import { lightTheme, themeToCssText } from "@gesso-ui/theme";

/**
 * Components only reference CSS custom properties (e.g. `var(--gesso-color-primary)`).
 * Consuming apps are responsible for injecting a theme's variables; Storybook does
 * it here so stories render with the real design tokens.
 */
const themeStyleTag = document.createElement("style");
themeStyleTag.innerHTML = themeToCssText(lightTheme);
document.head.appendChild(themeStyleTag);

const preview: Preview = {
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
