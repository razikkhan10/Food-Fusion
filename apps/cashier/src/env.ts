/**
 * env.ts - validate environment variables with Zod at startup, so a wrong config fails fast
 * with a clear message instead of a mysterious runtime bug.
 * NOTE: server-only values (JWT_SECRET) must never be read in client components.
 */
import { z } from "zod";

const schema = z.object({
  NEXT_PUBLIC_API_URL: z.string().url(),
  NEXT_PUBLIC_SOCKET_URL: z.string().url(),
  JWT_SECRET: z.string().min(32),
});

export const env = schema.parse(process.env);
