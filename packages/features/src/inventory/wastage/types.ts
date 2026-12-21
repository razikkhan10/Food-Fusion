/** types.ts - wastage domain types. Replace the placeholder fields with the real backend contract. */
export interface WastageRecord {
  id: string;
  tenantId: string;
  branchId: string;
  createdAt: string; // ISO date
  updatedAt: string;
}
