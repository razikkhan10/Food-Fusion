// Table board and reusable table cards grouped by capacity.
import { Button, Input } from "@/components/ui/Controls";
import { ChevronLeft, Menu, Search, CalendarClock, Check, ReceiptText } from "lucide-react";
import { matchesTable, tableGroups, type TableView, type TableStatus } from "@/modules/orderModel";
import { HomeIcon } from "@/assets/icons/HomeIcon";
import type { HomeController } from "@/hooks/useHome";
import Image from "next/image";
import tableArtwork from "@/assets/images/home/table.png";

// Builds the searchable table board from existing order and reservation data.

// List tables by capacity and pass table clicks back to the dashboard controller.
export function TablesBoard({
  tableCards,
  openTable,
  drawer,
  popup,
  q,
  search,
  searching,
  showSearch,
  onBack,
}: HomeController & { onBack: () => void }) {
  const cards = [...tableCards]
    .sort((first, second) => first.id - second.id)
    .filter((table) => matchesTable(table, q));

  return (
    <>
      <header className="border-cashier-border shrink-0 border-b pb-3 sm:pb-[clamp(12px,1.6vh,22px)]">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            aria-label="Open navigation"
            className="p-1 md:hidden"
            onClick={() => drawer(true)}
          >
            <Menu size={21} />
          </Button>
          <Button
            type="button"
            onClick={onBack}
            aria-label="Back to Home"
            className="hidden rounded-md p-1 md:inline-flex"
          >
            <ChevronLeft size={20} />
          </Button>
          <h1 className="text-[clamp(18px,1.15vw,23px)] leading-none font-medium">Tables</h1>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[clamp(13px,1vw,18px)] leading-tight font-medium">
            All tables · Available, active and reserved
          </p>
          <div className="ml-auto flex gap-2 sm:gap-4">
            <Button
              type="button"
              aria-label="Search tables"
              aria-expanded={searching}
              className="bg-cashier-warm grid size-[clamp(34px,2.7vw,48px)] place-items-center rounded-full"
              onClick={() => {
                showSearch(!searching);
                if (searching) search("");
              }}
            >
              <Search className="size-1/2" />
            </Button>
            <Button
              type="button"
              aria-label="Notifications"
              className="bg-cashier-warm grid size-[clamp(34px,2.7vw,48px)] place-items-center rounded-full"
              onClick={() => popup("Notifications")}
            >
              <HomeIcon name="bell" className="size-full" />
            </Button>
          </div>
        </div>
        {searching && (
          <Input
            type="search"
            autoFocus
            aria-label="Filter tables"
            placeholder="Search by table, status or guest"
            className="mt-3"
            value={q}
            onChange={(event) => search(event.target.value)}
          />
        )}
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-24 xl:pb-10">
        {tableGroups.map(({ seats, title }) => (
          <TableSection
            key={seats}
            title={title}
            seats={seats}
            tables={cards}
            onTableClick={openTable}
          />
        ))}
        {cards.length === 0 && <p className="py-6">No tables match your search.</p>}
      </div>
    </>
  );
}

// Reuses the same table grid for the Tables board and the Home booking view.

// Render one capacity group from the same table data and shared table cards.
export function TableSection({
  title,
  seats,
  tables,
  onTableClick,
  selected,
  compact = false,
}: {
  title: string;
  seats: number;
  tables: TableView[];
  onTableClick: (table: TableView) => void;
  selected?: number;
  compact?: boolean;
}) {
  const group = tables.filter((table) => table.seats === seats);
  if (!group.length) return null;

  return (
    <section
      className={`border-cashier-border border-b ${compact ? "py-[1.25em]" : "pt-[clamp(12px,1.7vh,22px)] first:pt-[clamp(14px,2vh,26px)]"}`}
    >
      <div className="mb-[clamp(8px,1vh,14px)] flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex min-h-[clamp(24px,2.5vh,34px)] items-center text-[clamp(16px,1.25vw,23px)] leading-none font-medium">
          {title}
        </h2>
        {seats === 12 && (
          <span className="text-cashier-muted text-[clamp(12px,.9vw,16px)]">
            Max capacity 12 members
          </span>
        )}
      </div>
      <div className={`cashier-table-grid ${compact ? "cashier-table-grid-compact" : ""}`}>
        {group.map((table) => (
          <TableCard
            key={table.id}
            id={table.id}
            status={table.status}
            guest={table.guest}
            selected={selected !== undefined && selected === table.order?.id}
            onClick={() => onTableClick(table)}
          />
        ))}
      </div>
    </section>
  );
}

// Shows a table's status and lets the screen decide what happens on click.

type Props = {
  id: number;
  status: TableStatus;
  guest?: string;
  selected?: boolean;
  onClick: () => void;
};

// Use the status prop to show Available, Active or Reserved with the appropriate label and icon.
export function TableCard({ id, status, guest, selected, onClick }: Props) {
  return (
    <Button
      type="button"
      aria-label={`Table ${id}, ${status}${guest ? `, ${guest}` : ""}`}
      onClick={onClick}
      className={[
        "relative grid aspect-[210/225] min-w-0 grid-rows-[1fr_auto] items-center rounded-[17.23px] border px-[10%] pt-[7%] pb-[9%] text-center focus-visible:outline-2",
        status === "Available"
          ? "bg-cashier-surface border-stone-500"
          : "border-transparent bg-[var(--cashier-soft)]",
        status === "Active" && "shadow-[0_5px_10px_#0002]",
        selected && "ring-1 ring-stone-500",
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
            ? "text-[clamp(12px,.92vw,17px)]"
            : "text-[clamp(11px,.82vw,15px)]",
          status === "Active" && "grid grid-cols-[minmax(0,1fr)_auto] items-end gap-1 text-left",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <span className="min-w-0">
          <span className="block">Table {id}</span>
          {status === "Active" && <span className="block truncate font-medium">{guest}</span>}
          {status === "Reserved" && (
            <span className="block font-medium text-rose-700">Reserved</span>
          )}
        </span>
        {status === "Active" && (
          <span
            aria-hidden="true"
            className="bg-cashier-surface/35 rounded-md p-[clamp(3px,.45vw,8px)]"
          >
            <ReceiptText className="size-[clamp(13px,1.1vw,21px)]" />
          </span>
        )}
      </div>
    </Button>
  );
}
