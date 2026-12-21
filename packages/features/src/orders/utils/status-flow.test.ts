import { describe, it, expect } from "vitest";
import { canTransition, isFinalStatus } from "./status-flow";

describe("order status flow", () => {
  it("allows preparing -> ready", () => expect(canTransition("preparing", "ready")).toBe(true));
  it("blocks skipping steps (new -> ready)", () => expect(canTransition("new", "ready")).toBe(false));
  it("blocks cancelling after ready", () => expect(canTransition("ready", "cancelled")).toBe(false));
  it("paid is final", () => expect(isFinalStatus("paid")).toBe(true));
});
