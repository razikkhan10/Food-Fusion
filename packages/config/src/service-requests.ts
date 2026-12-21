/** service-requests.ts - the 7 "service bell" buttons a customer can press from the QR app. */
export const SERVICE_REQUESTS = [
  { key: "call_waiter", label: "Call Waiter" },
  { key: "water", label: "Water" },
  { key: "extra_plate", label: "Extra Plate" },
  { key: "cutlery", label: "Cutlery" },
  { key: "clean_table", label: "Clean Table" },
  { key: "request_bill", label: "Request Bill" },
  { key: "other", label: "Other" },
] as const;

export type ServiceRequestKey = (typeof SERVICE_REQUESTS)[number]["key"];
