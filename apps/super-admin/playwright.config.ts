// playwright.config.ts - end-to-end tests for the super-admin app. Starts the dev server automatically.
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  use: { baseURL: "http://localhost:3001" },
  webServer: { command: "npm run dev", url: "http://localhost:3001", reuseExistingServer: true },
});
