import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/bms-assignment/",
  plugins: [react()],
  build: { outDir: "build" },
});
