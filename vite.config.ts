import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Served from https://sahinmeric.github.io/alerta-landing/ — the repo name
// must be the base path or every asset 404s on Pages.
export default defineConfig({
  plugins: [react()],
  base: "/alerta-landing/",
});
