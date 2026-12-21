/** types.ts - profit-loss domain types. Replace the placeholder fields with the real backend contract. */
export interface ProfitLossRecord {
  id: string;
  tenantId: string;
  branchId: string;
  createdAt: string; // ISO date
  updatedAt: string;
}
