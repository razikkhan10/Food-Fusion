/** types.ts - kot domain types. Replace the placeholder fields with the real backend contract. */
export interface KotRecord {
  id: string;
  tenantId: string;
  branchId: string;
  createdAt: string; // ISO date
  updatedAt: string;
}
