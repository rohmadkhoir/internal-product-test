import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    port: 5173,
    open: false,
  },
  build: {
    rollupOptions: {
      output: {
        // Split heavy vendors into their own chunks (fix M5 — was 1 monolith).
        manualChunks: {
          recharts: ["recharts"],
          react: ["react", "react-dom", "react-router-dom"],
          forms: ["react-hook-form", "zod"],
          motion: ["motion"], // Magic UI animations (NumberTicker/BlurFade) isolated
        },
      },
    },
  },
});
