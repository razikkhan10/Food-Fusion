// Displays register totals, reservations and the selected order.
import { Button } from "@/components/Button";
import { useState } from "react";
import { Plus, Search, CalendarClock, ChevronDown, X } from "lucide-react";
import { label, tables } from "@/utils/orderModel";
import type { Data, Order, Booking } from "@/types/home";
import { ReservationCard } from "@/components/ReservationCard";
import { OrderDetails } from "@/components/OrderDetails";
export function OrderPanel({
  data,
  selected,
  choose,
  edit,
  remove,
  start,
  review,
  filter,
}: {
  data: Data;
  selected?: Order;
  choose: (id?: number) => void;
  edit: (b: Booking) => void;
  remove: (b: Booking) => void;
  start: () => void;
  review: (o: Order) => void;
  filter: (s: string) => void;
}) {
  const [q, search] = useState("");
  const active = data.orders.filter((o) => o.table).length;
  const results = data.orders.filter((o) =>
    (label(o) + " " + o.guest + " #" + o.id).toLowerCase().includes(q.toLowerCase().trim()),
  );
  return (
    <div className="h-full [scrollbar-width:none] overflow-y-auto overscroll-contain px-[1.5em] pt-[2em] pb-[8em] text-[clamp(13px,.88vw,17px)] group-data-[dine=true]/screen:text-[clamp(13px,.85vw,16px)]">
      <Button
        onClick={start}
        variant="primary"
        className="h-[3em]! w-full gap-[.9em] bg-[var(--cashier-primary)]! group-data-[dine=true]/screen:text-[clamp(13px,.9vw,16px)]"
      >
        <Plus size={18} />
        Create New Order
      </Button>
      <div className="bg-cashier-surface/35 mt-[1.5em] rounded-[1.1em] px-[1em] pt-[1.5em]">
        <label className="text-cashier-muted mx-[.5em] mb-[1em] flex h-[3em] items-center gap-[1em] rounded-full border border-white px-[1em]">
          <Search className="size-[1.4em] shrink-0" strokeWidth={1.5} />
          <input
            className="text-cashier-text placeholder:text-cashier-muted w-full min-w-0 py-2 text-[.86em] outline-none"
            aria-label="Search orders"
            placeholder="Table or Order status"
            value={selected ? label(selected) : q}
            onChange={(e) => {
              choose();
              search(e.target.value);
            }}
          />
          {(selected || q) && (
            <Button
              aria-label="Clear search"
              onClick={() => {
                choose();
                search("");
              }}
            >
              <X size={16} />
            </Button>
          )}
        </label>
        {selected ? (
          <div className="bg-cashier-surface mt-2 rounded-2xl p-4 shadow-md">
            <OrderDetails order={selected} />
            <Button className="mt-3 text-orange-800 underline" onClick={() => review(selected)}>
              Manage order
            </Button>
          </div>
        ) : q ? (
          <div className="py-3">
            {results.length
              ? results.map((o) => (
                  <Button
                    className="block w-full p-2 text-left"
                    key={o.id}
                    onClick={() => choose(o.id)}
                  >
                    {label(o)} · {o.guest}
                  </Button>
                ))
              : "No matching orders"}
          </div>
        ) : (
          [
            ["Active Tables", active, "bg-[#9ed523]"],
            ["Available Tables", tables.length - active, "bg-[#ffdc00]"],
            ["Reservations", data.bookings.length, "bg-[#dc123e] text-white"],
          ].map(([title, count, color]) => (
            <Button
              key={title}
              className="flex h-[3.65em] w-full items-center gap-[1em] border-b border-white px-[.75em] last:border-0"
              onClick={() => filter(String(title))}
            >
              <span
                className={
                  "grid size-[2.38em] place-items-center rounded-full font-medium shadow-md " +
                  color
                }
              >
                {count}
              </span>
              {title}
            </Button>
          ))
        )}
      </div>
      <Button
        onClick={() => edit({ id: 0, guest: "", phone: "", when: "", people: 2 })}
        className="bg-cashier-surface/30 hover:bg-cashier-surface/50 mt-[clamp(1em,4.9vh,3.2em)] mb-[1.5em] flex h-[3em] w-full items-center justify-center gap-2 rounded-full border border-white font-medium"
      >
        <Plus size={17} />
        Schedule New Order
      </Button>
      <details open className="group bg-cashier-surface/35 mb-20 rounded-[1em] px-[1em]">
        <summary className="flex h-[4em] cursor-pointer items-center gap-2 font-medium">
          <CalendarClock className="text-rose-500" size={17} />
          Scheduled Orders
          <ChevronDown className="ml-auto group-open:rotate-180" size={16} />
        </summary>
        {!data.bookings.length && <p className="py-3">No scheduled orders</p>}
        {data.bookings.map((b) => (
          <ReservationCard key={b.id} booking={b} onEdit={edit} onCancel={remove} />
        ))}
      </details>
    </div>
  );
}
