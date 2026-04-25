import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        // Makes abstracts available globally if needed (optional)
        // additionalData: `@use './styles/abstracts' as *;`
      },
    },
  },
});
