/** fixtures.ts - reusable fake data so tests stay short and consistent. */
import type { Order } from "@ff/types";

export const orderFixture: Order = {
  id: "o1",
  branchId: "b1",
  tableId: "05",
  orderType: "dine_in",
  status: "preparing",
  items: [{ dishId: "d1", name: "Paneer Tikka", unitPricePaise: 25000, qty: 2 }],
  createdAt: "2026-12-21T10:00:00.000Z",
};
