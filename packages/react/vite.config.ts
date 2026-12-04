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
      name: "VarnishUiReact",
      fileName: (format) => (format === "cjs" ? "varnish-ui-react.cjs" : "varnish-ui-react.js"),
      formats: ["es", "cjs"],
    },
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime", "@varnish-ui/foundation", "@varnish-ui/theme"],
      output: {
        assetFileNames: "style.css",
      },
    },
    sourcemap: true,
    cssCodeSplit: false,
  },
});
