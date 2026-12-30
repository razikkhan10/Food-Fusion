"use client";

// Owns shared local register actions and preserves the browser session storage key.
import { useState, useSyncExternalStore } from "react";
import {
  initial,
  getTableCards,
  matchesTable,
  modes,
  label,
  newOrder,
  type TableView,
} from "@/modules/orderModel";
import type { Booking, Order, Data } from "@/types/home";
const key = "food-fusion:cashier:home-demo:v1";

type HomeSession = { data: Data; storageError: boolean };
const serverSession: HomeSession = { data: initial, storageError: false };

// Move sample bookings to future dates for a fresh demo tab.
function freshData(): Data {
  const today = new Date();
  return {
    ...initial,
    bookings: initial.bookings.map((b, i) => {
      const date = new Date(today);
      date.setDate(date.getDate() + i + 1);
      return {
        ...b,
        when:
          [
            date.getFullYear(),
            String(date.getMonth() + 1).padStart(2, "0"),
            String(date.getDate()).padStart(2, "0"),
          ].join("-") + "T17:00",
      };
    }),
  };
}

// Read saved orders, bookings and the next number from this tab. Use sample data if storage cannot be read.
function loadSession(): HomeSession {
  if (typeof window === "undefined") return serverSession;
  try {
    const saved = window.sessionStorage.getItem(key);
    if (!saved) return { data: freshData(), storageError: false };
    const data: Data = JSON.parse(saved);
    if (
      Array.isArray(data.orders) &&
      Array.isArray(data.bookings) &&
      Number.isSafeInteger(data.next) &&
      data.next > 0
    ) {
      return { data, storageError: false };
    }
  } catch {
    // Storage may be unavailable or contain invalid JSON.
  }
  return { data: freshData(), storageError: true };
}

// Keep the server and first hydration render identical. No live subscription is needed.
const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

// Keep register data and dashboard actions together so screens read the same order and table state.
export function useHome(selectedOrderId?: number) {
  const ready = useSyncExternalStore(subscribe, clientReady, serverReady);
  const [session, setSession] = useState(loadSession);
  const { data, storageError } = ready ? session : serverSession;
  const [mode, setMode] = useState<Order["mode"]>("Dine In");
  const [board, setBoard] = useState(false),
    [floor, setFloor] = useState(0),
    [mini, collapse] = useState(false),
    [mobile, drawer] = useState(false);
  const [panel, open] = useState(Boolean(selectedOrderId)),
    [helper, chat] = useState(false),
    [selected, choose] = useState(selectedOrderId),
    [q, search] = useState(""),
    [searching, showSearch] = useState(false);
  const [draft, edit] = useState<Order>(),
    [review, inspect] = useState<Order>(),
    [booking, schedule] = useState<Booking>(),
    [cancel, remove] = useState<Booking>();
  const [dialog, popup] = useState(""),
    [available, onlyFree] = useState(false);
  // Write the register snapshot and keep the UI usable if the browser blocks session storage.
  function save(next: Data) {
    try {
      sessionStorage.setItem(key, JSON.stringify(next));
      setSession({ data: next, storageError: false });
    } catch {
      setSession({ data: next, storageError: true });
    }
  }
  // Clear temporary panel, search and dialog selections when the cashier changes views.
  function reset() {
    open(false);
    chat(false);
    choose(undefined);
    showSearch(false);
    search("");
    onlyFree(false);
    drawer(false);
    popup("");
  }
  // Return to the order summary for the selected order type.
  function home(m: Order["mode"] = "Dine In") {
    reset();
    setBoard(false);
    setMode(m);
  }
  // Open the floor picker on Ground Floor. Optionally show only available tables.
  function book(free = false) {
    reset();
    setMode("Dine In");
    setBoard(true);
    onlyFree(free);
    setFloor(0);
  }
  // Start a blank order draft for the chosen type or table.
  function create(table = 0, orderMode = mode) {
    edit(newOrder(table, orderMode));
  }
  // Open order entry directly for off-premise service and ask for a table for Dine In.
  function start() {
    if (mode !== "Dine In") create();
    else if (!board) book();
    else popup("Choose a table");
  }
  // Select a saved order and open its details in the right panel.
  function view(o: Order) {
    choose(o.id);
    open(true);
    chat(false);
    popup("");
  }
  // Handle dashboard actions that stay on the current page.
  function navigate(name: string) {
    drawer(false);
    if (name === "Home") home();
    else if (name === "Tables") book();
    else popup(name);
  }
  const filtered = data.orders.filter(
    (o) =>
      !o.schedule &&
      o.mode === mode &&
      (label(o) + " " + o.guest + " " + o.id).toLowerCase().includes(q.toLowerCase()),
  );
  const tableCards = getTableCards(data, new Date());
  const visible = tableCards.filter(
    (table) =>
      table.floor === floor &&
      (!available || table.status === "Available") &&
      matchesTable(table, q),
  );
  // Use table status to open an existing order, edit a booking or create a new order.
  function openTable(table: TableView) {
    if (table.order) view(table.order);
    else if (table.reservation) schedule(table.reservation);
    else if (table.scheduledOrder) view(table.scheduledOrder);
    else create(table.id);
  }
  const selectedOrder = data.orders.find((o) => o.id === selected);
  // Clear the search and switch floors on the table board or order types on Home.
  function selectTab(index: number) {
    search("");
    if (board) setFloor(index);
    else home(modes[index]);
  }
  // Translate the right-panel counters into a table filter or a reservation dialog.
  function filterPanel(name: string) {
    if (name === "Available Tables") book(true);
    else if (name === "Active Tables") home();
    else popup("Reservations");
  }
  return {
    data,
    mode,
    board,
    floor,
    mini,
    collapse,
    mobile,
    drawer,
    panel,
    open,
    helper,
    chat,
    selected,
    choose,
    q,
    search,
    searching,
    showSearch,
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
    storageError,
    available,
    onlyFree,
    save,
    reset,
    home,
    book,
    create,
    start,
    view,
    navigate,
    filtered,
    tableCards,
    visible,
    openTable,
    selectedOrder,
    selectTab,
    filterPanel,
  };
}
export type HomeController = ReturnType<typeof useHome>;
