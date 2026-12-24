import { sentryVitePlugin } from "@sentry/vite-plugin";
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), sentryVitePlugin({
    org: "nigelmarshal",
    project: "javascript-react",
    // Without this every build and test run reports to Sentry
    telemetry: false
  })],

  build: {
    sourcemap: true
  },

  test: {
    environment: "jsdom",
    setupFiles: "./src/test-setup.js"
  }
})
