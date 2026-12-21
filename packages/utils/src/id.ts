/**
 * id.ts - Idempotency key generator. The backend uses it to ignore duplicate submits
 * (important when an offline order is retried after reconnecting).
 */
export const generateIdempotencyKey = (): string => crypto.randomUUID();
