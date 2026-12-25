import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],

  build: {
    sourcemap: true
  },

  test: {
    environment: "jsdom",
    setupFiles: "./src/test-setup.js"
  }
})
