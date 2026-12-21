/** types.ts - stock-in domain types. Replace the placeholder fields with the real backend contract. */
export interface StockInRecord {
  id: string;
  tenantId: string;
  branchId: string;
  createdAt: string; // ISO date
  updatedAt: string;
}
