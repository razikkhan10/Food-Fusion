/** staff-form.schema.ts - Add Staff form. Frontend validation = quick feedback only; backend re-validates. */
import { z } from "zod";

export const staffFormSchema = z.object({
  fullName: z.string().min(2, "Enter the name"),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter a 10 digit mobile number"),
  role: z.enum(["cashier", "waiter", "chef", "inventory", "delivery", "receptionist"]),
  shift: z.enum(["morning", "evening", "night"]),
});

export type StaffFormInput = z.infer<typeof staffFormSchema>;
