/** reservations.schema.ts - Zod schema: validates forms/API data and gives us the TS type. Server validates again. */
import { z } from "zod";

export const reservationsSchema = z.object({
  id: z.string().min(1),
  branchId: z.string().min(1),
});

export type ReservationsInput = z.infer<typeof reservationsSchema>;
