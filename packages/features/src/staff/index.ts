// Public entry of the "staff" domain. Apps import ONLY from here (@ff/features/staff).
// Purpose: Staff form, auto Role ID display.
export * from "./types";
export * from "./api/staff.api";
export * from "./schemas/staff.schema";
export * from "./hooks/useStaff";
export * from "./components/StaffPanel";
export * from "./utils/role-id";
export * from "./schemas/staff-form.schema";
export * from "./components/StaffForm";
