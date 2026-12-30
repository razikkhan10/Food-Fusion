// Home dialogs and the form for scheduling a booking.
import { useTheme } from "next-themes";
import { Button, Select, Input } from "@/components/ui/Controls";
import { TableCard } from "@/components/features/Tables";
import {
  canScheduleTable,
  initial,
  label,
  modes,
  isUpcomingBooking,
  tables,
} from "@/modules/orderModel";
import { Modal } from "@/components/ui/Surfaces";
import { OrderDetails } from "@/components/features/OrderCards";
import type { HomeController } from "@/hooks/useHome";
import { useState } from "react";
import type { Booking, Data } from "@/types/home";

// Composes register-specific dialogs from the shared modal shell.

type Props = Pick<
  HomeController,
  | "tableCards"
  | "data"
  | "mini"
  | "collapse"
  | "edit"
  | "review"
  | "inspect"
  | "booking"
  | "schedule"
  | "cancel"
  | "remove"
  | "dialog"
  | "popup"
  | "save"
  | "reset"
  | "home"
  | "book"
  | "create"
  | "view"
>;
// Compose order, reservation and settings dialogs from shared modal and field controls.
export function HomeDialogs({
  tableCards,
  data,
  mini,
  collapse,
  edit,
  review,
  inspect,
  booking,
  schedule,
  cancel,
  remove,
  dialog,
  popup,
  save,
  reset,
  home,
  book,
  create,
  view,
}: Props) {
  const { theme, setTheme } = useTheme();
  return (
    <>
      {review && (
        <Modal title="Order Details" close={() => inspect(undefined)}>
          <OrderDetails order={review} />
          <div className="mt-5 flex gap-4">
            <Button
              variant="primary"
              onClick={() => {
                edit(review);
                inspect(undefined);
              }}
            >
              Edit order
            </Button>
            <Button className="text-red-700" onClick={() => popup("Close order?")}>
              Close order
            </Button>
          </div>
        </Modal>
      )}
      {booking && (
        <BookingForm
          booking={booking}
          data={data}
          close={() => schedule(undefined)}
          save={(b) => {
            save({
              ...data,
              bookings: [...data.bookings.filter((x) => x.id !== b.id), b].sort((a, c) =>
                a.when.localeCompare(c.when),
              ),
            });
            schedule(undefined);
          }}
        />
      )}
      {cancel && (
        <Modal title="Cancel Schedule?" close={() => remove(undefined)}>
          <p>Remove the booking for {cancel.guest}?</p>
          <Button
            variant="primary"
            className="mt-5"
            onClick={() => {
              save({
                ...data,
                bookings: data.bookings.filter((b) => b.id !== cancel.id),
              });
              remove(undefined);
            }}
          >
            Yes, Cancel
          </Button>
        </Modal>
      )}
      {dialog && (
        <Modal title={dialog} close={() => popup("")}>
          {dialog === "Close order?" && (
            <>
              <p>This releases the table and removes the demo order. No payment will be taken.</p>
              <Button
                variant="primary"
                className="mt-4"
                onClick={() => {
                  save({
                    ...data,
                    orders: data.orders.filter((o) => o.id !== review?.id),
                  });
                  inspect(undefined);
                  reset();
                }}
              >
                Confirm close
              </Button>
            </>
          )}
          {dialog === "Choose a table" && (
            <div className="cashier-table-grid cashier-table-grid-compact">
              {tableCards
                .filter((table) => table.status === "Available")
                .map((table) => (
                  <TableCard
                    key={table.id}
                    id={table.id}
                    status={table.status}
                    onClick={() => {
                      reset();
                      create(table.id);
                    }}
                  />
                ))}
              {tableCards.every((table) => table.status !== "Available") && (
                <p>No tables available.</p>
              )}
            </div>
          )}
          {dialog === "Menu" && (
            <div className="grid gap-3">
              {modes.map((m) => (
                <Button
                  key={m}
                  variant="primary"
                  onClick={() => {
                    home(m);
                    if (m === "Dine In") book();
                    else create(0, m);
                  }}
                >
                  {m}
                </Button>
              ))}
            </div>
          )}
          {dialog === "Orders" &&
            (data.orders.length
              ? data.orders.map((o) => (
                  <Button key={o.id} className="block py-3" onClick={() => view(o)}>
                    {label(o)} · {o.guest}
                  </Button>
                ))
              : "No active orders")}
          {(dialog === "Notifications" || dialog === "Reservations") &&
            (data.bookings.length
              ? data.bookings.map((b) => (
                  <Button
                    className="block py-2"
                    key={b.id}
                    onClick={() => {
                      popup("");
                      schedule(b);
                    }}
                  >
                    {b.guest} · {new Date(b.when).toLocaleString("en-IN")}
                  </Button>
                ))
              : "No upcoming bookings")}
          {dialog === "Staff Data" && <p>Shumaila Khan · Cashier · Demo profile</p>}
          {dialog === "Settings" && (
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Select
                  id="cashier-theme"
                  label="Theme"
                  value={theme || "light"}
                  onChange={(event) => setTheme(event.target.value)}
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="sage">Sage</option>
                </Select>
              </div>
              <Button
                variant="primary"
                onClick={() => {
                  collapse(!mini);
                  popup("");
                }}
              >
                Toggle compact sidebar
              </Button>
            </div>
          )}
          {dialog === "Logout" && (
            <>
              <p>
                This demo uses local data only. End demo clears this tab’s demo orders and bookings.
                Your server login stays active.
              </p>
              <Button
                variant="primary"
                className="mt-4"
                onClick={() => {
                  save(initial);
                  home();
                }}
              >
                End demo
              </Button>
            </>
          )}
        </Modal>
      )}
    </>
  );
}

