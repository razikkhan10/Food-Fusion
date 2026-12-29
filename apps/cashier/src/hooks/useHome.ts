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

function loadSession(): HomeSession {
  if (typeof window === "undefined") return serverSession;
  try {
    const saved = window.sessionStorage.getItem(key);
    if (!saved) return { data: freshData(), storageError: false };
    const data: Data = JSON.parse(saved);
    if (Array.isArray(data.orders) && Array.isArray(data.bookings) && Number.isInteger(data.next)) {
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
  function save(next: Data) {
    try {
      sessionStorage.setItem(key, JSON.stringify(next));
      setSession({ data: next, storageError: false });
    } catch {
      setSession({ data: next, storageError: true });
    }
  }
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
  function home(m: Order["mode"] = "Dine In") {
    reset();
    setBoard(false);
    setMode(m);
  }
  function book(free = false) {
    reset();
    setMode("Dine In");
    setBoard(true);
    onlyFree(free);
    setFloor(0);
  }
  function create(table = 0, orderMode = mode) {
    edit(newOrder(data.next, table, orderMode));
  }
  function start() {
    if (mode !== "Dine In") create();
    else if (!board) book();
    else popup("Choose a table");
  }
  function view(o: Order) {
    choose(o.id);
    open(true);
    chat(false);
    popup("");
  }
  function navigate(name: string) {
    drawer(false);
    if (name === "Home") home();
    else if (name === "Tables") book();
    else if (name === "Schedule") {
      choose(undefined);
      open(true);
      chat(false);
    } else popup(name);
  }
  const filtered = data.orders.filter(
    (o) =>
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
  function openTable(table: TableView) {
    if (table.order) view(table.order);
    else if (table.reservation) schedule(table.reservation);
    else create(table.id);
  }
  const selectedOrder = data.orders.find((o) => o.id === selected);
  function selectTab(index: number) {
    search("");
    if (board) setFloor(index);
    else home(modes[index]);
  }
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
