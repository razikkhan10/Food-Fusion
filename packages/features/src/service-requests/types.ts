/** types.ts - service-requests domain types. Replace the placeholder fields with the real backend contract. */
export interface ServiceRequestsRecord {
  id: string;
  tenantId: string;
  branchId: string;
  createdAt: string; // ISO date
  updatedAt: string;
}
