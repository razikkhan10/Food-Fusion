/** types.ts - permissions domain types. Replace the placeholder fields with the real backend contract. */
export interface PermissionsRecord {
  id: string;
  tenantId: string;
  branchId: string;
  createdAt: string; // ISO date
  updatedAt: string;
}
