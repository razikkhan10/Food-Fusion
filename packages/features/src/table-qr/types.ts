/** types.ts - table-qr domain types. Replace the placeholder fields with the real backend contract. */
export interface TableQrRecord {
  id: string;
  tenantId: string;
  branchId: string;
  createdAt: string; // ISO date
  updatedAt: string;
}
