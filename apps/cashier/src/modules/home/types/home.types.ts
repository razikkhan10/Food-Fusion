export type OrderMode = "Dine In" | "Take Away" | "Delivery";
export type Order = {
  id: number;
  mode: OrderMode;
  guest: string;
  phone: string;
  address: string;
  table: number;
  items: number[];
  created: number;
};
export type Booking = {
  id: number;
  guest: string;
  phone: string;
  when: string;
  people: number;
  table?: number;
};
export type Data = { orders: Order[]; bookings: Booking[]; next: number };
