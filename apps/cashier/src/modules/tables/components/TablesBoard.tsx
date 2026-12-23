import Image from "next/image";
import { CalendarClock, Check, ChevronLeft, Menu, ReceiptText, Search } from "lucide-react";
import { field, tables } from "../../home/model";
import { HomeIcon } from "../../home/HomeIcon";
import tableArtwork from "../../home/assets/table.png";
import type { HomeController } from "../../home/hooks/useHome";

const groups = [
  { seats: 2, title: "Table for 2 members" },
  { seats: 4, title: "Table for 4 members" },
  { seats: 12, title: "Table for Family" },
];

export function TablesBoard({
  data,
  create,
  view,
  schedule,
  drawer,
  popup,
  q,
  search,
  searching,
  showSearch,
  onBack,
}: HomeController & { onBack: () => void }) {
  const query = q.trim().toLowerCase();
  const now = new Date();
  const cards = [...tables]
    .sort((first, second) => first.id - second.id)
    .map((table) => {
      const order = data.orders.find((item) => item.table === table.id);
      const reservation = data.bookings.find(
        (item) => item.table === table.id && new Date(item.when) >= now,
      );
      const status = order ? "Active" : reservation ? "Reserved" : "Available";
      const guest = order?.guest ?? reservation?.guest;
      return { ...table, order, reservation, status, guest };
    })
    .filter(({ id, status, guest }) =>
      `table ${id} ${status} ${guest ?? ""}`.toLowerCase().includes(query),
    );

  return (
    <>
      <header className="shrink-0 border-b border-stone-200 pb-3 sm:pb-[clamp(18px,2.1vh,30px)]">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-label="Open navigation"
            className="p-1 md:hidden"
            onClick={() => drawer(true)}
          >
            <Menu size={21} />
          </button>
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to Home"
            className="hidden rounded-md p-1 md:inline-flex"
          >
            <ChevronLeft size={20} />
          </button>
          <h1 className="text-[clamp(20px,1.35vw,27px)] leading-none font-medium">Tables</h1>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[clamp(14px,1.3vw,25px)] leading-tight font-medium">
            All tables · Available, active and reserved
          </p>
          <div className="ml-auto flex gap-2 sm:gap-4">
            <button
              type="button"
              aria-label="Search tables"
              aria-expanded={searching}
              className="grid size-[clamp(36px,3.3vw,64px)] place-items-center rounded-full bg-[#f9ecdf]"
              onClick={() => {
                showSearch(!searching);
                if (searching) search("");
              }}
            >
              <Search className="size-1/2" />
            </button>
            <button
              type="button"
              aria-label="Notifications"
              className="grid size-[clamp(36px,3.3vw,64px)] place-items-center rounded-full bg-[#f9ecdf]"
              onClick={() => popup("Notifications")}
            >
              <HomeIcon name="bell" className="size-full" />
            </button>
          </div>
        </div>
        {searching && (
          <input
            type="search"
            autoFocus
            aria-label="Filter tables"
            placeholder="Search by table, status or guest"
            className={`${field} mt-3`}
            value={q}
            onChange={(event) => search(event.target.value)}
          />
        )}
      </header>
      <div className="min-h-0 flex-1 [scrollbar-width:none] overflow-y-auto overscroll-contain pb-24 xl:pb-10 [&::-webkit-scrollbar]:hidden">
        {groups.map(({ seats, title }) => {
          const group = cards.filter((table) => table.seats === seats);
          if (group.length === 0) return null;
          return (
            <section
              key={seats}
              className="border-b border-stone-200 pt-[clamp(14px,2.05vh,30px)] first:pt-[clamp(18px,2.6vh,38px)]"
            >
              <div className="mb-[clamp(12px,1.2vh,17px)] flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                <h2 className="flex min-h-[clamp(26px,3.3vh,45px)] items-center text-[clamp(17px,1.75vw,30px)] leading-none font-medium">
                  {title}
                </h2>
                {seats === 12 && (
                  <span className="text-[clamp(12px,1.08vw,21px)] text-stone-600">
                    Max capacity 12 members
                  </span>
                )}
              </div>
              <div className="grid max-w-[calc(6*var(--table-card)+5*var(--table-gap))] grid-cols-[repeat(auto-fill,minmax(min(100%,108px),1fr))] gap-x-[var(--table-gap)] gap-y-[clamp(10px,1.2vh,16px)] [--table-card:clamp(116px,11.33vw,201px)] [--table-gap:clamp(12px,1.25vw,24px)] sm:grid-cols-[repeat(auto-fill,minmax(min(100%,var(--table-card)),var(--table-card)))] min-[125rem]:[--table-card:210px]">
                {group.map(({ id, status, guest, order, reservation }) => (
                  <button
                    key={id}
                    type="button"
                    aria-label={`Table ${id}, ${status}${guest ? `, ${guest}` : ""}`}
                    onClick={() => {
                      if (order) view(order);
                      else if (reservation) schedule(reservation);
                      else create(id);
                    }}
                    className={[
                      "relative grid aspect-[210/225] min-w-0 grid-rows-[1fr_auto] items-center rounded-[17.23px] border px-[10%] pt-[7%] pb-[9%] text-center focus-visible:outline-2",
                      status === "Available"
                        ? "border-stone-500 bg-white"
                        : "border-transparent bg-[#ffead5]",
                      status === "Active" && "shadow-[0_5px_10px_#0002]",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {status === "Active" && (
                      <span
                        aria-hidden="true"
                        className="absolute top-[6%] right-[7%] grid size-[clamp(15px,1.2vw,23px)] place-items-center rounded-full border border-lime-600 bg-lime-500 text-white ring-1 ring-white ring-inset"
                      >
                        <Check className="size-[72%]" />
                      </span>
                    )}
                    {status === "Reserved" && (
                      <CalendarClock
                        aria-hidden="true"
                        className="absolute top-[6%] right-[7%] size-[clamp(15px,1.2vw,23px)] text-rose-700"
                      />
                    )}
                    <div className="grid h-full min-h-0 place-items-center">
                      <Image
                        src={tableArtwork}
                        alt=""
                        draggable={false}
                        className={
                          status === "Available"
                            ? "h-auto max-h-full w-[96%] object-contain"
                            : "h-auto max-h-full w-[62%] self-start object-contain"
                        }
                        sizes="(min-width: 1500px) 160px, 110px"
                      />
                    </div>
                    <div
                      className={[
                        "min-w-0 leading-[1.45]",
                        status === "Available"
                          ? "text-[clamp(12px,1.03vw,21px)]"
                          : "text-[clamp(11px,.9vw,18px)]",
                        status === "Active" &&
                          "grid grid-cols-[minmax(0,1fr)_auto] items-end gap-1 text-left",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      <span className="min-w-0">
                        <span className="block">Table {id}</span>
                        {status === "Active" && (
                          <span className="block truncate font-medium">{guest}</span>
                        )}
                        {status === "Reserved" && (
                          <span className="block font-medium text-rose-700">Reserved</span>
                        )}
                      </span>
                      {status === "Active" && (
                        <span
                          aria-hidden="true"
                          className="rounded-md bg-white/35 p-[clamp(3px,.45vw,8px)]"
                        >
                          <ReceiptText className="size-[clamp(13px,1.1vw,21px)]" />
                        </span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </section>
          );
        })}
        {cards.length === 0 && <p className="py-6">No tables match your search.</p>}
      </div>
    </>
  );
}
