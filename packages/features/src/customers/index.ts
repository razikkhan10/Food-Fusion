// Public entry of the "customers" domain. Apps import ONLY from here (@ff/features/customers).
// Purpose: Lookup by mobile, history, 1-click reorder.
export * from "./types";
export * from "./api/customers.api";
export * from "./schemas/customers.schema";
export * from "./hooks/useCustomers";
export * from "./components/CustomersPanel";
