/** types.ts - reports domain types. Replace the placeholder fields with the real backend contract. */
export interface ReportsRecord {
  id: string;
  tenantId: string;
  branchId: string;
  createdAt: string; // ISO date
  updatedAt: string;
}
