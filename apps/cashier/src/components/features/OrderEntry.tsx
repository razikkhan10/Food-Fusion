// Order entry, item recommendations and order confirmation.
import { Button, Input, Select } from "@/components/ui/Controls";
import { Bell, ChevronRight, Search, Check } from "lucide-react";
import { useState } from "react";
import {
  dineInMenuOffset,
  floors,
  hasOrderDetails,
  menu,
  modes,
  tables,
  total,
} from "@/modules/orderModel";
import { InvoiceDownload, OrderCart, Quantity } from "@/components/features/OrderCards";
import { Modal, Dialog } from "@/components/ui/Surfaces";
import type { Data, Order, OrderItemDetails, OrderMode } from "@/types/home";
import { DineInMenu } from "@/components/features/DineInMenu";
import { rupees } from "@/utils/format";
import { dineInDishes, recommendations } from "@/modules/catalog";

// Owns the shared order draft and coordinates menu, notes, invoice and submission.

const pill =
  "inline-flex min-h-[clamp(40px,3vw,48px)] items-center justify-center rounded-full px-[clamp(14px,1.45vw,26px)] py-2 text-[clamp(13px,.92vw,16px)] font-medium disabled:cursor-not-allowed";

type Props = {
  draft: Order;
  data: Data;
  tab: "details" | "menu";
  menuCartOpen: boolean;
  setTab: (tab: "details" | "menu") => void;
  onBack: () => void;
  onSave: (order: Order) => void;
  onHome: () => void;
  onOrders: (order: Order) => void;
  onNotifications: () => void;
  onSchedule: (order: Order) => void;
};

function RecommendationsDialog({
  details,
  save,
  close,
}: {
  details?: OrderItemDetails;
  save: (value: OrderItemDetails) => void;
  close: () => void;
}) {
  const [extras, setExtras] = useState(() => details?.extras ?? [recommendations[0]]);
  const [notes, setNotes] = useState(details?.notes ?? "");
  return (
    <Modal
      title="Recommendations"
      close={close}
      className="bg-cashier-surface text-cashier-text m-auto max-h-[calc(100dvh-24px)] w-[min(406px,calc(100vw-24px))] overflow-y-auto rounded-[22px] p-[clamp(20px,2.2vw,42px)] backdrop:bg-black/50 backdrop:backdrop-blur-[2px] [&_h2]:text-[clamp(22px,1.67vw,32px)] [&>div:first-child]:mb-3"
    >
      <p className="text-cashier-muted mb-4 text-sm">Choose add-ons for this item.</p>
      <div className="space-y-3">
        {recommendations.map((extra) => (
          <label key={extra.name} className="flex cursor-pointer items-center gap-3">
            <Input
              variant="bare"
              type="checkbox"
              checked={extras.some((item) => item.name === extra.name)}
              className="size-4 accent-[#6859cd]"
              onChange={(event) =>
                setExtras(
                  event.target.checked
                    ? [...extras, extra]
                    : extras.filter((item) => item.name !== extra.name),
                )
              }
            />
            <span>{extra.name}</span>
            <span className="ml-auto text-[var(--cashier-primary-ink)]">
              {extra.price ? rupees(extra.price) : "Free"}
            </span>
          </label>
        ))}
      </div>
      <label className="border-cashier-border mt-5 block border-t pt-4 text-sm">
        Additional notes (if any)
        <textarea
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="Type Here"
          maxLength={160}
          rows={2}
          className="bg-cashier-raised mt-2 w-full resize-y rounded-xl p-3 outline-offset-2"
        />
      </label>
      <Button
        type="button"
        onClick={() => save({ extras, notes: notes.trim() })}
        variant="primary"
        className={`${pill} mt-4 w-full`}
      >
        Save &amp; Proceed
      </Button>
    </Modal>
  );
}