// Collects booking details with the shared form controls.

// Create or edit a table reservation and validate its date, party size and table.
function BookingForm({
  booking,
  data,
  save,
  close,
}: {
  booking: Booking;
  data: Data;
  save: (b: Booking) => void;
  close: () => void;
}) {
  const [dateError, setDateError] = useState("");

  return (
    <Modal title={booking.id ? "Edit booking" : "Reserve a Table"} close={close}>
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          const when = String(f.get("when"));
          if (!isUpcomingBooking(when, new Date())) {
            setDateError("Choose a future date and time to schedule this booking.");
            return;
          }
          const people = Number(f.get("people"));
          const table = Number(f.get("table")) || undefined;
          if (
            table &&
            !canScheduleTable(
              { ...data, bookings: data.bookings.filter((item) => item.id !== booking.id) },
              table,
              people,
              when,
            )
          ) {
            setDateError("This table is unavailable or too small for the party.");
            return;
          }
          save({
            id: booking.id || Date.now(),
            guest: String(f.get("guest")).trim(),
            phone: String(f.get("phone")),
            when,
            people,
            table,
          });
        }}
      >
        <Input
          label="Guest name"
          wrapperClassName="block"
          required
          pattern=".*\S.*"
          maxLength={48}
          defaultValue={booking.guest}
          name="guest"
        />
        <Input
          label="Phone"
          wrapperClassName="block"
          type="tel"
          pattern="[+]?[0-9 ]{7,18}"
          defaultValue={booking.phone}
          name="phone"
        />
        <Input
          label="Date & time"
          wrapperClassName="block"
          type="datetime-local"
          name="when"
          defaultValue={booking.when}
          error={dateError}
          onChange={() => setDateError("")}
          required
        />
        <Input
          label="Guests"
          wrapperClassName="block"
          type="number"
          min={1}
          max={12}
          defaultValue={booking.people}
          name="people"
          required
        />
        <Select
          label="Assigned table (optional)"
          name="table"
          defaultValue={booking.table ?? ""}
          aria-describedby="booking-table-hint"
        >
          <option value="">No table assigned</option>
          {[...tables]
            .sort((a, b) => a.id - b.id)
            .map((table) => (
              <option key={table.id} value={table.id}>
                Table {table.id} · {table.seats} seats
              </option>
            ))}
        </Select>
        <p id="booking-table-hint" className="text-cashier-muted text-xs">
          Select a table to show it as Reserved. A table with an open order shows as Active.
        </p>
        <Button variant="primary" fullWidth>
          Save booking
        </Button>
      </form>
    </Modal>
  );
}
