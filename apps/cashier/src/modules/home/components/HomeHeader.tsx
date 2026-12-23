import { Menu } from "lucide-react";
import { HomeIcon } from "../HomeIcon";
import { button, field, floors } from "../model";
import { HomeTabs } from "./HomeTabs";
const circle =
  "grid place-items-center rounded-full size-[3.142857em] bg-[#f9ecdf] hover:bg-orange-100 shrink-0";

import type { HomeController } from "../hooks/useHome";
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
        <button className="md:hidden" aria-label="Open navigation" onClick={() => drawer(true)}>
          <Menu size={20} />
        </button>
        {!board && (
          <HomeIcon name="back" className="hidden size-[1.43em] text-[#707070] md:block" />
        )}
        {board && (
          <button aria-label="Back to home" onClick={() => home()}>
            <HomeIcon name="back" className="size-[1.43em]" />
          </button>
        )}
        <h1 className={board ? "text-[1.142857em] font-medium" : "text-[1.142857em] font-bold"}>
          {board ? "Book Table" : "Home"}
        </h1>
        {available && (
          <button className="text-xs text-amber-800" onClick={() => onlyFree(false)}>
            Available only ×
          </button>
        )}
      </header>
      <div className="flex flex-wrap items-center gap-2 border-b border-stone-200/80 pb-[1.679em] group-data-[home=true]/screen:pb-[.7em] max-[87.5rem]:pb-[.7em] md:gap-[1.714286em]">
        <HomeTabs board={board} active={board ? floors[floor] : mode} onSelect={selectTab} />
        <button
          aria-label="Search"
          className={circle}
          onClick={() => {
            showSearch(!searching);
            search("");
          }}
        >
          <HomeIcon name="search" className="size-full" />
        </button>
        <button
          aria-label="Notifications"
          className={circle + " relative"}
          onClick={() => popup("Notifications")}
        >
          <HomeIcon name="bell" className="size-full" />
          {!!data.bookings.length && (
            <span className="absolute top-[20%] right-[25%] size-[15%] rounded-full bg-[#dd944b]" />
          )}
        </button>
        {!board && !panel && (
          <button
            className={
              button +
              " h-[2.75em]! w-[15em] gap-[.875em]! bg-[#d79555]! text-[1.142857em] font-bold! max-md:ml-auto max-md:w-auto max-md:text-sm min-[87.5rem]:ml-[.5em]"
            }
            onClick={start}
          >
            <HomeIcon name="plus" className="size-[1em]" />
            Create New Order
          </button>
        )}
      </div>
      {searching && (
        <input
          className={field + " mt-3"}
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
