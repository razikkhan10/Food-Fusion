import type { Order } from "../types/home.types";
import { label, menu, total } from "../model";
export function OrderDetails({ order }: { order: Order }) {
  return (
    <div className="space-y-2 text-xs leading-5">
      <h3 className="text-sm font-semibold">{label(order)}</h3>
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
      {menu.map(([name, price], i) =>
        order.items[i] ? (
          <div key={name} className="flex justify-between">
            <span>
              {order.items[i]} × {name}
            </span>
            ₹{price * (order.items[i] ?? 0)}
          </div>
        ) : null,
      )}
      <p className="border-t border-stone-200 pt-2 font-semibold">
        {total(order.items) ? "Total ₹" + total(order.items) : "Table booked · No items yet"}
      </p>
    </div>
  );
}
