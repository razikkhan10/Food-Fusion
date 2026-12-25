import { InvoiceDownload } from "../billing/InvoiceDownload";
import Image from "next/image";
import { Bell, ChevronLeft, ChevronRight, CircleAlert, Coins, Percent, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { dineInMenuOffset, menu, total } from "../home/model";
import type { Order } from "../home/types/home.types";
import { baseMenuArtwork, categories, dineInDishes } from "./catalog";
import { OrderCart, Quantity, rupees } from "./OrderCart";

const filters = ["All", "Veg", "Non Veg", "Chef’s Special"];

const fullCatalog = [
  ...dineInDishes.map((dish, index) => ({ ...dish, index: dineInMenuOffset + index })),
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
  onSchedule: () => void;
  canInvoice: boolean;
};

export function DineInMenu({
  order,
  cartOpen,
  change,
  editItem,
  onBack,
  onReview,
  onNotifications,
  onSchedule,
  canInvoice,
}: Props) {
  const [filter, setFilter] = useState("All");
  const [category, setCategory] = useState<(typeof categories)[number]["name"]>();
  const [query, setQuery] = useState("");
  const [searchVisible, setSearchVisible] = useState(false);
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
      (!category || dish.category === category) &&
      dish.name.toLowerCase().includes(query.trim().toLowerCase())
    );
  });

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
          <button type="button" className="text-stone-600 hover:text-[#6859cd]" onClick={onBack}>
            Generate Order
          </button>
          <ChevronRight className="text-stone-500" size={16} />
          <h1 className="font-medium">Add Item</h1>
          {cartOpen && (
            <button
              type="button"
              className="ml-auto rounded-full bg-[#ffe9d5] px-3 py-2 text-xs font-medium @min-[600px]:hidden"
              onClick={() => cart.current?.scrollIntoView({ block: "start" })}
            >
              View cart
            </button>
          )}
        </div>
        <div className="mt-[clamp(10px,1.3vh,18px)] flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-[clamp(10px,1.4vh,18px)]">
          <div className="flex flex-wrap gap-[clamp(6px,.8vw,14px)]">
            {filters.map((choice) => (
              <button
                key={choice}
                type="button"
                onClick={() => setFilter(choice)}
                aria-pressed={filter === choice}
                className="rounded-full border border-[#ffe2c9] bg-[#fffaf5] px-[clamp(10px,.78vw,16px)] py-[clamp(5px,.5vw,8px)] text-[clamp(12px,.8vw,14px)] aria-pressed:border-transparent aria-pressed:bg-[#ffe9d5]"
              >
                {choice}
              </button>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-[clamp(8px,.8vw,14px)]">
            <button
              type="button"
              aria-label="Open menu search"
              aria-expanded={searchVisible}
              onClick={() => {
                setSearchVisible(!searchVisible);
                if (searchVisible) setQuery("");
              }}
              className="grid size-[clamp(34px,2.6vw,46px)] place-items-center rounded-full bg-[#f9f1e8]"
            >
              <Search className="size-1/2" strokeWidth={1.7} />
            </button>
            <button
              type="button"
              aria-label="Menu notifications"
              onClick={onNotifications}
              className="grid size-[clamp(34px,2.6vw,46px)] place-items-center rounded-full bg-[#f9f1e8]"
            >
              <Bell className="size-1/2" fill="currentColor" />
            </button>
          </div>
          {searchVisible && (
            <label className="flex w-full items-center gap-2 rounded-full border border-[#d79555] bg-[#faf0e7] px-4 py-2">
              <Search size={17} className="shrink-0" />
              <input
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
            <button
              type="button"
              aria-label="Previous categories"
              onClick={() => categoryStrip.current?.scrollBy({ left: -180, behavior: "smooth" })}
              className="absolute top-[30%] left-0 z-10 grid size-7 place-items-center rounded-full border border-[#d79555] bg-white text-[#ab6529]"
            >
              <ChevronLeft size={16} />
            </button>
            <div
              ref={categoryStrip}
              className="flex [scrollbar-width:none] justify-between gap-3 overflow-x-auto px-[clamp(16px,1vw,22px)] py-1.5"
            >
              {categories.map(({ name, photo }) => (
                <button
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
                      (category ?? "All Menu Items") === name && "ring-2 ring-[#d79555]",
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
                          ? "bg-[#d79555] text-white"
                          : "bg-stone-100 text-stone-700",
                      ].join(" ")}
                    >
                      {fullCatalog.filter((dish) => dish.category === name).length}
                    </span>
                  </span>
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-label="Next categories"
              onClick={() => categoryStrip.current?.scrollBy({ left: 180, behavior: "smooth" })}
              className="absolute top-[30%] right-0 z-10 grid size-7 place-items-center rounded-full bg-[#d79555] text-white"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </section>
        <section className="mt-[clamp(14px,2vh,26px)]">
          <div className="mb-[clamp(8px,1.1vh,14px)] flex items-center justify-between gap-2">
            <h2 className="text-[clamp(17px,1vw,21px)] font-medium">
              {query ? "Search results" : (category ?? "All Menu Items")}
            </h2>
            <button
              type="button"
              onClick={() => {
                setCategory(undefined);
                setFilter("All");
                setQuery("");
              }}
              className="flex items-center gap-1 text-[clamp(12px,.8vw,14px)] text-stone-600"
            >
              View all items <ChevronRight size={18} />
            </button>
          </div>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,clamp(160px,10.4vw,220px)),1fr))] gap-[clamp(8px,.85vw,16px)]">
            {dishes.map((dish) => {
              const { name, index, photo, price } = dish;
              const count = order.items[index] ?? 0;
              const unavailable = dish.unavailable;
              return (
                <article
                  key={index}
                  className={[
                    "flex min-h-[clamp(104px,6.2vw,126px)] min-w-0 flex-col justify-between gap-2 rounded-xl border bg-white p-[clamp(7px,.52vw,10px)] shadow-md",
                    count > 0 ? "border-[#d79555]" : "border-stone-200",
                  ].join(" ")}
                >
                  <div className="flex min-w-0 items-center gap-[clamp(6px,.6vw,10px)]">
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
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    {count ? (
                      <Quantity {...{ index, count, name, change }} />
                    ) : (
                      <button
                        type="button"
                        disabled={unavailable}
                        onClick={() => change(index, 1)}
                        aria-label={`Add ${name}`}
                        className="min-h-[clamp(28px,2.15vw,36px)] w-[42%] rounded-md bg-[#ffe7d1] px-2 py-1 text-[clamp(12px,.73vw,14px)] disabled:bg-stone-100 disabled:text-stone-500"
                      >
                        ADD
                      </button>
                    )}
                    <span className="text-[clamp(13px,.85vw,16px)] font-medium">
                      {rupees(price)}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
          {!dishes.length && (
            <p className="py-5 text-sm text-stone-600">No menu items match this selection.</p>
          )}
        </section>
      </div>
      {cartOpen && (
        <aside
          aria-label="Order cart"
          ref={cart}
          className="flex min-w-0 [scrollbar-width:none] flex-col overflow-y-auto overscroll-contain rounded-2xl border border-stone-200 bg-white text-[clamp(13px,.9vw,16px)] shadow-md @min-[600px]:sticky @min-[600px]:top-0 @min-[600px]:max-h-[calc(100dvh-3rem)] [&::-webkit-scrollbar]:hidden"
        >
          <div className="bg-[#ffe9d5] p-[clamp(10px,.85vw,16px)]">
            <div className="flex flex-wrap justify-between gap-2">
              <span>
                <span className="text-stone-600">For:</span>{" "}
                <strong className="font-medium">{order.guest || "Guest"}</strong>
              </span>
              <span>
                <span className="text-stone-600">Table No</span>{" "}
                <strong className="ml-1 font-medium">{order.table || "—"}</strong>
              </span>
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <p className="text-stone-600">
                Order No: <strong className="font-medium text-black">#{order.id}</strong>
              </p>
              <span
                className="rounded-xl bg-white px-4 py-1 text-xs tabular-nums xl:text-sm"
                aria-label="Time in menu"
              >
                {elapsed}
              </span>
            </div>
          </div>
          <div className="flex min-h-0 flex-1 flex-col p-[clamp(10px,.85vw,16px)]">
            <div className="flex justify-between gap-1 rounded-xl bg-[#fff1e5] p-1 text-[clamp(11px,.73vw,14px)]">
              <span className="rounded-md bg-white px-2 py-1">Dine In</span>
              <span className="px-1 py-1 text-stone-500">Take Away</span>
              <span className="px-1 py-1 text-stone-500">Delivery</span>
            </div>
            <div className="my-3 grid grid-cols-3 gap-1 border-b border-stone-100 pb-2 text-center text-[clamp(11px,.73vw,14px)]">
              <span>
                <Percent
                  aria-hidden="true"
                  className="mx-auto mb-0.5 size-4 rounded-full bg-rose-600 p-0.5 text-white"
                />
                Discount &amp;
                <br />
                Offers
              </span>
              <span className="text-stone-500">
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
            <OrderCart {...{ order, change, editItem }} compact summary={false} />
            <div className="flex items-center justify-between gap-2 rounded-md bg-[#f8f8f8] px-2 py-2 text-[clamp(11px,.74vw,13px)]">
              <span className="flex items-center gap-1.5">
                <Percent aria-hidden="true" size={15} /> Food Fest Friday (−20%)
              </span>
              <button
                type="button"
                disabled
                title="Offers are not connected in this demo"
                className="rounded bg-white px-2 py-0.5 text-stone-600"
              >
                Apply
              </button>
            </div>
            <div className="mt-2 flex justify-between gap-2 text-[clamp(12px,.8vw,15px)]">
              <span className="text-stone-500">
                Subtotal ({order.items.filter((quantity) => quantity > 0).length} items)
              </span>
              <span className="font-medium">{rupees(total(order.items, order.itemDetails))}</span>
            </div>
            <div className="mt-2 flex justify-between gap-2 text-[clamp(12px,.8vw,15px)]">
              <span className="text-stone-500">Tax (10% estimate)</span>
              <span className="font-medium">{rupees(estimatedTax)}</span>
            </div>
            <button
              type="button"
              onClick={onReview}
              className="mt-2 self-end text-sm text-[#6859cd] underline"
            >
              Review Cart
            </button>
            <div className="mt-auto grid gap-[clamp(8px,.85vw,16px)] pt-3 text-[clamp(13px,.92vw,16px)] font-medium">
              <button
                type="button"
                onClick={onSchedule}
                className="min-h-[clamp(38px,2.9vw,46px)] rounded-full bg-[#d79555] px-4 text-white"
              >
                Schedule Order
              </button>
              <button
                type="button"
                disabled
                className="min-h-[clamp(38px,2.9vw,46px)] rounded-full border border-stone-200 px-4 text-stone-500"
              >
                Save &amp; Settle Bill
              </button>
              <InvoiceDownload
                order={order}
                disabled={!canInvoice}
                className="min-h-[clamp(38px,2.9vw,46px)] rounded-full border border-stone-200 px-4 disabled:text-stone-500"
              >
                Generate Invoice
              </InvoiceDownload>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
