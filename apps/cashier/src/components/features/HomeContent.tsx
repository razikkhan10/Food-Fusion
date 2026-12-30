"use client";

// Home content, including the empty state and its animation.
import {
  canScheduleTable,
  floors,
  isUpcomingBooking,
  newOrder,
  tableGroups,
  tables,
} from "@/modules/orderModel";
import { Card } from "@/components/ui/Surfaces";
import { TableSection, TableCard } from "@/components/features/Tables";
import { OrderDetails } from "@/components/features/OrderCards";
import type { HomeController } from "@/hooks/useHome";
import { Button, CalendarField, Input, Select } from "@/components/ui/Controls";
import { useEffect, useRef, useState } from "react";
import { Bell, ChevronLeft, Menu, Search } from "lucide-react";
import type { Data, Order, ScheduledFulfilment } from "@/types/home";

// Chooses the table, empty or filtered order views.

type Props = Pick<
  HomeController,
  "board" | "visible" | "openTable" | "selected" | "view" | "filtered" | "q" | "mode" | "start"
>;
// Choose the current table or order list, search result or empty view from the dashboard state.
export function HomeContent({
  board,
  visible,
  openTable,
  selected,
  view,
  filtered,
  q,
  mode,
  start,
}: Props) {
  return (
    <>
      <div className="flex flex-1 flex-col overflow-y-auto pt-[.07em] has-[section]:pb-24 md:group-data-[chat=true]/screen:pr-[calc(var(--chat-width)+var(--chat-inset)_-_4em)]">
        {board ? (
          <>
            {tableGroups.map(({ seats, title }) => (
              <TableSection
                key={seats}
                title={title}
                seats={seats}
                tables={visible}
                selected={selected}
                onTableClick={openTable}
                compact
              />
            ))}
            {!visible.length && <p className="my-6">No matching tables on this floor.</p>}
          </>
        ) : filtered.length ? (
          <div className="cashier-table-grid cashier-table-grid-compact mt-5 p-1">
            {filtered.map((o) =>
              o.table ? (
                <TableCard
                  key={o.id}
                  id={o.table}
                  guest={o.guest}
                  status="Active"
                  onClick={() => view(o)}
                  selected={o.id === selected}
                />
              ) : (
                <Card
                  as="article"
                  className="rounded-xl bg-[var(--cashier-soft)] p-4 text-left break-words shadow-md"
                  key={o.id}
                >
                  <OrderDetails order={o} onOpen={() => view(o)} />
                </Card>
              ),
            )}
          </div>
        ) : q ? (
          <p className="py-6">No matching orders.</p>
        ) : (
          <EmptyState
            title={mode === "Dine In" ? "No Active Tables" : "No " + mode + " Orders"}
            action={
              mode === "Dine In"
                ? "Ready to Book your first one? Let’s get started!"
                : "Create your first " + mode + " order"
            }
            go={start}
          />
        )}
      </div>
    </>
  );
}

// Displays the empty view and its illustration for the active mode.

// Show why the current list is empty and give the cashier a way to start an order.
function EmptyState({ title, action, go }: { title: string; action: string; go: () => void }) {
  return (
    <Button
      onClick={go}
      className="group relative m-auto flex flex-col items-center self-center px-2 text-center md:bottom-[4.2vh] min-[72rem]:bottom-[5.6vh] min-[72rem]:max-[87.5rem]:left-[.5%] min-[87.5rem]:bottom-[5.1vh]"
    >
      <DiningAnimation />
      <strong className="text-cashier-muted mt-[.48em] text-[clamp(19px,1.55vw,29px)] leading-[1.4] font-semibold max-md:text-xl">
        {title}
      </strong>
      <span className="mt-[.8em] text-[clamp(13px,1vw,17px)] tracking-[.05em] text-[var(--cashier-primary)] max-md:text-sm">
        {action}
      </span>
    </Button>
  );
}

// Renders the decorative dining illustration and its motion.