export function OrderEntry({
  draft,
  data,
  tab,
  menuCartOpen,
  setTab,
  onBack,
  onSave,
  onHome,
  onOrders,
  onNotifications,
  onSchedule,
}: Props) {
  const [order, setOrder] = useState(draft);
  const [detailsSaved, setDetailsSaved] = useState(false);
  const [floor, setFloor] = useState(
    () => tables.find((table) => table.id === draft.table)?.floor ?? 0,
  );
  const [showFloor, setShowFloor] = useState(!draft.table);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [recommend, setRecommend] = useState<number>();
  const [dialog, setDialog] = useState<"history" | "success">();
  const matchedOrders = order.phone.trim()
    ? data.orders.filter(
        (item) =>
          item.id !== order.id &&
          item.phone.replaceAll(" ", "") === order.phone.replaceAll(" ", ""),
      )
    : [];
  const matchingItems = query.trim()
    ? menu
        .map(([name], index) => ({ name, index }))
        .filter(({ name }) => name.toLowerCase().includes(query.trim().toLowerCase()))
        .slice(0, 7)
    : [];
  const cartTotal = total(order.items, order.itemDetails);
  const isDineIn = order.mode === "Dine In";
  const isDelivery = order.mode === "Delivery";
  const detailsComplete = hasOrderDetails(order);
  const canSubmit = detailsSaved && detailsComplete && cartTotal > 0;
  const selectable = tables.filter(
    (table) =>
      table.floor === floor &&
      !data.orders.some((item) => item.table === table.id && item.id !== order.id) &&
      !data.bookings.some((item) => item.table === table.id && new Date(item.when) >= new Date()),
  );

  function change(index: number, delta: number) {
    const count = order.items[index] ?? 0;
    if (delta > 0 && count === 0) setRecommend(index);
    setOrder((current) => {
      const items = Array.from({ length: menu.length }, (_, i) => current.items[i] ?? 0);
      items[index] = Math.max(0, Math.min(99, (items[index] ?? 0) + delta));
      return { ...current, items };
    });
  }

  function editDetails(update: Partial<Order>) {
    setOrder((current) => ({ ...current, ...update }));
    setDetailsSaved(false);
  }

  function saveOrder() {
    if (!canSubmit) return;
    const saved = {
      ...order,
      guest: order.guest.trim(),
      phone: order.phone.trim(),
      email: order.email?.trim(),
      address: isDelivery ? order.address.trim() : "",
      created: order.created || Date.now(),
    };
    onSave(saved);
    setOrder(saved);
    setDialog("success");
  }

  return (
    <>
      <div
        key={tab}
        className="@container flex min-h-0 flex-1 [scrollbar-width:none] flex-col gap-3 overflow-y-auto overscroll-contain pb-6 max-md:pb-20"
      >
        {tab === "menu" ? (
          <DineInMenu
            order={order}
            cartOpen={menuCartOpen}
            change={change}
            editItem={setRecommend}
            onBack={() => setTab("details")}
            onReview={() => setTab("details")}
            onNotifications={onNotifications}
            onSchedule={() => onSchedule(order)}
            canInvoice={canSubmit}
          />
        ) : (
          <>
            <header className="flex shrink-0 flex-col gap-[clamp(10px,1.2vh,18px)]">
              <div className="flex items-center gap-2 text-[clamp(14px,1vw,18px)]">
                <Button
                  type="button"
                  onClick={onBack}
                  className="text-cashier-muted hover:text-[#6859cd]"
                >
                  {isDineIn ? "Book Table" : "New order"}
                </Button>
                <ChevronRight className="text-cashier-muted" size={19} />
                <h1 className="font-medium">Generate Order</h1>
              </div>
              <div className="flex items-center justify-end gap-[clamp(10px,1.2vw,20px)]">
                <p className="flex min-h-[clamp(34px,2.6vw,46px)] items-center rounded-full bg-[var(--cashier-soft)] px-[clamp(14px,1.35vw,30px)] text-[clamp(12px,.8vw,14px)] shadow-md">
                  Order Number - #{order.id}
                </p>
                <Button
                  type="button"
                  aria-label="Order notifications"
                  onClick={onNotifications}
                  className="bg-cashier-warm grid size-[clamp(36px,2.6vw,46px)] place-items-center rounded-full"
                >
                  <Bell className="size-1/2" />
                </Button>
              </div>
            </header>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                if (!detailsComplete) return;
                setDetailsSaved(true);
              }}
              className="border-cashier-border bg-cashier-surface mt-[clamp(2px,.45vw,9px)] shrink-0 rounded-[18px] border p-[clamp(14px,1.5vw,24px)] text-[clamp(13px,.92vw,16px)]"
            >
              <div className="grid gap-x-[clamp(12px,1.5vw,24px)] gap-y-[clamp(12px,1.35vh,20px)] @min-[400px]:grid-cols-2 @min-[650px]:grid-cols-[repeat(2,minmax(0,3fr))_minmax(0,2fr)]">
                <Input
                  label="Name"
                  wrapperClassName="min-w-0"
                  variant="order"
                  placeholder="Customer’s name here"
                  required
                  maxLength={48}
                  value={order.guest}
                  onChange={(event) => editDetails({ guest: event.target.value })}
                />
                <Input
                  label="Contact No"
                  wrapperClassName="min-w-0"
                  variant="order"
                  className="placeholder-shown:bg-cashier-raised placeholder-shown:border-transparent"
                  placeholder="Customer’s contact no here"
                  required
                  type="tel"
                  pattern="[+]?[0-9 ]{7,18}"
                  value={order.phone}
                  onChange={(event) => editDetails({ phone: event.target.value })}
                />
                <label className="min-w-0">
                  Order Type
                  <Select
                    className="mt-1.5"
                    value={order.mode}
                    onChange={(event) => {
                      const mode = event.target.value as OrderMode;
                      editDetails({ mode, table: mode === "Dine In" ? order.table : 0 });
                      if (mode === "Dine In" && !order.table) setShowFloor(true);
                    }}
                  >
                    {modes.map((mode) => (
                      <option key={mode} value={mode}>
                        {mode}
                      </option>
                    ))}
                  </Select>
                </label>
                <Input
                  label="E-mail (Optional)"
                  wrapperClassName="min-w-0"
                  variant="order"
                  className="placeholder-shown:bg-cashier-raised placeholder-shown:border-transparent"
                  placeholder="Customer’s E-mail ID here"
                  type="email"
                  value={order.email ?? ""}
                  onChange={(event) => editDetails({ email: event.target.value })}
                />
                {isDelivery && (
                  <Input
                    label="Delivery Address"
                    wrapperClassName="min-w-0 @min-[400px]:col-span-2"
                    variant="order"
                    className="placeholder-shown:bg-cashier-raised placeholder-shown:border-transparent"
                    placeholder="Customer’s Address here"
                    required
                    autoComplete="street-address"
                    value={order.address}
                    onChange={(event) => editDetails({ address: event.target.value })}
                  />
                )}
                {isDineIn && (
                  <div className="flex min-w-0 flex-wrap gap-3 @min-[400px]:col-span-2">
                    {showFloor && (
                      <label className="w-[clamp(132px,11.9vw,184px)] max-w-full">
                        Floor
                        <Select
                          className="mt-1.5"
                          value={floor}
                          onChange={(event) => {
                            setFloor(Number(event.target.value));
                            editDetails({ table: 0 });
                          }}
                        >
                          {floors.map((name, index) => (
                            <option value={index} key={name}>
                              {name}
                            </option>
                          ))}
                        </Select>
                      </label>
                    )}
                    <label className="w-[clamp(112px,8.7vw,140px)] max-w-full">
                      Table No
                      <Select
                        required
                        className="mt-1.5"
                        value={order.table || ""}
                        onChange={(event) => editDetails({ table: Number(event.target.value) })}
                      >
                        <option value="">Select table</option>
                        {Boolean(order.table) &&
                          !selectable.some((table) => table.id === order.table) && (
                            <option value={order.table}>{order.table}</option>
                          )}
                        {selectable.map(({ id }) => (
                          <option value={id} key={id}>
                            {id}
                          </option>
                        ))}
                      </Select>
                    </label>
                  </div>
                )}
              </div>
              <div className="mt-[clamp(14px,2vh,26px)] flex flex-wrap items-center gap-[clamp(10px,1.5vw,24px)]">
                <Button
                  type="button"
                  onClick={() => setDialog("history")}
                  disabled={!order.phone.trim()}
                  variant="outline"
                  className={`${pill} min-w-[clamp(142px,13vw,220px)]`}
                >
                  View Previous Orders
                </Button>
                <Button
                  type="submit"
                  disabled={detailsSaved || !detailsComplete}
                  variant="primary"
                  className={`${pill} min-w-[clamp(82px,7vw,128px)]`}
                >
                  {detailsSaved ? "Saved" : "Save"}
                </Button>
                {isDineIn && !showFloor && (
                  <Button
                    type="button"
                    onClick={() => setShowFloor(true)}
                    className="text-cashier-muted ml-auto text-xs underline"
                  >
                    Change floor
                  </Button>
                )}
              </div>
            </form>
            <div className="relative mt-[clamp(4px,1.5vh,22px)] flex shrink-0 flex-wrap gap-[clamp(8px,1.3vw,22px)]">
              <Button
                type="button"
                onClick={() => setTab("menu")}
                variant="accent"
                className={`${pill} min-w-[clamp(98px,10vw,168px)] shadow-md`}
              >
                Add Item
              </Button>
              <div className="relative min-w-[150px] flex-1">
                <label className="bg-cashier-warm flex min-h-[clamp(40px,3vw,48px)] items-center gap-3 rounded-full border border-[var(--cashier-primary)] px-[clamp(14px,1.1vw,24px)] py-2.5">
                  <Search size={18} className="text-cashier-muted shrink-0" />
                  <Input
                    variant="bare"
                    type="search"
                    aria-label="Search for items"
                    placeholder="Search for items"
                    className="min-w-0 flex-1 bg-transparent text-[clamp(13px,.95vw,16px)] outline-none placeholder:text-[clamp(12px,.83vw,14px)]"
                    value={query}
                    onFocus={() => setSearchOpen(true)}
                    onKeyDown={(event) => {
                      if (event.key === "Escape") setSearchOpen(false);
                    }}
                    onChange={(event) => {
                      setQuery(event.target.value);
                      setSearchOpen(true);
                    }}
                  />
                </label>
                {searchOpen && query.trim() && (
                  <div className="border-cashier-border bg-cashier-raised absolute z-10 mt-2 max-h-[min(42vh,440px)] w-full [scrollbar-width:none] overflow-y-auto rounded-[18px] border p-2 shadow-lg [&::-webkit-scrollbar]:hidden">
                    {matchingItems.map(({ name, index }) => {
                      const count = order.items[index] ?? 0;
                      const dish = dineInDishes[index - dineInMenuOffset];
                      const unavailable = dish && "unavailable" in dish && dish.unavailable;
                      return (
                        <div
                          key={index}
                          className={[
                            "border-cashier-border flex min-h-[clamp(40px,3.2vh,52px)] items-center justify-between gap-2 border-b px-[clamp(10px,1.2vw,24px)] py-2 text-[clamp(13px,.9vw,16px)] last:border-0",
                            count > 0 && "bg-cashier-warm",
                          ]
                            .filter(Boolean)
                            .join(" ")}
                        >
                          <span>{name}</span>
                          {count ? (
                            <Quantity index={index} count={count} name={name} change={change} />
                          ) : (
                            <Button
                              type="button"
                              aria-label={`Add ${name}`}
                              disabled={unavailable}
                              onClick={() => change(index, 1)}
                              className="border-cashier-border bg-cashier-surface text-cashier-text rounded-md border px-[clamp(10px,1.35vw,29px)] py-1 text-sm disabled:text-stone-400"
                            >
                              ADD
                            </Button>
                          )}
                        </div>
                      );
                    })}
                    {!matchingItems.length && <p className="px-4 py-3 text-sm">No items found.</p>}
                  </div>
                )}
              </div>
            </div>
            <div className="mt-[clamp(4px,1vh,14px)] shrink-0">
              <OrderCart order={order} change={change} editItem={setRecommend} />
            </div>
            <footer className="flex shrink-0 flex-wrap gap-[clamp(10px,1.6vw,26px)] pt-[clamp(8px,1.2vh,18px)]">
              <InvoiceDownload
                order={order}
                disabled={!canSubmit}
                variant="outline"
                className={`${pill} min-w-[clamp(142px,13vw,220px)]`}
              >
                Generate Invoice
              </InvoiceDownload>
              <Button
                type="button"
                disabled={!canSubmit}
                variant="primary"
                className={`${pill} min-w-[clamp(142px,13vw,220px)]`}
                onClick={saveOrder}
              >
                Send To Kitchen
              </Button>
            </footer>
          </>
        )}
      </div>
      {recommend !== undefined && (
        <RecommendationsDialog
          details={order.itemDetails?.[recommend]}
          close={() => setRecommend(undefined)}
          save={(details) => {
            setOrder((current) => ({
              ...current,
              itemDetails: { ...current.itemDetails, [recommend]: details },
            }));
            setRecommend(undefined);
          }}
        />
      )}
      {dialog === "history" && (
        <Modal title="Previous Orders" close={() => setDialog(undefined)}>
          {matchedOrders.length ? (
            <ul className="space-y-2">
              {matchedOrders.map((item) => (
                <li key={item.id} className="bg-cashier-raised rounded-lg p-3">
                  Order #{item.id} · {rupees(total(item.items, item.itemDetails))}
                </li>
              ))}
            </ul>
          ) : (
            <p>No previous orders found for this contact.</p>
          )}
        </Modal>
      )}
      {dialog === "success" && (
        <SuccessDialog orderId={order.id} onHome={onHome} onOrders={() => onOrders(order)} />
      )}
    </>
  );
}

