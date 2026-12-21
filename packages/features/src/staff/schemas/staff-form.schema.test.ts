import { describe, it, expect } from "vitest";
import { staffFormSchema } from "./staff-form.schema";

const ok = { fullName: "Ravi Kumar", mobile: "9876543210", role: "cashier", shift: "morning" };

describe("staffFormSchema", () => {
  it("accepts a valid staff member", () => expect(staffFormSchema.safeParse(ok).success).toBe(true));
  it("rejects a mobile not starting with 6-9", () => expect(staffFormSchema.safeParse({ ...ok, mobile: "1234567890" }).success).toBe(false));
  it("rejects unknown role", () => expect(staffFormSchema.safeParse({ ...ok, role: "owner" }).success).toBe(false));
});
