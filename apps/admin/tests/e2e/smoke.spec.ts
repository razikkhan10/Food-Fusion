/**
 * smoke.spec.ts - Playwright smoke test for the admin app.
 * Extend with real flows (login, order, bill). Credentials come from env (E2E_PASSWORD), never hard-coded.
 */
import { test, expect } from "@playwright/test";

test("admin app responds", async ({ page }) => {
  const res = await page.goto("/login");
  expect(res?.status()).toBeLessThan(500);
});
