import { describe, it, expect } from "vitest";
import { generateIdempotencyKey } from "./id";

describe("generateIdempotencyKey", () => {
  it("returns a unique value each time", () => {
    expect(generateIdempotencyKey()).not.toBe(generateIdempotencyKey());
  });
});