// Shows order confirmation with the existing two follow-up actions.

function SuccessDialog({
  orderId,
  onOrders,
  onHome,
}: {
  orderId: number;
  onOrders: () => void;
  onHome: () => void;
}) {
  return (
    <Dialog
      onDismiss={onHome}
      titleId="dine-success-title"
      className="bg-cashier-surface text-cashier-text m-auto max-h-[calc(100dvh-24px)] w-[min(380px,calc(100vw-24px))] overflow-y-auto rounded-[clamp(16px,1.1vw,22px)] px-[clamp(20px,2.4vw,38px)] pt-[clamp(20px,2.5vw,38px)] pb-[clamp(20px,2.4vw,36px)] text-center backdrop:bg-black/50"
    >
      <span
        aria-hidden="true"
        className="mx-auto grid size-[clamp(64px,5vw,84px)] place-items-center rounded-full bg-[#95d82b] p-1.5 text-white ring-[clamp(3px,.26vw,5px)] ring-[#95d82b] ring-inset"
      >
        <span className="grid size-full place-items-center rounded-full border-[clamp(3px,.26vw,5px)] border-white">
          <Check className="size-[72%]" strokeWidth={2.8} />
        </span>
      </span>
      <h2
        id="dine-success-title"
        className="mt-[clamp(12px,1vw,18px)] text-[clamp(21px,1.5vw,26px)] leading-[1.45] font-semibold"
      >
        Order Generated
        <br />
        Successfully!
      </h2>
      <p className="text-cashier-muted mt-[clamp(8px,.8vw,12px)] text-[clamp(13px,.95vw,16px)]">
        Order #{orderId} was saved in this cashier demo.
      </p>
      <div className="mt-[clamp(14px,1.4vw,23px)] grid gap-[clamp(8px,.8vw,13px)] text-[clamp(14px,.95vw,16px)] font-medium">
        <Button
          type="button"
          onClick={onOrders}
          variant="primary"
          className="min-h-[clamp(40px,3vw,48px)]"
        >
          Go To Orders
        </Button>
        <Button
          type="button"
          onClick={onHome}
          variant="outline"
          className="min-h-[clamp(40px,3vw,48px)]"
        >
          Go To Homepage
        </Button>
      </div>
    </Dialog>
  );
}
