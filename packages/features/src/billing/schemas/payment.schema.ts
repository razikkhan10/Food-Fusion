/** payment.schema.ts - validates a payment settlement (supports split payment across modes). */
import { z } from "zod";

export const paymentModeSchema = z.enum(["cash", "upi", "card", "wallet"]);

export const settlePaymentSchema = z.object({
  orderId: z.string().min(1),
  // Split payment: several parts whose sum must equal the bill total (checked again by the backend).
  parts: z.array(z.object({ mode: paymentModeSchema, amountPaise: z.number().int().positive() })).min(1),
});

export type SettlePaymentInput = z.infer<typeof settlePaymentSchema>;
