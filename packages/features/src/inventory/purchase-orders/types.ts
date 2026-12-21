/** types.ts - purchase-orders domain types. Replace the placeholder fields with the real backend contract. */
export interface PurchaseOrdersRecord {
  id: string;
  tenantId: string;
  branchId: string;
  createdAt: string; // ISO date
  updatedAt: string;
}
