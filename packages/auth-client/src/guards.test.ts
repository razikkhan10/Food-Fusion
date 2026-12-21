import { describe, it, expect } from "vitest";
import { hasRole, requireRole } from "./guards";

describe("role guards", () => {
  it("allows matching role", () => expect(hasRole({ role: "cashier" }, "cashier")).toBe(true));
  it("blocks other role", () => expect(hasRole({ role: "waiter" }, "cashier")).toBe(false));
  it("blocks missing session", () => expect(hasRole(null, "cashier")).toBe(false));
  it("requireRole throws when forbidden", () => {
    expect(() => requireRole({ role: "waiter" }, ["cashier"])).toThrow("FORBIDDEN");
  });
});
