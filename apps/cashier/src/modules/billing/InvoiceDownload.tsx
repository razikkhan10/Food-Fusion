"use client";

import { useState, type ReactNode } from "react";
import { itemPrice, menu } from "../home/model";
import type { Order } from "../home/types/home.types";

export function InvoiceDownload({
  order,
  children,
  className,
  disabled = false,
}: {
  order: Order;
  children: ReactNode;
  className?: string;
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
        table: order.table,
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
      <button type="button" disabled={disabled || busy} className={className} onClick={download}>
        {busy ? "Generating PDF…" : children}
      </button>
      {error && (
        <p role="alert" className="basis-full text-sm text-red-700">
          PDF download failed. Try again.
        </p>
      )}
    </>
  );
}
