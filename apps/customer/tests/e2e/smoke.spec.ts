/**
 * smoke.spec.ts - Playwright smoke test for the customer app.
 * Extend with real flows (login, order, bill). Credentials come from env (E2E_PASSWORD), never hard-coded.
 */
import { test, expect } from "@playwright/test";

test("customer app responds", async ({ page }) => {
  const res = await page.goto("/invalid-session");
  expect(res?.status()).toBeLessThan(500);
});
