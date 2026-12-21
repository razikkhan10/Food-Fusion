import { describe, it, expect } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  it("later tailwind class wins", () => expect(cn("p-2", "p-4")).toBe("p-4"));
  it("ignores falsy values", () => expect(cn("a", false && "b", undefined, "c")).toBe("a c"));
});
