/** create-order.schema.ts - payload to create an order (Cashier POS, Waiter, Customer QR). */
import { z } from "zod";

export const orderItemSchema = z.object({
  dishId: z.string(),
  qty: z.number().int().positive(),
  size: z.enum(["half", "full", "regular", "large"]).optional(),
  notes: z.string().max(200).optional(), // "Less Spicy"
});

export const createOrderSchema = z.object({
  tableId: z.string(),
  orderType: z.enum(["dine_in", "takeaway", "delivery", "counter"]),
  items: z.array(orderItemSchema).min(1),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
