"use client";

// Formats order data for the shared receipt PDF generator.

import { Button, type ButtonProps } from "@/components/Button";

import { useState, type ReactNode } from "react";
import { itemPrice, menu } from "@/modules/orderModel";
import type { Order } from "@/types/home";

export function InvoiceDownload({
  order,
  children,
  className,
  variant = "outline",
  disabled = false,
}: {
  order: Order;
  children: ReactNode;
  className?: string;
  variant?: ButtonProps["variant"];
  disabled?: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  async function download() {
    setBusy(true);
    setError(false);
    try {
      const items = menu.flatMap(([name], index) => {
        const quantity = order.items[index] ?? 0;
        if (quantity <= 0) return [];
        return [
          {
            name,
            quantity,
            unitPrice: itemPrice(index, order.itemDetails),
            extras: order.itemDetails?.[index]?.extras.map((extra) => extra.name) ?? [],
          },
        ];
      });
      const { downloadReceiptPdf } = await import("@ff/features/billing/receipt");
      downloadReceiptPdf({
        orderNumber: order.id,
        date: new Date(order.created || Date.now()),
        customer: order.guest.trim(),
        table: order.mode === "Dine In" ? order.table : 0,
        service: order.mode,
        paymentStatus: order.created ? "Payment pending" : "Draft order | Payment pending",
        items,
      });
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Button
        variant={variant}
        type="button"
        disabled={disabled || busy}
        className={className}
        onClick={download}
      >
        {busy ? "Generating PDF…" : children}
      </Button>
      {error && (
        <p role="alert" className="basis-full text-sm text-red-700">
          PDF download failed. Try again.
        </p>
      )}
    </>
  );
}
