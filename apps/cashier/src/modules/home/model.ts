import { dineInDishes } from "../dine-in/catalog";
import type { Order, Data, OrderMode } from "./types/home.types";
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
export const newOrder = (id: number, table: number, mode: OrderMode): Order => ({
  id,
  table,
  mode: table ? "Dine In" : mode,
  items: [],
  guest: "",
  created: 0,
  phone: "",
  address: "",
});

export const label = (o: Order) => (o.table ? "Table " + o.table : o.mode + " #" + o.id);
export const itemPrice = (index: number, details?: Order["itemDetails"]) =>
  (menu[index]?.[1] ?? 0) +
  (details?.[index]?.extras.reduce((sum, extra) => sum + extra.price, 0) ?? 0);

export const total = (items: number[], details?: Order["itemDetails"]) =>
  menu.reduce((sum, _, i) => sum + itemPrice(i, details) * (items[i] ?? 0), 0);
export const button =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#db9654] text-white font-medium px-5 h-10 hover:bg-[#be7736] transition disabled:opacity-50";
export const field =
  "block w-full bg-white border border-orange-100 rounded-xl px-3 py-2 focus:outline-[#d79555]";
