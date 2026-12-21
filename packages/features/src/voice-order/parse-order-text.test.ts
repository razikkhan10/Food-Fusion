import { describe, it, expect } from "vitest";
import { parseOrderText } from "./parse-order-text";

describe("parseOrderText", () => {
  it("parses Hinglish order", () => {
    expect(parseOrderText("2 paneer tikka aur 4 butter naan")).toEqual([
      { qty: 2, name: "paneer tikka" },
      { qty: 4, name: "butter naan" },
    ]);
  });
  it("defaults qty to 1", () => {
    expect(parseOrderText("masala dosa")).toEqual([{ qty: 1, name: "masala dosa" }]);
  });
  it("returns empty for empty text", () => expect(parseOrderText("")).toEqual([]));
});
