import { describe, it, expect } from "vitest";
import { splitEqually } from "./split-bill";

describe("splitEqually", () => {
  it("splits evenly", () => expect(splitEqually(30000, 3)).toEqual([10000, 10000, 10000]));
  it("distributes remainder and keeps the sum", () => {
    const parts = splitEqually(10001, 3);
    expect(parts).toEqual([3334, 3334, 3333]);
    expect(parts.reduce((a, b) => a + b, 0)).toBe(10001);
  });
  it("rejects zero people", () => expect(() => splitEqually(100, 0)).toThrow());
});
