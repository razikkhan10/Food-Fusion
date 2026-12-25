import { useState } from "react";
import { button, field, menu, tables, total } from "./model";
import { Modal } from "./components/Modal";
import type { Booking, Order } from "./types/home.types";

export function OrderForm({
  order,
  save,
  close,
}: {
  order: Order;
  save: (order: Order) => void;
  close: () => void;
}) {
  const [items, set] = useState(order.items);
  const [show, toggle] = useState(!order.table || !!total(items, order.itemDetails));
  return (
    <Modal title={order.table ? "Table " + order.table + " · Dine In" : order.mode} close={close}>
      <form
        className="space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          save({
            ...order,
            guest: String(f.get("guest")).trim(),
            phone: String(f.get("phone")),
            address: String(f.get("address") ?? "").trim(),
            items,
          });
        }}
      >
        <label className="block">
          Customer name
          <input
            className={field}
            defaultValue={order.guest}
            name="guest"
            required
            pattern=".*\S.*"
            maxLength={48}
          />
        </label>
        <label className="block">
          Phone {order.mode !== "Delivery" && "(optional)"}
          <input
            className={field}
            type="tel"
            pattern="[+]?[0-9 ]{7,18}"
            name="phone"
            defaultValue={order.phone}
            required={order.mode === "Delivery"}
          />
        </label>
        {order.mode === "Delivery" && (
          <label className="block">
            Delivery address
            <input
              className={field}
              required
              pattern=".*\S.*"
              name="address"
              defaultValue={order.address}
            />
          </label>
        )}
        <button
          type="button"
          className="flex w-full justify-between py-2 font-medium text-[#ab5f20]"
          onClick={() => toggle(!show)}
        >
          {show ? "Hide menu" : "Add menu items +"}
          <span>₹{total(items, order.itemDetails)}</span>
        </button>
        {show &&
          menu.map(([name, price], i) => (
            <div key={name} className="flex items-center gap-2 text-xs">
              <span className="mr-auto">
                {name} · ₹{price}
              </span>
              {[-1, 1].map((n) => (
                <button
                  key={n}
                  type="button"
                  className={"size-7 rounded-full bg-orange-50 " + (n < 0 ? "order-1" : "order-3")}
                  aria-label={(n < 0 ? "Remove " : "Add ") + name}
                  onClick={() =>
                    set(menu.map((_, j) => Math.max(0, (items[j] ?? 0) + (i === j ? n : 0))))
                  }
                >
                  {n < 0 ? "−" : "+"}
                </button>
              ))}
              <span className="order-2">{items[i] ?? 0}</span>
            </div>
          ))}
        <button
          className={button + " w-full"}
          disabled={!order.table && !total(items, order.itemDetails)}
        >
          {order.created ? "Save changes" : order.table ? "Book Table" : "Create Order"}
        </button>
      </form>
    </Modal>
  );
}
export function BookingForm({
  booking,
  save,
  close,
}: {
  booking: Booking;
  save: (b: Booking) => void;
  close: () => void;
}) {
  return (
    <Modal title={booking.id ? "Edit booking" : "Schedule New Order"} close={close}>
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          save({
            id: booking.id || Date.now(),
            guest: String(f.get("guest")).trim(),
            phone: String(f.get("phone")),
            when: String(f.get("when")),
            people: Number(f.get("people")),
            table: Number(f.get("table")) || undefined,
          });
        }}
      >
        <label className="block">
          Guest name
          <input
            className={field}
            required
            pattern=".*\S.*"
            maxLength={48}
            defaultValue={booking.guest}
            name="guest"
          />
        </label>
        <label className="block">
          Phone
          <input
            className={field}
            type="tel"
            pattern="[+]?[0-9 ]{7,18}"
            defaultValue={booking.phone}
            name="phone"
          />
        </label>
        <label className="block">
          Date & time
          <input
            className={field}
            type="datetime-local"
            name="when"
            defaultValue={booking.when}
            required
          />
        </label>
        <label className="block">
          Guests
          <input
            className={field}
            type="number"
            min={1}
            max={12}
            defaultValue={booking.people}
            name="people"
            required
          />
        </label>
        <label className="block">
          Assigned table (optional)
          <select className={field} name="table" defaultValue={booking.table ?? ""}>
            <option value="">Unassigned</option>
            {[...tables]
              .sort((a, b) => a.id - b.id)
              .map((table) => (
                <option key={table.id} value={table.id}>
                  Table {table.id} · {table.seats} seats
                </option>
              ))}
          </select>
        </label>
        <button className={button + " w-full"}>Save booking</button>
      </form>
    </Modal>
  );
}
