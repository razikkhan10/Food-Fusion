import { describe, it, expect } from "vitest";
import { lastNDaysRange, todayRange } from "./date";

describe("date ranges", () => {
  const now = new Date(2026, 11, 21, 15, 30);
  it("today starts at midnight", () => {
    expect(todayRange(now).from.getHours()).toBe(0);
  });
  it("last 7 days covers 7 calendar days", () => {
    const { from } = lastNDaysRange(7, now);
    expect(from.getDate()).toBe(15);
  });
});
