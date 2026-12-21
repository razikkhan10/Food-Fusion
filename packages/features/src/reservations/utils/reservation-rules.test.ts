import { describe, it, expect } from "vitest";
import { getReminderStage, hasDoubleBooking } from "./reservation-rules";

const H = 3_600_000;
const t0 = Date.UTC(2026, 11, 21, 19, 0);

describe("hasDoubleBooking", () => {
  const existing = [{ tableId: "T1", startAt: t0 }];
  it("detects overlap on the same table", () => {
    expect(hasDoubleBooking(existing, { tableId: "T1", startAt: t0 + H })).toBe(true);
  });
  it("allows a different table", () => {
    expect(hasDoubleBooking(existing, { tableId: "T2", startAt: t0 })).toBe(false);
  });
  it("allows a slot after the 90 min window", () => {
    expect(hasDoubleBooking(existing, { tableId: "T1", startAt: t0 + 2 * H })).toBe(false);
  });
});

describe("getReminderStage", () => {
  it("2h stage", () => expect(getReminderStage(t0 - 2 * H, t0)).toBe("2h"));
  it("30m stage", () => expect(getReminderStage(t0 - 20 * 60_000, t0)).toBe("30m"));
  it("none when far away or past", () => {
    expect(getReminderStage(t0 - 5 * H, t0)).toBeNull();
    expect(getReminderStage(t0 + H, t0)).toBeNull();
  });
});
