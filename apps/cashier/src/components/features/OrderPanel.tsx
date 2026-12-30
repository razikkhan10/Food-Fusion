// Order panel, totals and scheduled booking cards.
import { Card } from "@/components/ui/Surfaces";
import { Button, Input } from "@/components/ui/Controls";
import { useState } from "react";
import { Plus, Search, CalendarClock, ChevronDown, X, Pencil, Phone, Trash2 } from "lucide-react";
import { getTableCards, isUpcomingBooking, label } from "@/modules/orderModel";
import type { Data, Order, Booking } from "@/types/home";
import { OrderDetails } from "@/components/features/OrderCards";

// Displays register totals, reservations and the selected order.

// Show register counts, search results, the selected order and table reservation actions.
export function OrderPanel({
  data,
  selected,
  choose,
  edit,
  remove,
  start,
  startSchedule,
  review,
  filter,
}: {
  data: Data;
  selected?: Order;
  choose: (id?: number) => void;
  edit: (b: Booking) => void;
  remove: (b: Booking) => void;
  start: () => void;
  startSchedule: () => void;
  review: (o: Order) => void;
  filter: (s: string) => void;
}) {
  const [q, search] = useState("");
  const now = new Date();
  const tableCards = getTableCards(data, now);
  const active = tableCards.filter(({ status }) => status === "Active").length;
  const available = tableCards.filter(({ status }) => status === "Available").length;
  const upcoming = data.bookings.filter(({ when }) => isUpcomingBooking(when, now)).length;
  const results = data.orders.filter((o) =>
    (label(o) + " " + o.guest + " #" + o.id).toLowerCase().includes(q.toLowerCase().trim()),
  );
  return (
    <div className="cashier-panel-type h-full overflow-y-auto overscroll-contain px-[1.5em] pt-[2em] pb-[8em]">
      <Button
        onClick={start}
        variant="primary"
        fullWidth
        icon={<Plus size={18} />}
        iconPosition="start"
        className="h-[3em]! gap-[.9em]"
      >
        Create New Order
      </Button>
      <div className="bg-cashier-surface/35 mt-[1.5em] rounded-[1.1em] px-[1em] pt-[1.5em]">
        <label className="text-cashier-muted mx-[.5em] mb-[1em] flex h-[3em] items-center gap-[1em] rounded-full border border-white px-[1em]">
          <Search className="size-[1.4em] shrink-0" strokeWidth={1.5} />
          <Input
            variant="bare"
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
          <Card className="mt-2 rounded-2xl p-4 shadow-md">
            <OrderDetails order={selected} />
            <Button className="mt-3 text-orange-800 underline" onClick={() => review(selected)}>
              Manage order
            </Button>
          </Card>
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
            ["Available Tables", available, "bg-[#ffdc00]"],
            ["Reservations", upcoming, "bg-[#dc123e] text-white"],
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
        onClick={startSchedule}
        className="bg-cashier-surface/30 hover:bg-cashier-surface/50 mt-[clamp(1em,4.9vh,3.2em)] mb-[1.5em] flex h-[3em] w-full items-center justify-center gap-2 rounded-full border border-white font-medium"
      >
        <Plus size={17} />
        Schedule New Order
      </Button>
      <Button
        variant="outline"
        size="sm"
        fullWidth
        className="mb-4"
        onClick={() => edit({ id: 0, guest: "", phone: "", when: "", people: 2 })}
      >
        Reserve a Table
      </Button>
      <details open className="bg-cashier-surface/35 group mb-20 rounded-[1em] px-[1em]">
        <summary className="flex h-[4em] cursor-pointer items-center gap-2 font-medium">
          <CalendarClock className="text-rose-500" size={17} />
          Table Reservations
          <ChevronDown className="ml-auto group-open:rotate-180" size={16} />
        </summary>
        {!data.bookings.length && <p className="py-3">No scheduled orders</p>}
        {data.bookings.map((b) => (
          <ReservationCard
            key={b.id}
            booking={b}
            past={!isUpcomingBooking(b.when, now)}
            onEdit={edit}
            onCancel={remove}
          />
        ))}
      </details>
    </div>
  );
}

// Presents one booking and its actions using props.

type Props = {
  booking: Booking;
  past: boolean;
  onEdit: (booking: Booking) => void;
  onCancel: (booking: Booking) => void;
};
// Render one booking with its date, assigned table and edit or cancel actions.
function ReservationCard({ booking, past, onEdit, onCancel }: Props) {
  return (
    <Card
      as="article"
      className="flex items-center justify-between gap-2 border-t border-white bg-transparent py-[1em] text-[max(12px,.82em)] leading-[1.85]"
    >
      <div className="min-w-0 break-words [&_b]:font-medium">
        Name: <b>{booking.guest}</b>
        <br />
        Booking ID: {booking.id}
        <br />
        {new Date(booking.when).toLocaleString("en-IN", {
          dateStyle: "short",
          timeStyle: "short",
        })}
        <br />
        Booking for: {booking.people}
        <br />
        {booking.table ? `Table ${booking.table}` : "No table assigned"}
        {past && <span className="text-cashier-muted ml-2 font-medium">Past booking</span>}
      </div>
      <div className="grid gap-2">
        <Button
          aria-label={"Edit " + booking.guest}
          onClick={() => onEdit(booking)}
          className="bg-cashier-surface/70 rounded-full p-1 text-indigo-500"
        >
          <Pencil size={14} />
        </Button>
        {booking.phone && (
          <a
            href={"tel:" + booking.phone}
            aria-label={"Call " + booking.guest}
            className="p-1 text-green-700"
          >
            <Phone size={14} />
          </a>
        )}
        <Button
          aria-label={"Cancel " + booking.guest}
          onClick={() => onCancel(booking)}
          className="bg-cashier-surface/70 rounded-full p-1 text-red-500"
        >
          <Trash2 size={14} />
        </Button>
      </div>
    </Card>
  );
}
