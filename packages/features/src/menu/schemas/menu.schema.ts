/** menu.schema.ts - Zod schema: validates forms/API data and gives us the TS type. Server validates again. */
import { z } from "zod";

export const menuSchema = z.object({
  id: z.string().min(1),
  branchId: z.string().min(1),
});

export type MenuInput = z.infer<typeof menuSchema>;
