// Composes cashier forms against the shared order model.

import { Button } from "@/components/Button";
import { Select } from "@/components/Select";
import { tables } from "@/modules/orderModel";
import { Modal } from "@/components/Dialog";
import type { Booking } from "@/types/home";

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
            className="cashier-field"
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
            className="cashier-field"
            type="tel"
            pattern="[+]?[0-9 ]{7,18}"
            defaultValue={booking.phone}
            name="phone"
          />
        </label>
        <label className="block">
          Date & time
          <input
            className="cashier-field"
            type="datetime-local"
            name="when"
            defaultValue={booking.when}
            required
          />
        </label>
        <label className="block">
          Guests
          <input
            className="cashier-field"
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
          <Select name="table" defaultValue={booking.table ?? ""}>
            <option value="">Unassigned</option>
            {[...tables]
              .sort((a, b) => a.id - b.id)
              .map((table) => (
                <option key={table.id} value={table.id}>
                  Table {table.id} · {table.seats} seats
                </option>
              ))}
          </Select>
        </label>
        <Button variant="primary" className="w-full">
          Save booking
        </Button>
      </form>
    </Modal>
  );
}
