import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      // Two pages: the portfolio (/) and the websites page (/work/).
      input: {
        main: "index.html",
        work: "work/index.html",
      },
    },
  },
});
