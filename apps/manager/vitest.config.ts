// vitest.config.ts - unit/component tests for this app (e2e lives in tests/e2e with Playwright).
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: { environment: "jsdom", include: ["src/**/*.test.{ts,tsx}"] },
});
