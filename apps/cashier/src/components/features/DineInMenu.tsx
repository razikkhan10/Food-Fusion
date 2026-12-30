// Renders food cards, category filters and the order cart.
import { Card, Dialog } from "@/components/ui/Surfaces";

import { Button, Input } from "@/components/ui/Controls";

import { InvoiceDownload, OrderCart, Quantity } from "@/components/features/OrderCards";
import Image from "next/image";
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  Coins,
  Percent,
  Search,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { dineInMenuOffset, menu, modes, total } from "@/modules/orderModel";
import type { Order } from "@/types/home";
import { baseMenuArtwork, categories, dineInDishes } from "@/modules/catalog";
import { rupees } from "@/utils/format";

// Keep the menu filter labels and pictured catalogue shared across every order type.
const filters = ["All", "Veg", "Non Veg", "Chef’s Special"];

const fullCatalog = [
  ...dineInDishes.map((dish, index) => ({
    ...dish,
    index: dineInMenuOffset + index,
  })),
  ...menu.slice(0, dineInMenuOffset).flatMap(([name, price], index) => {
    const artwork = baseMenuArtwork[name];
    return artwork ? [{ ...artwork, index, name, price }] : [];
  }),
];
type Props = {
  order: Order;
  cartOpen: boolean;
  change: (index: number, amount: number) => void;
  editItem: (index: number) => void;
  onBack: () => void;
  onReview: () => void;
  onNotifications: () => void;
  onSubmit: () => void;
  canSubmit: boolean;
  submitError: string;
};

