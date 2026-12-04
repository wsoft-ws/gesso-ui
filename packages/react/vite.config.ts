import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";

export default defineConfig({
  plugins: [
    react(),
    dts({
      include: ["src"],
      exclude: ["src/**/*.stories.tsx"],
    }),
  ],
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "src/index.ts"),
      name: "GessoUiReact",
      fileName: (format) => (format === "cjs" ? "gesso-ui-react.cjs" : "gesso-ui-react.js"),
      formats: ["es", "cjs"],
    },
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime", "@gesso-ui/foundation", "@gesso-ui/theme"],
      output: {
        assetFileNames: "style.css",
      },
    },
    sourcemap: true,
    cssCodeSplit: false,
  },
});
