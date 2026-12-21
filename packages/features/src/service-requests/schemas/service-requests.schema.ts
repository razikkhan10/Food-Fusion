/** service-requests.schema.ts - Zod schema: validates forms/API data and gives us the TS type. Server validates again. */
import { z } from "zod";

export const serviceRequestsSchema = z.object({
  id: z.string().min(1),
  branchId: z.string().min(1),
});

export type ServiceRequestsInput = z.infer<typeof serviceRequestsSchema>;
