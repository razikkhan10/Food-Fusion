import { Button } from "@/components/Button";
import { InvoiceDownload } from "@/components/InvoiceDownload";
import type { Order } from "@/types/home";
import { label, menu, itemPrice, total } from "@/modules/orderModel";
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