// Coordinates in a 416-unit viewBox. Each row is rest, outward tilt, rebound.
// Interpolating the same joints keeps the legs connected to the seats.
const poses = {
  lamp: [
    [208, 63, 208, 90, 169, 136, 208, 136, 247, 136, 208, 90],
    [208, 60, 205, 82, 154, 113, 197, 145, 248, 126, 205, 82],
    [208, 68, 212, 110, 178, 164, 216, 194, 253, 159, 212, 110],
  ],
  rays: [
    [178, 162, 172, 172, 208, 170, 208, 182, 238, 162, 244, 172],
    [175, 123, 175, 123, 199, 127, 199, 127, 225, 129, 225, 129],
    [191, 204, 185, 215, 221, 211, 221, 220, 246, 200, 251, 208],
  ],
  top: [
    [138, 231, 278, 231, 278, 256, 138, 256],
    [140, 196, 278, 212, 275, 238, 137, 222],
    [138, 247, 278, 238, 278, 265, 138, 272],
  ],
  legs: [
    [188, 256, 164, 352, 228, 256, 251, 352],
    [188, 228, 164, 352, 224, 232, 251, 352],
    [188, 269, 164, 352, 228, 267, 251, 352],
  ],
  chair: [
    [66, 231, 92, 231, 92, 283, 138, 283, 138, 309, 88, 309, 66, 309, 66, 285],
    [27, 234, 50, 226, 65, 280, 114, 273, 118, 298, 72, 306, 51, 309, 43, 287],
    [83, 228, 107, 232, 93, 286, 139, 290, 137, 316, 85, 312, 64, 310, 70, 288],
  ],
  feet: [
    [78, 308, 66, 352, 127, 310, 138, 352],
    [58, 305, 53, 352, 105, 301, 124, 341],
    [80, 312, 66, 352, 127, 315, 138, 352],
  ],
};
type Part = keyof typeof poses;
const paths: Record<Part, string> = {
  lamp: "M L L Q L",
  rays: "M L M L M L",
  top: "M L L L Z",
  legs: "M L M L",
  chair: "M L L L L L Q Z",
  feet: "M L M L",
};
// Build the SVG path for one piece of the dining illustration at its current pose.
function path(part: Part, position = 0) {
  const rest = poses[part][0]!;
  const target = poses[part][position < 0 ? 2 : 1]!;
  let i = 0;
  return paths[part].replace(/[MLQ]/g, (cmd) => {
    const end = i + (cmd === "Q" ? 4 : 2);
    let path = cmd;
    while (i < end) {
      const start = rest[i]!;
      path += " " + (start + (target[i]! - start) * Math.abs(position)).toFixed(2);
      i++;
    }
    return path;
  });
}
const timing = [
  [0, 0],
  [330, 0.04],
  [640, 0.8],
  [980, 1],
  [1600, 0.92],
  [2350, -1],
  [2800, -0.35],
  [3600, 0],
] as const;
// Calculate the animation pose from the elapsed time so separate drawing parts move together.
function poseAt(ms: number) {
  for (let i = 1; i < timing.length; i++) {
    const [end, to] = timing[i]!;
    if (ms > end) continue;
    const [start, from] = timing[i - 1]!;
    const t = (ms - start) / (end - start);
    return from + (to - from) * t * t * (3 - 2 * t);
  }
  return 0;
}
// Draw the empty-state illustration and run its motion in the browser.
function DiningAnimation() {
  const icon = useRef<SVGSVGElement>(null);
  const frame = useRef<number | null>(null);
  // Start the illustration animation and replace any animation already running.
  function play() {
    const svg = icon.current;
    if (!svg) return;
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    const parts = Array.from(svg.querySelectorAll<SVGPathElement>("path[data-part]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const start = performance.now();
    // Update the current animation frame and request the next frame until the motion ends.
    function tick(now: number) {
      const elapsed = Math.max(0, now - start);
      const position = reduced.matches ? 0 : poseAt(elapsed);
      for (const el of parts) {
        const part = el.dataset.part as Part;
        el.setAttribute("d", path(part, position));
        if (part === "rays")
          el.setAttribute("opacity", String(Math.max(0, Math.min(1, 1 - 2 * position))));
      }
      frame.current = !reduced.matches && elapsed < 3600 ? requestAnimationFrame(tick) : null;
    }
    tick(start);
  }
  useEffect(() => {
    play();
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, []);
  const part = (name: Part) => <path data-part={name} d={path(name)} />;
  return (
    <svg
      ref={icon}
      onMouseEnter={play}
      viewBox="0 0 416 416"
      aria-hidden="true"
      className="block size-[min(15.714286em,29vh)] md:translate-x-[.38em]"
      fill="none"
      stroke="#6f6f6f"
      strokeWidth="14"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="416" height="416" fill="transparent" stroke="none" />
      <g stroke="#d79555">
        {part("lamp")}
        {part("rays")}
      </g>
      {part("legs")}
      {part("top")}
      {part("feet")}
      {part("chair")}
      <g transform="translate(416 0) scale(-1 1)">
        {part("feet")}
        {part("chair")}
      </g>
    </svg>
  );
}

// The three tabs share the same form and the same saved-order cards.
const scheduleTabs = ["New Order", "Ongoing", "Completed"] as const;
const addressFields = [
  ["house", "House / Flat No."],
  ["area", "Apartment / Road / Area"],
  ["pincode", "Pincode"],
  ["city", "City"],
  ["state", "State"],
] as const;

// Shows the scheduling form and the two lists. The same order details card renders saved orders.
export function ScheduleScreen({
  draft,
  data,
  onBack,
  onNavigation,
  onNotifications,
  onSchedule,
  onItems,
  onComplete,
}: {
  draft?: Order;
  data: Data;
  onBack: () => void;
  onNavigation: () => void;
  onNotifications: () => void;
  onSchedule: (draft: Order) => void;
  onItems: (draft: Order) => void;
  onComplete: (order: Order) => void;
}) {
  const [tab, setTab] = useState<(typeof scheduleTabs)[number]>("New Order");
  const [order, setOrder] = useState(() => draft ?? newOrder(0, "Dine In"));
  const [modeChosen, selectMode] = useState(Boolean(draft));
  const [people, setPeople] = useState(draft?.schedule?.people ?? 0);
  const [date = "", time = ""] = order.schedule?.when.split("T") ?? [];
  const [whenDate, setDate] = useState(date);
  const [whenTime, setTime] = useState(time);
  const [payment, setPayment] = useState<ScheduledFulfilment["payment"]>(
    order.schedule?.payment ?? "Cash",
  );
  const [addressMode, setAddressMode] = useState<"new" | "saved" | "draft">(
    order.address ? "draft" : "new",
  );
  const [error, setError] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const when = whenDate + "T" + whenTime;
  const isDineIn = modeChosen && order.mode === "Dine In";
  const isDelivery = modeChosen && order.mode === "Delivery";
  const isPickup = modeChosen && order.mode === "Take Away";
  const hasItems = order.items.some((quantity) => quantity > 0);
  const tableOptions =
    isDineIn && people && isUpcomingBooking(when, new Date())
      ? tables.filter((table) => canScheduleTable(data, table.id, people, when))
      : [];
  const selectedTable = tableOptions.find((table) => table.id === order.table);
  const missingDetails = !order.guest.trim() || !order.phone.trim() || !whenDate || !whenTime;
  const savedAddresses = Array.from(
    new Set(
      data.orders.flatMap((past) =>
        past.address &&
        order.phone.trim() &&
        past.phone.replaceAll(" ", "") === order.phone.replaceAll(" ", "")
          ? [past.address]
          : [],
      ),
    ),
  );
  // Filter the visible list by status, then match the name, order number or table.
  const scheduled = data.orders
    .filter(
      (item) =>
        item.schedule &&
        Boolean(item.schedule.completedAt) === (tab === "Completed") &&
        `${item.guest} #${item.id} Table ${item.table}`
          .toLowerCase()
          .includes(search.trim().toLowerCase()),
    )
    .sort((a, b) => (a.schedule?.when ?? "").localeCompare(b.schedule?.when ?? ""));

  // Keep only form data here. The order entry screen owns menu quantities after Add Item.
  function update(patch: Partial<Order>) {
    setOrder((current) => ({ ...current, ...patch }));
    setError("");
  }

  return (
    <section className="cashier-schedule min-h-0 flex-1 overflow-y-auto overscroll-contain pb-20">
      {/* The reference keeps the stage tabs on the left and register actions on the right. */}
      <header className="border-cashier-border space-y-[var(--schedule-section-gap)] border-b pb-[var(--schedule-section-gap)]">
        <div className="flex items-center gap-3">
          <Button
            type="button"
            aria-label="Open navigation"
            className="md:hidden"
            onClick={onNavigation}
          >
            <Menu aria-hidden="true" size={21} />
          </Button>
          <h1 className="flex items-center gap-2 font-medium">
            <Button type="button" aria-label="Back to Home" onClick={onBack}>
              <ChevronLeft aria-hidden="true" className="size-5" />
            </Button>
            Schedule Order
          </h1>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Schedule views" className="flex flex-wrap gap-[clamp(8px,1.5vw,32px)]">
            {scheduleTabs.map((name) => (
              <Button
                key={name}
                type="button"
                aria-pressed={name === tab}
                className="text-cashier-muted border-cashier-border hover:bg-cashier-warm aria-pressed:text-cashier-text rounded-full border px-[clamp(12px,1.05vw,24px)] py-[clamp(6px,.55vw,12px)] aria-pressed:border-transparent aria-pressed:bg-[var(--cashier-soft)]"
                onClick={() => {
                  setTab(name);
                  setSearchOpen(false);
                  setSearch("");
                }}
              >
                {name}
              </Button>
            ))}
          </nav>
          <div className="ml-auto flex gap-[clamp(8px,1.5vw,30px)]">
            <Button
              type="button"
              aria-label="Search scheduled orders"
              aria-expanded={searchOpen}
              className="bg-cashier-warm grid size-[clamp(34px,3vw,60px)] place-items-center rounded-full"
              onClick={() => {
                if (tab === "New Order") setTab("Ongoing");
                setSearchOpen(!searchOpen);
                if (searchOpen) setSearch("");
              }}
            >
              <Search aria-hidden="true" className="size-1/2" />
            </Button>
            <Button
              type="button"
              aria-label="Notifications"
              onClick={onNotifications}
              className="bg-cashier-warm grid size-[clamp(34px,3vw,60px)] place-items-center rounded-full"
            >
              <Bell aria-hidden="true" className="size-1/2" />
            </Button>
          </div>
        </div>
        {searchOpen && (
          <Input
            type="search"
            autoFocus
            label="Find by name, order or table"
            variant="order"
            wrapperClassName="max-w-md"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        )}
      </header>
      {tab === "New Order" ? (
        <form
          className="cashier-schedule-field space-y-[var(--schedule-section-gap)] py-[var(--schedule-section-gap)]"
          onSubmit={(event) => {
            event.preventDefault();
            const values = new FormData(event.currentTarget);
            if (!modeChosen) return;
            const addressParts = addressFields.map(([name]) =>
              String(values.get(name) ?? "").trim(),
            );
            const address =
              order.mode === "Delivery"
                ? addressMode === "new"
                  ? addressParts.join(", ")
                  : order.address.trim()
                : "";
            if (!isUpcomingBooking(when, new Date())) {
              setError("Choose a future date and time.");
              return;
            }
            if (
              order.mode === "Delivery" &&
              (!address ||
                (addressMode === "new" && addressParts.some((part) => !part)) ||
                (addressMode === "saved" && !savedAddresses.includes(address)))
            ) {
              setError("Enter or choose a delivery address.");
              return;
            }
            if (!order.guest.trim() || !order.phone.trim()) {
              setError("Enter the customer’s name and contact number.");
              return;
            }
            if (isDineIn && !selectedTable) {
              setError("Choose an available table that fits the party.");
              return;
            }
            const prepared = {
              ...order,
              guest: order.guest.trim(),
              phone: order.phone.trim(),
              email: order.email?.trim(),
              address,
              table: selectedTable?.id ?? 0,
              schedule: isDineIn ? { when, people } : { when, payment },
            };
            // Only the Schedule Order action creates a real order. Add Item keeps a draft.
            if (
              (isDineIn || (isPickup && hasItems)) &&
              (event.nativeEvent as SubmitEvent).submitter?.id === "schedule-direct"
            ) {
              onSchedule(prepared);
            } else {
              onItems(prepared);
            }
          }}
        >
          <fieldset className="border-cashier-border min-w-0 border-b pb-[var(--schedule-section-gap)]">
            <legend className="text-cashier-muted mb-[clamp(10px,1.1vw,23px)] font-medium">
              Personal Details
            </legend>
            <div className="grid max-w-[min(100%,52vw)] gap-3 max-lg:max-w-full sm:grid-cols-2 lg:grid-cols-3 lg:gap-[var(--schedule-gap)]">
              <Input
                variant="orderMuted"
                label="Name"
                placeholder="Customer’s name here"
                required
                maxLength={48}
                value={order.guest}
                onChange={(e) => update({ guest: e.target.value })}
              />
              <Input
                variant="orderMuted"
                label="Contact No"
                placeholder="Customer’s contact no here"
                type="tel"
                pattern="[+]?[0-9 ]{7,18}"
                required
                value={order.phone}
                onChange={(e) => update({ phone: e.target.value })}
              />
              <Input
                variant="orderMuted"
                label="E-mail (Optional)"
                placeholder="Customer’s e-mail ID here"
                type="email"
                value={order.email ?? ""}
                onChange={(e) => update({ email: e.target.value })}
              />
            </div>
          </fieldset>
          <fieldset className="border-cashier-border min-w-0 border-b pb-[var(--schedule-section-gap)]">
            <legend className="text-cashier-muted mb-[clamp(10px,1.1vw,23px)] font-medium">
              Date &amp; Time
            </legend>
            {/* A single calendar control is shared between all three booking types. */}
            <div className="grid max-w-[clamp(280px,23.8vw,520px)] grid-cols-2 gap-[var(--schedule-gap)]">
              <CalendarField
                label="Date"
                wrapperClassName="[&>label]:sr-only"
                value={whenDate}
                onChange={(date) => {
                  setDate(date);
                  update({ table: 0 });
                }}
              />
              <Input
                label="Time"
                wrapperClassName={
                  whenTime ? "[&>label]:sr-only" : "cashier-schedule-time-empty [&>label]:sr-only"
                }
                variant="order"
                type="time"
                required
                value={whenTime}
                onChange={(e) => {
                  setTime(e.target.value);
                  update({ table: 0 });
                }}
              />
            </div>
          </fieldset>
          <fieldset className="border-cashier-border min-w-0 border-b pb-[var(--schedule-section-gap)]">
            <legend className="text-cashier-muted mb-[clamp(10px,1.1vw,23px)] font-medium">
              Booking Type
            </legend>
            <div className="flex flex-wrap gap-6">
              {(["Dine In", "Delivery", "Take Away"] as const).map((mode) => (
                <label key={mode} className="flex items-center gap-2">
                  <Input
                    variant="bare"
                    type="radio"
                    name="mode"
                    checked={modeChosen && order.mode === mode}
                    onChange={() => {
                      selectMode(true);
                      update({ mode, table: 0 });
                    }}
                    className="accent-green-700"
                  />
                  {mode === "Take Away" ? "Pick up" : mode}
                </label>
              ))}
            </div>
          </fieldset>
          {isDineIn && (
            <fieldset className="border-cashier-border min-w-0 space-y-3 border-b pb-[var(--schedule-section-gap)]">
              <legend className="text-cashier-muted mb-[clamp(10px,1.1vw,23px)] font-medium">
                Table Details
              </legend>
              <Select
                label="No. of Members"
                variant="order"
                wrapperClassName="max-w-44"
                value={people || ""}
                onChange={(event) => {
                  setPeople(Number(event.target.value));
                  update({ table: 0 });
                }}
                required
              >
                <option value="">Select members</option>
                {Array.from({ length: 12 }, (_, index) => index + 1).map((count) => (
                  <option key={count} value={count}>
                    {count}
                  </option>
                ))}
              </Select>
              <div className="grid max-w-[clamp(460px,38vw,820px)] gap-[clamp(12px,1.5vw,32px)] sm:grid-cols-3">
                {floors.map((name, floor) => {
                  const choices = tableOptions.filter((table) => table.floor === floor);
                  return (
                    <Select
                      key={name}
                      label={name}
                      variant="order"
                      value={selectedTable?.floor === floor ? selectedTable.id : ""}
                      disabled={!choices.length}
                      onChange={(event) => update({ table: Number(event.target.value) })}
                    >
                      <option value="">Select table</option>
                      {choices.map(({ id }) => (
                        <option key={id} value={id}>
                          Table {id}
                        </option>
                      ))}
                    </Select>
                  );
                })}
              </div>
              {people > 0 && isUpcomingBooking(when, new Date()) && !tableOptions.length && (
                <p className="text-cashier-muted">No table fits this party at the selected time.</p>
              )}
            </fieldset>
          )}
          {isDelivery && (
            <fieldset className="border-cashier-border min-w-0 border-b pb-[var(--schedule-section-gap)]">
              <legend className="text-cashier-muted mb-[clamp(10px,1.1vw,23px)] font-medium">
                Delivery Address
              </legend>
              <div className="mb-3 flex flex-wrap gap-4">
                {(
                  [
                    ["new", "New Address"],
                    ["saved", "Saved Address"],
                  ] as const
                ).map(([value, label]) => (
                  <Button
                    key={value}
                    type="button"
                    variant="outline"
                    size="sm"
                    aria-pressed={addressMode === value}
                    disabled={value === "saved" && !savedAddresses.length}
                    onClick={() => {
                      setAddressMode(value);
                      update({ address: "" });
                    }}
                  >
                    {label}
                  </Button>
                ))}
              </div>
              {addressMode === "new" ? (
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-[1fr_2fr_1fr_1fr_2fr] xl:gap-[clamp(12px,1.65vw,34px)]">
                  {addressFields.map(([name, label]) => (
                    <Input
                      key={name}
                      name={name}
                      label={label}
                      variant="order"
                      required
                      inputMode={name === "pincode" ? "numeric" : undefined}
                    />
                  ))}
                </div>
              ) : addressMode === "saved" ? (
                <Select
                  label="Saved delivery address"
                  variant="order"
                  required
                  value={order.address}
                  onChange={(e) => update({ address: e.target.value })}
                >
                  <option value="">Choose an address</option>
                  {savedAddresses.map((address) => (
                    <option key={address}>{address}</option>
                  ))}
                </Select>
              ) : (
                <Input
                  label="Delivery Address"
                  variant="order"
                  required
                  value={order.address}
                  onChange={(e) => update({ address: e.target.value })}
                />
              )}
            </fieldset>
          )}
          {modeChosen && !isDineIn && (
            <fieldset className="border-cashier-border min-w-0 border-b pb-[var(--schedule-section-gap)]">
              <legend className="text-cashier-muted mb-[clamp(10px,1.1vw,23px)] font-medium">
                Payment Method
              </legend>
              <div className="flex flex-wrap gap-5">
                {(["Cash", "UPI", "Card"] as const).map((method) => (
                  <label key={method} className="flex items-center gap-2">
                    <Input
                      variant="bare"
                      type="radio"
                      name="payment"
                      checked={method === payment}
                      onChange={() => setPayment(method)}
                      className="accent-green-700"
                    />
                    {method === "Cash" && order.mode === "Delivery" ? "Cash on Delivery" : method}
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          {error && (
            <p role="alert" className="text-red-700">
              {error}
            </p>
          )}
          <div className="flex flex-wrap gap-4">
            {modeChosen && (
              <Button
                type="submit"
                variant={isPickup ? "outline" : "primary"}
                size="order"
                className="min-h-[var(--schedule-control-height)] min-w-[clamp(140px,19.5vw,410px)]"
                disabled={isDineIn && (missingDetails || !selectedTable)}
              >
                {hasItems ? "Review items" : "Add Item"}
              </Button>
            )}
            {(isDineIn || isPickup || !modeChosen) && (
              <Button
                id="schedule-direct"
                type="submit"
                variant={isDineIn ? "outline" : "primary"}
                size="order"
                className="min-h-[var(--schedule-control-height)] min-w-[clamp(140px,19.5vw,410px)]"
                disabled={missingDetails || (isPickup ? !hasItems : !selectedTable)}
              >
                Schedule Order
              </Button>
            )}
          </div>
        </form>
      ) : (
        <div className="grid gap-4 py-5 lg:grid-cols-2">
          {scheduled.map((item) => (
            <Card
              as="article"
              key={item.id}
              className="border-cashier-border bg-cashier-surface min-w-0 rounded-xl border p-4 break-words"
            >
              <OrderDetails order={item} />
              {tab === "Ongoing" && (
                <Button
                  variant="primary"
                  size="sm"
                  className="mt-3"
                  onClick={() => onComplete(item)}
                >
                  Mark completed
                </Button>
              )}
            </Card>
          ))}
          {!scheduled.length && <p>No {tab.toLowerCase()} scheduled orders.</p>}
        </div>
      )}
    </section>
  );
}
