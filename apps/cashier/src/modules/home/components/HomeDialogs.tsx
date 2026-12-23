import { OrderForm, BookingForm } from "../Forms";
import { button, initial, label, modes, tables } from "../model";
import { Modal } from "./Modal";
import { OrderDetails } from "./OrderDetails";
import type { HomeController } from "../hooks/useHome";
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
            <button
              className={button}
              onClick={() => {
                edit(review);
                inspect(undefined);
              }}
            >
              Edit order
            </button>
            <button className="text-red-700" onClick={() => popup("Close order?")}>
              Close order
            </button>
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
          <button
            className={button + " mt-5"}
            onClick={() => {
              save({
                ...data,
                bookings: data.bookings.filter((b) => b.id !== cancel.id),
              });
              remove(undefined);
            }}
          >
            Yes, Cancel
          </button>
        </Modal>
      )}
      {dialog && (
        <Modal title={dialog} close={() => popup("")}>
          {dialog === "Close order?" && (
            <>
              <p>This releases the table and removes the demo order. No payment will be taken.</p>
              <button
                className={button + " mt-4"}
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
              </button>
            </>
          )}
          {dialog === "Choose a table" && (
            <div className="grid grid-cols-3 gap-2">
              {tables.map((t) => (
                <button
                  key={t.id}
                  className="rounded-xl bg-orange-100 py-3 disabled:opacity-40"
                  disabled={data.orders.some((o) => o.table === t.id)}
                  onClick={() => {
                    reset();
                    create(t.id);
                  }}
                >
                  Table {t.id}
                </button>
              ))}
            </div>
          )}
          {dialog === "Menu" && (
            <div className="grid gap-3">
              {modes.map((m) => (
                <button
                  key={m}
                  className={button}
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
                </button>
              ))}
            </div>
          )}
          {dialog === "Orders" &&
            (data.orders.length
              ? data.orders.map((o) => (
                  <button key={o.id} className="block py-3" onClick={() => view(o)}>
                    {label(o)} · {o.guest}
                  </button>
                ))
              : "No active orders")}
          {(dialog === "Notifications" || dialog === "Reservations") &&
            (data.bookings.length
              ? data.bookings.map((b) => (
                  <button
                    className="block py-2"
                    key={b.id}
                    onClick={() => {
                      popup("");
                      schedule(b);
                    }}
                  >
                    {b.guest} · {new Date(b.when).toLocaleString("en-IN")}
                  </button>
                ))
              : "No upcoming bookings")}
          {dialog === "Staff Data" && <p>Shumaila Khan · Cashier · Demo profile</p>}
          {dialog === "Settings" && (
            <button
              className={button}
              onClick={() => {
                collapse(!mini);
                popup("");
              }}
            >
              Toggle compact sidebar
            </button>
          )}
          {dialog === "Logout" && (
            <>
              <p>
                This demo uses local data only. End demo clears this tab’s demo orders and bookings.
                Your server login stays active.
              </p>
              <button
                className={button + " mt-4"}
                onClick={() => {
                  save(initial);
                  home();
                }}
              >
                End demo
              </button>
            </>
          )}
        </Modal>
      )}
    </>
  );
}
