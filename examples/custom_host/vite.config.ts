import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    // One React for the host, the home's renderer and adk-ui's renderers.
    dedupe: ["react", "react-dom", "recharts", "three"],
  },
});
