import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/app/" : "/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "react-map-gl": "react-map-gl/dist/esm/index.js",
    },
  },
  build: {
    outDir: "../public/app",
    emptyOutDir: true,
  },
}));
