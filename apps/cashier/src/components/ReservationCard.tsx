// Presents one booking and its actions using props.
import { Button } from "@/components/Button";
import { Pencil, Phone, Trash2 } from "lucide-react";
import type { Booking } from "@/types/home";
type Props = {
  booking: Booking;
  onEdit: (booking: Booking) => void;
  onCancel: (booking: Booking) => void;
};
export function ReservationCard({ booking, onEdit, onCancel }: Props) {
  return (
    <article className="flex items-center justify-between gap-2 border-t border-white py-[1em] text-[max(12px,.82em)] leading-[1.85]">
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
    </article>
  );
}
