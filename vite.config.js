// Vite reads this file to know how to build and serve the project.
// Adding the Tailwind plugin here is what lets Tailwind's utility classes
// actually get generated and included in the CSS Vite ships to the browser.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
