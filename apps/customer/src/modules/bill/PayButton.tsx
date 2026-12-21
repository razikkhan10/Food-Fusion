"use client";
/**
 * PayButton.tsx - Razorpay checkout for the customer bill.
 * Flow: backend creates the Razorpay order -> we open checkout.js -> on success we send the result
 * to OUR backend, which VERIFIES the signature and marks the order paid (also via webhook).
 * NEVER trust this client handler for "paid", and never put the Razorpay SECRET in the frontend.
 */
import Script from "next/script";

interface RazorpayCtor {
  new (options: Record<string, unknown>): { open: () => void };
}

type Props = { order: { id: string; amountPaise: number }; tenantName: string };

export function PayButton({ order, tenantName }: Props) {
  const pay = () => {
    const Razorpay = (window as unknown as { Razorpay: RazorpayCtor }).Razorpay;
    const rzp = new Razorpay({
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      order_id: order.id, // created by the backend
      amount: order.amountPaise,
      currency: "INR",
      name: tenantName, // white-label: restaurant name, not "Food Fusion"
      handler: async (result: unknown) => {
        await fetch(`${process.env.NEXT_PUBLIC_API_URL}/payments/verify`, {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(result),
        });
      },
    });
    rzp.open();
  };

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <button onClick={pay} className="h-12 w-full rounded-md bg-brand text-white">
        Pay now
      </button>
    </>
  );
}
