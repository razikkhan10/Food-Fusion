/**
 * events.ts - every socket event name in one place. Pattern: domain.action
 * Who sends / who listens is documented in docs/architecture.md.
 */
export const SOCKET_EVENTS = {
  orderCreated: "order.created", // Cashier / Customer / Waiter -> Kitchen, Cashier, Waiter
  orderStatusChanged: "order.status_changed",
  kotReady: "kot.ready", // Chef -> Waiter, Cashier, Customer tracker
  serviceRequested: "service.requested", // Customer -> assigned Waiter, Cashier
  tableStatusChanged: "table.status_changed", // Backend -> Cashier, Waiter, Manager
  billRequested: "bill.requested", // Customer/Waiter -> Cashier
  stockLow: "stock.low", // Backend -> Inventory, Manager
  reservationReminder: "reservation.reminder", // Backend scheduler (2hr / 30min)
} as const;

export type SocketEvent = (typeof SOCKET_EVENTS)[keyof typeof SOCKET_EVENTS];
