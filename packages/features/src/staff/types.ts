/** types.ts - staff domain types. Replace the placeholder fields with the real backend contract. */
export interface StaffRecord {
  id: string;
  tenantId: string;
  branchId: string;
  createdAt: string; // ISO date
  updatedAt: string;
}
