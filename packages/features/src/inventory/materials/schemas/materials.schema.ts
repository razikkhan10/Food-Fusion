/** materials.schema.ts - Zod schema: validates forms/API data and gives us the TS type. Server validates again. */
import { z } from "zod";

export const materialsSchema = z.object({
  id: z.string().min(1),
  branchId: z.string().min(1),
});

export type MaterialsInput = z.infer<typeof materialsSchema>;