// Offer the same food catalogue, item controls and cart for all order types.
export function DineInMenu({
  order,
  cartOpen,
  change,
  editItem,
  onBack,
  onReview,
  onNotifications,
  onSubmit,
  canSubmit,
  submitError,
}: Props) {
  const [filter, setFilter] = useState("All");
  const [category, setCategory] = useState<(typeof categories)[number]["name"] | undefined>(
    order.schedule ? "Starters" : undefined,
  );
  const [query, setQuery] = useState("");
  const [searchVisible, setSearchVisible] = useState(false);
  const [preview, setPreview] = useState<number>();
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const enteredAt = Date.now();
    const timer = window.setInterval(
      () => setSeconds(Math.floor((Date.now() - enteredAt) / 1000)),
      1000,
    );
    return () => window.clearInterval(timer);
  }, []);
  const elapsed = `${String(Math.floor(seconds / 60)).padStart(2, "0")} : ${String(seconds % 60).padStart(2, "0")}`;
  const categoryStrip = useRef<HTMLDivElement>(null);
  const cart = useRef<HTMLElement>(null);
  const estimatedTax = Math.round(total(order.items, order.itemDetails) * 10) / 100;
  const dishes = fullCatalog.filter((dish) => {
    if (filter === "Veg" && dish.nonVeg) return false;
    if (filter === "Non Veg" && !dish.nonVeg) return false;
    if (filter === "Chef’s Special" && !dish.featured) return false;
    return (
      (query.trim() || !category || dish.category === category) &&
      dish.name.toLowerCase().includes(query.trim().toLowerCase())
    );
  });

  // Carousel positions follow the currently filtered list of dishes.
  const previewPosition = dishes.findIndex(({ index }) => index === preview);

  return (
    <div
      className={[
        "grid min-w-0 items-start gap-[clamp(12px,1.3vw,24px)] pb-4",
        cartOpen &&
          "@min-[600px]:grid-cols-[minmax(0,1fr)_minmax(220px,29%)] @min-[1100px]:grid-cols-[minmax(0,1fr)_minmax(270px,28%)]",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-[clamp(6px,.7vw,12px)] text-[clamp(14px,1vw,18px)]">
          <Button
            type="button"
            className="text-cashier-muted hover:text-[#6859cd]"
            onClick={onBack}
          >
            Generate Order
          </Button>
          <ChevronRight className="text-cashier-muted" size={16} />
          <h1 className="font-medium">
            {order.schedule && order.mode !== "Dine In" ? "Menu" : "Add Item"}
          </h1>
          {cartOpen && (
            <Button
              type="button"
              className="ml-auto rounded-full bg-[var(--cashier-soft)] px-3 py-2 text-xs font-medium @min-[600px]:hidden"
              onClick={() => cart.current?.scrollIntoView({ block: "start" })}
            >
              View cart
            </Button>
          )}
        </div>
        <div className="border-cashier-border mt-[clamp(10px,1.3vh,18px)] flex flex-wrap items-center justify-between gap-3 border-b pb-[clamp(10px,1.4vh,18px)]">
          <div className="flex flex-wrap gap-[clamp(6px,.8vw,14px)]">
            {filters.map((choice) => (
              <Button
                key={choice}
                type="button"
                onClick={() => setFilter(choice)}
                aria-pressed={filter === choice}
                className="bg-cashier-warm rounded-full border border-[#ffe2c9] px-[clamp(10px,.78vw,16px)] py-[clamp(5px,.5vw,8px)] text-[clamp(12px,.8vw,14px)] aria-pressed:border-transparent aria-pressed:bg-[var(--cashier-soft)]"
              >
                {choice}
              </Button>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-[clamp(8px,.8vw,14px)]">
            <Button
              type="button"
              aria-label="Open menu search"
              aria-expanded={searchVisible}
              onClick={() => {
                setSearchVisible(!searchVisible);
                if (searchVisible) setQuery("");
              }}
              className="bg-cashier-warm grid size-[clamp(34px,2.6vw,46px)] place-items-center rounded-full"
            >
              <Search className="size-1/2" strokeWidth={1.7} />
            </Button>
            <Button
              type="button"
              aria-label="Menu notifications"
              onClick={onNotifications}
              className="bg-cashier-warm grid size-[clamp(34px,2.6vw,46px)] place-items-center rounded-full"
            >
              <Bell className="size-1/2" fill="currentColor" />
            </Button>
          </div>
          {searchVisible && (
            <label className="bg-cashier-warm flex w-full items-center gap-2 rounded-full border border-[var(--cashier-primary)] px-4 py-2">
              <Search size={17} className="shrink-0" />
              <Input
                variant="bare"
                autoFocus
                type="search"
                aria-label="Search menu"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="min-w-0 flex-1 bg-transparent outline-none"
                placeholder="Search menu"
              />
            </label>
          )}
        </div>
        <section className="mt-[clamp(12px,1.25vh,18px)]">
          <h2 className="mb-[clamp(8px,.85vh,12px)] text-[clamp(17px,1vw,21px)] font-medium">
            Categories
          </h2>
          <div className="relative">
            <Button
              type="button"
              aria-label="Previous categories"
              onClick={() =>
                categoryStrip.current?.scrollBy({
                  left: -180,
                  behavior: "smooth",
                })
              }
              className="bg-cashier-surface absolute top-[30%] left-0 z-10 grid size-7 place-items-center rounded-full border border-[var(--cashier-primary)] text-[var(--cashier-primary-ink)]"
            >
              <ChevronLeft size={16} />
            </Button>
            <div
              ref={categoryStrip}
              className="flex justify-between gap-3 overflow-x-auto px-[clamp(16px,1vw,22px)] py-1.5"
            >
              {categories.map(({ name, photo }) => (
                <Button
                  key={name}
                  type="button"
                  aria-pressed={category === name}
                  onClick={() => setCategory(category === name ? undefined : name)}
                  className="flex shrink-0 flex-col items-center gap-[clamp(5px,.6vw,10px)] text-[clamp(12px,.82vw,15px)]"
                >
                  <Image
                    src={photo}
                    alt=""
                    className={[
                      "size-[clamp(46px,3.7vw,68px)] rounded-xl object-cover shadow-sm",
                      (category ?? "All Menu Items") === name &&
                        "ring-2 ring-[var(--cashier-primary)]",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  />
                  <span className="flex items-center gap-2 whitespace-nowrap">
                    {name}
                    <span
                      className={[
                        "rounded-md px-1.5 py-0.5 text-[.66em]",
                        (category ?? "All Menu Items") === name
                          ? "bg-[var(--cashier-primary)] text-white"
                          : "bg-cashier-raised text-cashier-text",
                      ].join(" ")}
                    >
                      {fullCatalog.filter((dish) => dish.category === name).length}
                    </span>
                  </span>
                </Button>
              ))}
            </div>
            <Button
              type="button"
              aria-label="Next categories"
              onClick={() =>
                categoryStrip.current?.scrollBy({
                  left: 180,
                  behavior: "smooth",
                })
              }
              className="absolute top-[30%] right-0 z-10 grid size-7 place-items-center rounded-full bg-[var(--cashier-primary)] text-white"
            >
              <ChevronRight size={16} />
            </Button>
          </div>
        </section>
        <section className="mt-[clamp(14px,2vh,26px)]">
          <div className="mb-[clamp(8px,1.1vh,14px)] flex items-center justify-between gap-2">
            <h2 className="text-[clamp(17px,1vw,21px)] font-medium">
              {query ? "Search results" : (category ?? "All Menu Items")}
            </h2>
            <Button
              type="button"
              onClick={() => setPreview(dishes[0]?.index)}
              disabled={!dishes.length}
              className="text-cashier-muted flex items-center gap-1 text-[clamp(12px,.8vw,14px)]"
            >
              View all detailed <ChevronRight size={18} />
            </Button>
          </div>
          <div
            className={
              order.schedule
                ? "grid grid-cols-1 gap-[clamp(8px,.85vw,16px)] @min-[400px]:grid-cols-2 @min-[780px]:grid-cols-3"
                : "grid grid-cols-[repeat(auto-fill,minmax(min(100%,clamp(160px,10.4vw,220px)),1fr))] gap-[clamp(8px,.85vw,16px)]"
            }
          >
            {dishes.map((dish) => {
              const { name, index, photo, price } = dish;
              const count = order.items[index] ?? 0;
              const unavailable = dish.unavailable;
              return (
                <Card
                  as="article"
                  key={index}
                  className={[
                    "bg-cashier-surface flex min-h-[clamp(104px,6.2vw,126px)] min-w-0 flex-col justify-between gap-2 rounded-xl border p-[clamp(7px,.52vw,10px)] shadow-md",
                    count > 0 ? "border-[var(--cashier-primary)]" : "border-cashier-border",
                  ].join(" ")}
                >
                  <Button
                    type="button"
                    onClick={() => setPreview(index)}
                    aria-label={`View details for ${name}`}
                    className="flex min-w-0 items-center gap-[clamp(6px,.6vw,10px)] text-left"
                  >
                    <Image
                      src={photo}
                      alt={name}
                      sizes="72px"
                      className={[
                        "h-[clamp(42px,3.05vw,58px)] w-[clamp(52px,3.8vw,72px)] shrink-0 rounded-md object-cover",
                        unavailable && "grayscale",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    />
                    <div className="min-w-0">
                      <p
                        className={[
                          "mb-[clamp(3px,.4vw,6px)] ml-5 rounded-sm px-1 text-[clamp(10px,.7vw,12px)]",
                          unavailable ? "bg-rose-50 text-rose-700" : "bg-green-50 text-green-700",
                        ].join(" ")}
                      >
                        {unavailable ? "Unavailable" : "• Available"}
                      </p>
                      <h3 className="text-[clamp(12px,.83vw,15px)] leading-snug font-medium [overflow-wrap:anywhere]">
                        {name}
                      </h3>
                    </div>
                  </Button>
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <DishAction dish={dish} count={count} change={change} />
                    <span className="text-[clamp(13px,.85vw,16px)] font-medium">
                      {rupees(price)}
                    </span>
                  </div>
                </Card>
              );
            })}
          </div>
          {!dishes.length && (
            <p className="text-cashier-muted py-5 text-sm">No menu items match this selection.</p>
          )}
        </section>
      </div>
      {cartOpen && (
        <aside
          aria-label="Order cart"
          ref={cart}
          className="border-cashier-border bg-cashier-surface flex min-w-0 flex-col overflow-hidden rounded-2xl border text-[clamp(13px,.9vw,16px)] shadow-md @min-[600px]:sticky @min-[600px]:top-0 @min-[600px]:max-h-[calc(100dvh-3rem)]"
        >
          <div className="bg-[var(--cashier-soft)] p-[clamp(10px,.85vw,16px)]">
            <div className="flex flex-wrap justify-between gap-2">
              <span>
                <span className="text-cashier-muted">For:</span>{" "}
                <strong className="font-medium">{order.guest || "Guest"}</strong>
              </span>
              {order.mode === "Dine In" && (
                <span>
                  <span className="text-cashier-muted">Table No</span>{" "}
                  <strong className="ml-1 font-medium">{order.table || "—"}</strong>
                </span>
              )}
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              {order.id > 0 && (
                <p className="text-cashier-muted">
                  Order No: <strong className="text-cashier-text font-medium">#{order.id}</strong>
                </p>
              )}
              <span
                className="bg-cashier-surface rounded-xl px-4 py-1 text-xs tabular-nums xl:text-sm"
                aria-label="Time in menu"
              >
                {elapsed}
              </span>
            </div>
          </div>
          {/* Keep totals scrollable and order actions in reach at every viewport. */}
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-[clamp(10px,.85vw,16px)]">
              <div className="bg-cashier-warm flex justify-between gap-1 rounded-xl p-1 text-[clamp(11px,.73vw,14px)]">
                {modes.map((mode) => (
                  <span
                    key={mode}
                    aria-current={order.mode === mode ? "true" : undefined}
                    className={
                      order.mode === mode
                        ? "bg-cashier-surface rounded-md px-2 py-1"
                        : "text-cashier-muted px-1 py-1"
                    }
                  >
                    {mode}
                  </span>
                ))}
              </div>
              <div className="border-cashier-border my-3 grid grid-cols-3 gap-1 border-b pb-2 text-center text-[clamp(11px,.73vw,14px)]">
                <span>
                  <Percent
                    aria-hidden="true"
                    className="mx-auto mb-0.5 size-4 rounded-full bg-rose-600 p-0.5 text-white"
                  />
                  Discount &amp;
                  <br />
                  Offers
                </span>
                <span className="text-cashier-muted">
                  <Coins
                    aria-hidden="true"
                    className="mx-auto mb-0.5 size-4 rounded-full bg-yellow-400 p-0.5 text-white"
                  />
                  Reward
                  <br />
                  Points
                </span>
                <span>
                  <CircleAlert
                    aria-hidden="true"
                    className="mx-auto mb-0.5 size-4 rounded-full bg-yellow-400 p-0.5 text-white"
                  />
                  Payment
                  <br />
                  Pending
                </span>
              </div>
              {order.schedule && (
                <dl className="border-cashier-border mb-2 space-y-1 border-b pb-2 text-sm">
                  <dt className="text-cashier-muted">
                    {order.mode === "Dine In"
                      ? "Reservation time"
                      : order.mode === "Delivery"
                        ? "Delivery time"
                        : "Pick up time"}
                  </dt>
                  <dd>
                    {new Date(order.schedule.when).toLocaleString("en-IN", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </dd>
                  {order.schedule.people && (
                    <>
                      <dt className="text-cashier-muted">Party size</dt>
                      <dd>{order.schedule.people} guests</dd>
                    </>
                  )}
                  {order.schedule.payment && (
                    <>
                      <dt className="text-cashier-muted">Payment method</dt>
                      <dd>
                        {order.schedule.payment === "Cash" && order.mode === "Delivery"
                          ? "Cash on Delivery"
                          : order.schedule.payment}
                      </dd>
                    </>
                  )}
                </dl>
              )}
              {order.mode === "Delivery" && (
                <dl className="border-cashier-border mb-2 grid gap-1 border-b pb-2 text-sm break-words">
                  <dt className="text-cashier-muted">Delivery Address</dt>
                  <dd>{order.address.trim() || "Add an address in Generate Order"}</dd>
                </dl>
              )}
              <OrderCart {...{ order, change, editItem }} compact summary={false} />
              <div className="bg-cashier-raised flex items-center justify-between gap-2 rounded-md px-2 py-2 text-[clamp(11px,.74vw,13px)]">
                <span className="flex items-center gap-1.5">
                  <Percent aria-hidden="true" size={15} /> Food Fest Friday (−20%)
                </span>
                <Button
                  type="button"
                  disabled
                  title="Offers are not connected in this demo"
                  className="bg-cashier-surface text-cashier-muted rounded px-2 py-0.5"
                >
                  Apply
                </Button>
              </div>
              <div className="mt-2 flex justify-between gap-2 text-[clamp(12px,.8vw,15px)]">
                <span className="text-cashier-muted">
                  Subtotal ({order.items.filter((quantity) => quantity > 0).length} items)
                </span>
                <span className="font-medium">{rupees(total(order.items, order.itemDetails))}</span>
              </div>
              <div className="mt-2 flex justify-between gap-2 text-[clamp(12px,.8vw,15px)]">
                <span className="text-cashier-muted">Tax (10% estimate)</span>
                <span className="font-medium">{rupees(estimatedTax)}</span>
              </div>
              <Button
                type="button"
                onClick={onReview}
                className="mt-2 self-end text-sm text-[#6859cd] underline"
              >
                Review Cart
              </Button>
              {submitError && (
                <p role="alert" className="text-red-700">
                  {submitError}
                </p>
              )}
            </div>
            <div className="bg-cashier-surface grid shrink-0 gap-[clamp(8px,.85vw,16px)] p-[clamp(10px,.85vw,16px)] text-[clamp(13px,.92vw,16px)] font-medium">
              <Button
                type="button"
                onClick={onSubmit}
                disabled={!canSubmit}
                variant="primary"
                className="min-h-[clamp(38px,2.9vw,46px)]"
              >
                {order.schedule ? "Schedule Order" : "Send To Kitchen"}
              </Button>
              <Button
                type="button"
                disabled
                className="border-cashier-border text-cashier-muted min-h-[clamp(38px,2.9vw,46px)] rounded-full border px-4"
              >
                Save &amp; Settle Bill
              </Button>
              <InvoiceDownload
                order={order}
                disabled={!canSubmit}
                variant="outline"
                className="min-h-[clamp(38px,2.9vw,46px)]"
              >
                Generate Invoice
              </InvoiceDownload>
            </div>
          </div>
        </aside>
      )}
      {previewPosition >= 0 && (
        <Dialog
          title="Item details"
          onDismiss={() => setPreview(undefined)}
          className="text-cashier-text m-auto max-h-[94dvh] w-[min(96vw,1460px)] overflow-auto bg-transparent p-2 backdrop:bg-black/50 backdrop:backdrop-blur-[2px]"
        >
          {/* Side dishes frame the larger selected card. Tablet and desktop share the layout. */}
          <div className="relative grid grid-cols-1 items-center gap-[clamp(12px,2vw,48px)] px-12 py-5 md:grid-cols-[1fr_1.14fr_1fr] lg:px-[5vw]">
            {[-1, 0, 1].map((offset) => {
              const dish = dishes[previewPosition + offset];
              if (!dish) return <div key={offset} className="hidden md:block" aria-hidden="true" />;
              return (
                <Card
                  as="article"
                  key={offset}
                  className={
                    offset === 0
                      ? "bg-cashier-surface relative overflow-hidden rounded-[clamp(14px,1.35vw,28px)] border-2 border-white shadow-xl"
                      : "bg-cashier-surface hidden overflow-hidden rounded-[clamp(14px,1.35vw,28px)] border-2 border-white md:block"
                  }
                >
                  <Image
                    src={dish.photo}
                    alt={dish.name}
                    sizes="(min-width: 768px) 320px, 90vw"
                    className={`aspect-[16/10] w-full object-cover ${dish.unavailable ? "grayscale" : ""}`}
                  />
                  {offset === 0 && (
                    <Button
                      type="button"
                      aria-label="Close item details"
                      onClick={() => setPreview(undefined)}
                      className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-black/40 text-white"
                    >
                      <X aria-hidden="true" size={20} />
                    </Button>
                  )}
                  <div className="space-y-3 p-[clamp(12px,1.15vw,25px)]">
                    <div className="flex flex-wrap justify-between gap-1">
                      <h3 className="font-semibold">{dish.name}</h3>
                      <span className={dish.unavailable ? "text-rose-700" : "text-green-700"}>
                        {dish.unavailable ? "Unavailable" : "Available"}
                      </span>
                    </div>
                    <p className="text-cashier-muted">
                      {dish.category} · {dish.nonVeg ? "Non Veg" : "Veg"}
                    </p>
                    {dish.description && (
                      <p className="text-cashier-muted text-[clamp(12px,.85vw,17px)] leading-relaxed">
                        {dish.description}
                      </p>
                    )}
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold">{rupees(dish.price)}</span>
                      <DishAction
                        dish={dish}
                        count={order.items[dish.index] ?? 0}
                        change={(index, amount) => {
                          // Use the shared cart action. Close this dialog before opening item recommendations.
                          if (amount > 0 && !order.items[index]) setPreview(undefined);
                          change(index, amount);
                        }}
                      />
                    </div>
                  </div>
                </Card>
              );
            })}
            <Button
              type="button"
              aria-label="Previous"
              variant="outline"
              className="bg-cashier-surface absolute top-1/2 left-0 grid size-[clamp(40px,4vw,78px)] -translate-y-1/2 place-items-center p-0"
              disabled={previewPosition === 0}
              onClick={() => setPreview(dishes[previewPosition - 1]?.index)}
            >
              <ChevronLeft aria-hidden="true" className="size-1/2" />
            </Button>
            <Button
              type="button"
              aria-label="Next"
              variant="primary"
              className="absolute top-1/2 right-0 grid size-[clamp(40px,4vw,78px)] -translate-y-1/2 place-items-center p-0"
              disabled={previewPosition === dishes.length - 1}
              onClick={() => setPreview(dishes[previewPosition + 1]?.index)}
            >
              <ChevronRight aria-hidden="true" className="size-1/2" />
            </Button>
          </div>
        </Dialog>
      )}
    </div>
  );
}

// Reuse the same Add and quantity controls in the grid and item-details carousel.
function DishAction({
  dish,
  count,
  change,
}: {
  dish: (typeof fullCatalog)[number];
  count: number;
  change: Props["change"];
}) {
  if (count) return <Quantity index={dish.index} count={count} name={dish.name} change={change} />;

  return (
    <Button
      type="button"
      disabled={dish.unavailable}
      aria-label={`Add ${dish.name}`}
      onClick={() => change(dish.index, 1)}
      className="disabled:bg-cashier-raised disabled:text-cashier-muted min-h-8 rounded-md bg-[var(--cashier-soft)] px-3 py-1 text-xs"
    >
      ADD
    </Button>
  );
}
