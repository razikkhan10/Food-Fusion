"use client";

// Shared cart, order details and receipt download.
import { Button, type ButtonProps } from "@/components/ui/Controls";
import { Minus, Plus, Pencil } from "lucide-react";
import { itemPrice, menu, total, label } from "@/modules/orderModel";
import type { Order } from "@/types/home";
import { rupees } from "@/utils/format";
import { useState, type ReactNode } from "react";

// Reuses quantity controls and renders the order draft or compact cart.

// Use the same plus and minus controls in the menu, search results and order review.
export function Quantity({
  index,
  count,
  name,
  change,
}: {
  index: number;
  count: number;
  name: string;
  change: (index: number, delta: number) => void;
}) {
  return (
    <span className="bg-cashier-warm inline-flex shrink-0 items-center gap-1 rounded-sm p-0.5 text-[clamp(12px,.8vw,14px)]">
      <Button
        type="button"
        aria-label={`Decrease ${name}`}
        onClick={() => change(index, -1)}
        className="bg-cashier-surface grid size-[clamp(26px,1.7vw,32px)] place-items-center rounded-sm"
      >
        <Minus size={12} />
      </Button>
      <span className="min-w-4 text-center tabular-nums">{count}</span>
      <Button
        type="button"
        aria-label={`Increase ${name}`}
        onClick={() => change(index, 1)}
        className="bg-cashier-surface grid size-[clamp(26px,1.7vw,32px)] place-items-center rounded-sm"
      >
        <Plus size={12} />
      </Button>
    </span>
  );
}

