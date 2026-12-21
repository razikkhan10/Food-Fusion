import { describe, it, expect } from "vitest";
import { settlePaymentSchema } from "./payment.schema";

describe("settlePaymentSchema", () => {
  it("accepts split payment", () => {
    const r = settlePaymentSchema.safeParse({ orderId: "o1", parts: [{ mode: "cash", amountPaise: 20000 }, { mode: "upi", amountPaise: 32500 }] });
    expect(r.success).toBe(true);
  });
  it("rejects float amounts", () => {
    expect(settlePaymentSchema.safeParse({ orderId: "o1", parts: [{ mode: "cash", amountPaise: 10.5 }] }).success).toBe(false);
  });
});
