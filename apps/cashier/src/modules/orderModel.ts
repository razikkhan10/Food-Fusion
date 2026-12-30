// Defines order defaults, table groups, item pricing and totals.
import { dineInDishes } from "@/modules/catalog";
import type { Order, Data, OrderMode } from "@/types/home";
export const modes = ["Dine In", "Take Away", "Delivery"] as const satisfies readonly OrderMode[];
export const floors = ["Ground Floor", "First Floor", "Second Floor"];
export const tables = [2, 5, 11, 12, 17, 18, 6, 1, 3, 4, 7, 8, 9, 10, 13, 14, 15, 16].map(
  (id, i) => ({
    id,
    floor: i < 6 ? 0 : i < 13 ? 1 : 2,
    seats: id >= 17 ? 12 : id >= 10 ? 4 : 2,
  }),
);
const baseMenu = [
  ["Samosa", 35],
  ["Chowmein", 120],
  ["Cold Coffee", 90],
  ["Paneer Tikka", 250],
  ["Masala Dosa", 140],
  ["Lemon Soda", 60],
] as const;
export const dineInMenuOffset = baseMenu.length;
export const menu: readonly (readonly [string, number])[] = [
  ...baseMenu,
  ...dineInDishes.map(({ name, price }) => [name, price] as const),
];
export const initial: Data = {
  orders: [],
  next: 1234,
  bookings: ["Mr. Rahul Vijay", "Ms. Poornima", "Mrs. Anjali"].map((guest, i) => ({
    guest,
    id: 123456789 + i,
    phone: "",
    when: "2026-12-2" + (2 + i) + "T17:00",
    people: [4, 6, 12][i] ?? 2,
  })),
};
// Zero identifies an unsaved draft. The register assigns a real number on submit.
export const newOrder = (table: number, mode: OrderMode): Order => ({
  id: 0,
  table,
  mode: table ? "Dine In" : mode,
  items: [],
  guest: "",
  created: 0,
  phone: "",
  address: "",
});

// Use the table label for Dine In and the numbered order label for other services.
export const label = (o: Order) => (o.table ? "Table " + o.table : o.mode + " #" + o.id);
// Add paid extras to the menu price for one unit of the selected dish.
export const itemPrice = (index: number, details?: Order["itemDetails"]) =>
  (menu[index]?.[1] ?? 0) +
  (details?.[index]?.extras.reduce((sum, extra) => sum + extra.price, 0) ?? 0);

// Sum quantity times unit price for every selected menu item.
export const total = (items: number[], details?: Order["itemDetails"]) =>
  menu.reduce((sum, _, i) => sum + itemPrice(i, details) * (items[i] ?? 0), 0);

// Each order mode shares customer details and adds its own fulfilment requirement.
export function hasOrderDetails(order: Order) {
  return Boolean(
    order.guest.trim() &&
    order.phone.trim() &&
    (order.mode !== "Dine In" || order.table) &&
    (order.mode !== "Delivery" || order.address.trim()),
  );
}

// Convert register data into one table view for the board, booking screen and picker.
export type TableStatus = "Available" | "Active" | "Reserved";
export type TableView = (typeof tables)[number] & {
  status: TableStatus;
  order?: Order;
  scheduledOrder?: Order;
  reservation?: Data["bookings"][number];
  guest?: string;
};

export const tableGroups = [
  { seats: 2, title: "Table for 2 members" },
  { seats: 4, title: "Table for 4 members" },
  { seats: 12, title: "Table for Family" },
];

// Booking dates are entered and compared in the cashier's local time.
// Check the schedule again at final submission because it may expire while browsing the menu.
export function isUpcomingBooking(when: string, now: Date) {
  return new Date(when) > now;
}

// Hold a table for two hours from the start of a scheduled seating.
const seatingLength = 2 * 60 * 60 * 1000;

// Check capacity and overlapping seatings. An open walk-in blocks the next two hours.
export function canScheduleTable(
  data: Data,
  tableId: number,
  people: number,
  when: string,
  currentId = 0,
) {
  const table = tables.find(({ id }) => id === tableId);
  const start = new Date(when).getTime();
  if (!table || table.seats < people || !Number.isFinite(start)) return false;
  const overlaps = (other: number) => Math.abs(start - other) < seatingLength;
  return (
    !data.orders.some(
      (order) =>
        order.id !== currentId &&
        order.table === tableId &&
        (order.schedule
          ? !order.schedule.completedAt && overlaps(new Date(order.schedule.when).getTime())
          : overlaps(Date.now())),
    ) &&
    !data.bookings.some(
      (booking) => booking.table === tableId && overlaps(new Date(booking.when).getTime()),
    )
  );
}

// Resolve each table's status from active orders and future reservations.
export function getTableCards(data: Data, now: Date): TableView[] {
  return tables.map((table) => {
    const order = data.orders.find((item) => item.table === table.id && !item.schedule);
    const scheduledOrder = data.orders.find(
      (item) =>
        item.table === table.id &&
        item.schedule &&
        !item.schedule.completedAt &&
        new Date(item.schedule.when).getTime() + seatingLength > now.getTime(),
    );
    const reservation = data.bookings.find(
      (item) => item.table === table.id && isUpcomingBooking(item.when, now),
    );
    return {
      ...table,
      order,
      reservation,
      scheduledOrder,
      status: order ? "Active" : reservation || scheduledOrder ? "Reserved" : "Available",
      guest: order?.guest ?? reservation?.guest ?? scheduledOrder?.guest,
    };
  });
}

// Match a table's number, status or guest name against the dashboard search.
export function matchesTable(table: TableView, query: string) {
  return `table ${table.id} ${table.status} ${table.guest ?? ""}`
    .toLowerCase()
    .includes(query.trim().toLowerCase());
}
