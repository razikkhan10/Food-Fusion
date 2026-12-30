// Defines table order and reservation shapes shared by Cashier.
export type OrderMode = "Dine In" | "Take Away" | "Delivery";
export type OrderItemDetails = {
  notes: string;
  extras: { name: string; price: number }[];
};

export type ScheduledFulfilment = {
  when: string;
  payment?: "Cash" | "UPI" | "Card";
  people?: number;
  completedAt?: number;
};

export type Order = {
  id: number;
  mode: OrderMode;
  guest: string;
  phone: string;
  email?: string;
  itemDetails?: Record<number, OrderItemDetails>;
  address: string;
  table: number;
  items: number[];
  created: number;
  schedule?: ScheduledFulfilment;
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
