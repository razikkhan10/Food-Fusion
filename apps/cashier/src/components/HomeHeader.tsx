// Renders the current view's actions and search controls.

import { Button } from "@/components/Button";
import { Menu } from "lucide-react";
import { HomeIcon } from "@/components/HomeIcon";
import { floors } from "@/modules/orderModel";
import { HomeTabs } from "@/components/HomeTabs";
const circle =
  "grid place-items-center rounded-full size-[3.142857em] bg-cashier-warm hover:bg-cashier-warm shrink-0";

import type { HomeController } from "@/hooks/useHome";
type Props = Pick<
  HomeController,
  | "board"
  | "available"
  | "onlyFree"
  | "drawer"
  | "home"
  | "mode"
  | "floor"
  | "selectTab"
  | "showSearch"
  | "searching"
  | "search"
  | "popup"
  | "data"
  | "panel"
  | "start"
  | "q"
  | "storageError"
>;
export function HomeHeader({
  board,
  available,
  onlyFree,
  drawer,
  home,
  mode,
  floor,
  selectTab,
  showSearch,
  searching,
  search,
  popup,
  data,
  panel,
  start,
  q,
  storageError,
}: Props) {
  return (
    <>
      <header className="mb-[1.35714em] flex items-center gap-2 max-[72rem]:mb-[.72em]">
        <Button className="md:hidden" aria-label="Open navigation" onClick={() => drawer(true)}>
          <Menu size={20} />
        </Button>
        {!board && (
          <HomeIcon name="back" className="text-cashier-muted hidden size-[1.43em] md:block" />
        )}
        {board && (
          <Button aria-label="Back to home" onClick={() => home()}>
            <HomeIcon name="back" className="size-[1.43em]" />
          </Button>
        )}
        <h1 className={board ? "text-[1.142857em] font-medium" : "text-[1.142857em] font-bold"}>
          {board ? "Book Table" : "Home"}
        </h1>
        {available && (
          <Button className="text-xs text-amber-800" onClick={() => onlyFree(false)}>
            Available only ×
          </Button>
        )}
      </header>
      <div className="border-cashier-border/80 flex flex-wrap items-center gap-2 border-b pb-[1.679em] group-data-[home=true]/screen:pb-[.7em] max-[87.5rem]:pb-[.7em] md:gap-[1.714286em]">
        <HomeTabs board={board} active={board ? floors[floor] : mode} onSelect={selectTab} />
        <Button
          aria-label="Search"
          className={circle}
          onClick={() => {
            showSearch(!searching);
            search("");
          }}
        >
          <HomeIcon name="search" className="size-full" />
        </Button>
        <Button
          aria-label="Notifications"
          className={circle + " relative"}
          onClick={() => popup("Notifications")}
        >
          <HomeIcon name="bell" className="size-full" />
          {!!data.bookings.length && (
            <span className="absolute top-[20%] right-[25%] size-[15%] rounded-full bg-[#dd944b]" />
          )}
        </Button>
        {!board && !panel && (
          <Button
            variant="primary"
            className="h-[2.75em]! w-[15em] gap-[.875em]! bg-[var(--cashier-primary)]! text-[1.142857em] font-bold! max-md:ml-auto max-md:w-auto max-md:text-sm min-[87.5rem]:ml-[.5em]"
            onClick={start}
          >
            <HomeIcon name="plus" className="size-[1em]" />
            Create New Order
          </Button>
        )}
      </div>
      {searching && (
        <input
          className="cashier-field mt-3"
          autoFocus
          type="search"
          placeholder="Search by table, guest or order"
          value={q}
          onChange={(e) => search(e.target.value)}
        />
      )}
      {storageError && <p role="alert">Storage unavailable. Changes may be lost on refresh.</p>}
    </>
  );
}
