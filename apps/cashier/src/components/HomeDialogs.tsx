// Composes register-specific dialogs from the shared modal shell.
import { useTheme } from "next-themes";
import { Button } from "@/components/Button";
import { OrderForm, BookingForm } from "@/components/HomeForms";
import { initial, label, modes, tables } from "@/utils/orderModel";
import { Modal } from "@/components/Dialog";
import { OrderDetails } from "@/components/OrderDetails";
import type { HomeController } from "@/hooks/useHome";
type Props = Pick<
  HomeController,
  | "data"
  | "mini"
  | "collapse"
  | "draft"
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
export function HomeDialogs({
  data,
  mini,
  collapse,
  draft,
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
      {draft && (
        <OrderForm
          order={draft}
          close={() => edit(undefined)}
          save={(o) => {
            save({
              ...data,
              orders: [
                ...data.orders.filter((x) => x.id !== o.id),
                { ...o, created: o.created || Date.now() },
              ],
              next: Math.max(data.next, o.id + 1),
            });
            edit(undefined);
            home(o.mode);
          }}
        />
      )}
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
            <div className="grid grid-cols-3 gap-2">
              {tables.map((t) => (
                <Button
                  key={t.id}
                  className="bg-cashier-warm rounded-xl py-3 disabled:opacity-40"
                  disabled={data.orders.some((o) => o.table === t.id)}
                  onClick={() => {
                    reset();
                    create(t.id);
                  }}
                >
                  Table {t.id}
                </Button>
              ))}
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
                    else
                      edit({
                        mode: m,
                        table: 0,
                        guest: "",
                        phone: "",
                        address: "",
                        items: [],
                        created: 0,
                        id: data.next,
                      });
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
                <label htmlFor="cashier-theme">Theme</label>
                <select
                  id="cashier-theme"
                  className="cashier-field"
                  value={theme || "light"}
                  onChange={(event) => setTheme(event.target.value)}
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="sage">Sage</option>
                </select>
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
