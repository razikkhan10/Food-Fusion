import { describe, it, expect } from "vitest";
import { isValidRoleId, roleFromRoleId } from "./role-id";

describe("role id", () => {
  it("accepts FF-RYL-CSH01", () => expect(isValidRoleId("FF-RYL-CSH01")).toBe(true));
  it("rejects bad formats", () => {
    expect(isValidRoleId("ff-ryl-csh01")).toBe(false);
    expect(isValidRoleId("FF-RYL-CSH")).toBe(false);
  });
  it("maps CSH to cashier", () => expect(roleFromRoleId("FF-RYL-CSH01")).toBe("cashier"));
  it("unknown code -> null", () => expect(roleFromRoleId("FF-RYL-XXX01")).toBeNull());
});
