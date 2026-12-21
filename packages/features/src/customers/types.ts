/** types.ts - customers domain types. Replace the placeholder fields with the real backend contract. */
export interface CustomersRecord {
  id: string;
  tenantId: string;
  branchId: string;
  createdAt: string; // ISO date
  updatedAt: string;
}