// Render the same cart as a full order table or a compact panel using parent callbacks.
export function OrderCart({
  order,
  change,
  editItem,
  compact = false,
  summary = true,
}: {
  order: Order;
  change: (index: number, delta: number) => void;
  editItem: (index: number) => void;
  compact?: boolean;
  summary?: boolean;
}) {
  const items = menu.flatMap(([name], index) => {
    const count = order.items[index] ?? 0;
    return count > 0 ? [{ index, name, count, details: order.itemDetails?.[index] }] : [];
  });

  if (compact)
    return (
      <div className="divide-y divide-stone-200">
        {items.length === 0 && <p className="text-cashier-muted py-4">No items added yet.</p>}
        {items.map(({ index, name, count, details }, position) => (
          <div key={index} className="py-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span>
                {position + 1}. {name}
              </span>
              <Quantity {...{ index, count, name, change }} />
            </div>
            <div className="mt-1.5 flex items-center justify-between gap-2">
              <Button
                type="button"
                onClick={() => editItem(index)}
                aria-label={`Edit ${name} notes`}
                className="text-cashier-muted flex min-w-0 items-center gap-2 text-left text-[clamp(12px,.78vw,14px)]"
              >
                <Pencil size={13} className="shrink-0 text-[#6859cd]" />
                <span className="line-clamp-2">
                  {details?.notes ? `Notes: ${details.notes}` : "Notes / Add Ons"}
                </span>
              </Button>
              <span className="shrink-0 font-medium">
                {rupees(itemPrice(index, order.itemDetails) * count)}
              </span>
            </div>
          </div>
        ))}
        {summary && (
          <div className="flex justify-between gap-2 py-3 font-semibold">
            <span>Subtotal ({items.length} items)</span>
            <span>{rupees(total(order.items, order.itemDetails))}</span>
          </div>
        )}
      </div>
    );

  return (
    <div className="border-cashier-border bg-cashier-surface min-h-[clamp(108px,11vh,155px)] overflow-x-auto rounded-[18px] border">
      <table className="w-full min-w-[440px] border-collapse text-left text-[clamp(12px,.84vw,15px)]">
        <thead className="bg-cashier-warm">
          <tr>
            {["S.No.", "Item’s Name", "Notes/Add Ons", "Quantity", "Price", "Amount"].map(
              (label) => (
                <th key={label} scope="col" className="px-2.5 py-2 font-medium xl:px-3.5">
                  {label}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {items.map(({ index, name, count, details }, position) => (
            <tr className="border-cashier-border border-b" key={index}>
              <td className="px-2.5 py-1.5 xl:px-3.5">{position + 1}</td>
              <td className="px-2.5 py-1.5 xl:px-3.5">{name}</td>
              <td className="px-2.5 py-1.5 xl:px-3.5">
                <Button
                  type="button"
                  onClick={() => editItem(index)}
                  aria-label={`Edit ${name} notes`}
                  className="text-cashier-muted text-left hover:text-[#6859cd]"
                >
                  {[...(details?.extras.map((extra) => extra.name) ?? []), details?.notes]
                    .filter(Boolean)
                    .join(", ") || "Add notes"}
                </Button>
              </td>
              <td className="px-2.5 py-1.5 xl:px-3.5">
                <Quantity {...{ index, count, name, change }} />
              </td>
              <td className="px-2.5 py-1.5 whitespace-nowrap xl:px-3.5">
                {rupees(itemPrice(index, order.itemDetails))}
              </td>
              <td className="px-2.5 py-1.5 whitespace-nowrap xl:px-3.5">
                {rupees(itemPrice(index, order.itemDetails) * count)}
              </td>
            </tr>
          ))}
        </tbody>
        {items.length > 0 && (
          <tfoot>
            <tr>
              <th colSpan={5} scope="row" className="px-2.5 py-2 text-right font-medium">
                Total
              </th>
              <td className="px-2.5 py-2 font-semibold whitespace-nowrap xl:px-3.5">
                {rupees(total(order.items, order.itemDetails))}
              </td>
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}

// Shows a saved order and offers its receipt as a PDF.

// Show the saved order's customer, fulfilment, items and invoice action.
export function OrderDetails({ order, onOpen }: { order: Order; onOpen?: () => void }) {
  return (
    <div className="space-y-2 text-xs leading-5">
      <h3 className="text-sm font-semibold">
        {onOpen ? (
          <Button type="button" onClick={onOpen}>
            {label(order)}
          </Button>
        ) : (
          label(order)
        )}
      </h3>
      <p>
        {order.guest} {order.phone}
      </p>
      {order.address && <p>{order.address}</p>}
      {order.schedule && (
        <div>
          <p>
            {order.mode === "Dine In"
              ? "Reservation"
              : order.mode === "Delivery"
                ? "Delivery"
                : "Pick up"}{" "}
            on{" "}
            {new Date(order.schedule.when).toLocaleString("en-IN", {
              dateStyle: "medium",
              timeStyle: "short",
            })}
          </p>
          {order.schedule.people && <p>Party size · {order.schedule.people} guests</p>}
          {order.schedule.payment && (
            <p>
              Payment method ·{" "}
              {order.schedule.payment === "Cash" && order.mode === "Delivery"
                ? "Cash on Delivery"
                : order.schedule.payment}
            </p>
          )}
        </div>
      )}
      <p>
        Order No. #{order.id} ·{" "}
        {new Date(order.created).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </p>
      {menu.map(([name], i) =>
        order.items[i] ? (
          <div key={name} className="flex justify-between">
            <span>
              {order.items[i]} × {name}
            </span>
            ₹{itemPrice(i, order.itemDetails) * (order.items[i] ?? 0)}
          </div>
        ) : null,
      )}
      <p className="border-cashier-border border-t pt-2 font-semibold">
        {total(order.items, order.itemDetails)
          ? "Total ₹" + total(order.items, order.itemDetails)
          : "Table booked · No items yet"}
      </p>
      {order.items.some((count) => count > 0) && (
        <InvoiceDownload
          order={order}
          className="min-h-9 rounded-full border border-[var(--cashier-primary)] px-3 text-[var(--cashier-primary-ink)]"
        >
          Download Invoice PDF
        </InvoiceDownload>
      )}
    </div>
  );
}

// Formats order data for the shared receipt PDF generator.

// Only enable the receipt action for a numbered order and load the PDF renderer on demand.
export function InvoiceDownload({
  order,
  children,
  className,
  size,
  variant = "outline",
  disabled = false,
}: {
  order: Order;
  children: ReactNode;
  className?: string;
  size?: ButtonProps["size"];
  variant?: ButtonProps["variant"];
  disabled?: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  // Convert cart quantities and extras to receipt rows and report any PDF error to the cashier.
  async function download() {
    if (!order.id) return;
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
        paymentStatus: "Payment pending",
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
        size={size}
        type="button"
        disabled={!order.id || !order.items.some((quantity) => quantity > 0) || disabled || busy}
        title={!order.id ? "Submit the order before generating an invoice" : undefined}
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
