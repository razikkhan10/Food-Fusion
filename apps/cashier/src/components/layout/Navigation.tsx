// Sidebar, header and tabs for navigating Cashier.
import { Button, Input } from "@/components/ui/Controls";
import { Menu, X } from "lucide-react";
import { HomeIcon } from "@/assets/icons/HomeIcon";
import { floors, modes } from "@/modules/orderModel";
import type { HomeController } from "@/hooks/useHome";
import { Art } from "@/components/ui/Surfaces";
import avatar from "@/assets/images/home/cashier.png";

// Renders the current view's actions and search controls.

const circle =
  "grid place-items-center rounded-full size-[3.142857em] bg-cashier-warm hover:bg-cashier-warm shrink-0";

type HomeHeaderProps = Pick<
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
// Render the dashboard title, order tabs and header controls for the current view.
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
}: HomeHeaderProps) {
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
        <Input
          className="mt-3"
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

// Shares sidebar navigation across Home, Menu and Tables.

const entries = [
  "Home",
  "Menu",
  "Tables",
  "Orders",
  "Schedule",
  "Staff Data",
  "Settings",
  "Logout",
] as const;
type HomeSidebarProps = {
  menuActive?: boolean;
  scheduleActive?: boolean;
  board: boolean;
  mini: boolean;
  mobile: boolean;
  collapse: (value: boolean) => void;
  drawer: (value: boolean) => void;
  navigate: (name: string) => void;
};
// Render full or compact navigation and highlight the active screen.
export function HomeSidebar({
  board,
  mini,
  mobile,
  collapse,
  drawer,
  navigate,
  menuActive = false,
  scheduleActive = false,
}: HomeSidebarProps) {
  const hidden = mobile ? "" : mini ? "md:hidden" : "md:max-[72rem]:hidden";
  return (
    <aside
      className={
        "cashier-sidebar-type bg-cashier-surface relative h-full shrink-0 overflow-y-auto rounded-r-[2.14em] shadow-[4px_1px_14px_#0002] md:w-[5.86em] " +
        (mobile
          ? "md:max-[72rem]:absolute md:max-[72rem]:w-[19.714em]!"
          : mini
            ? ""
            : "min-[72rem]:w-[19.714em]!"
        ).concat(" ") +
        (mobile ? "z-40 max-md:fixed max-md:w-60" : "max-md:hidden")
      }
    >
      <div
        className={
          "absolute top-[.88em] " +
          (mini ? "left-1/2 -translate-x-1/2" : "right-[1.214em] md:max-[72rem]:hidden")
        }
      >
        <Button
          aria-label="Toggle sidebar"
          className="bg-cashier-warm hidden size-[2.86em] place-items-center rounded-[.7em] border border-[#e4d3bf] text-[#754d24] md:grid"
          onClick={() => collapse(!mini)}
        >
          <HomeIcon name="toggle" className={mini ? "size-full rotate-180" : "size-full"} />
        </Button>
        <Button aria-label="Close menu" onClick={() => drawer(false)} className="md:hidden">
          <X />
        </Button>
      </div>
      <Button
        className="bg-cashier-warm absolute top-2 left-[2.93em] hidden size-10 -translate-x-1/2 place-items-center rounded-lg border border-orange-200 md:max-[72rem]:grid"
        aria-label="Open sidebar labels"
        onClick={() => drawer(!mobile)}
      >
        <HomeIcon name="toggle" className="size-full rotate-180" />
      </Button>
      <div
        className={
          "mr-[1.857143em] ml-auto w-[12.142857em] text-center font-bold max-md:mx-auto " + hidden
        }
      >
        <div className="absolute top-[max(5.86%,3.95em)] flex h-[2.143em] items-center gap-[.5em] md:top-[max(5.86%,3.95em)]">
          <HomeIcon name="brand" className="size-[2em]" />
          <span className="flex h-[1.22222em] w-[7.55556em] items-center [font-family:var(--ff-home-brand)] text-[1.285714em] leading-none font-semibold tracking-normal whitespace-nowrap text-[var(--cashier-primary)] [text-shadow:0_.235185em_.235185em_rgb(0_0_0/25%)]">
            FOOD FUSION
          </span>
        </div>
        <div className="absolute top-[max(14.39%,6.6em)] w-[12.142857em] min-[72rem]:group-data-[home=true]/screen:top-[max(16.35%,6.6em)]">
          <Art
            image={avatar}
            alt="Shumaila Khan"
            className="mx-auto mb-[1vh] size-[min(4.29em,9vh)] rounded-full bg-cover"
          />
          <p>Shumaila Khan</p>
          <p>Cashier</p>
        </div>
      </div>
      <nav
        className={
          "absolute flex flex-col pb-1 min-[72rem]:[@media(max-height:760px)]:gap-[clamp(5px,calc(8vh_-_38px),21px)]! " +
          (mobile
            ? "top-[max(28.64583%,222px)] right-[1.85em] w-[12.142857em] gap-[min(2.93vh,2.142857em)]"
            : mini
              ? "md:top-[13.6%] md:left-1/2 md:-translate-x-1/2 md:gap-[min(3.9vh,3em)]"
              : "md:max-[72rem]:top-[13.6%] md:max-[72rem]:left-1/2 md:max-[72rem]:-translate-x-1/2 md:max-[72rem]:gap-[3.9vh] min-[72rem]:top-[max(28.64583%,222px)] min-[72rem]:right-[1.785714em] min-[72rem]:w-[12.142857em] min-[72rem]:gap-[min(2.93vh,2.142857em)] min-[72rem]:group-data-[home=true]/screen:top-[max(32.5%,222px)] min-[72rem]:group-data-[home=true]/screen:gap-[min(3.33vh,2.142857em)]") +
          " max-md:top-[max(29%,213px)] max-md:left-6 max-md:w-44 max-md:gap-3"
        }
      >
        {entries.map((name) => {
          const active =
            name ===
            (menuActive ? "Menu" : scheduleActive ? "Schedule" : board ? "Tables" : "Home");
          return (
            <Button
              key={name}
              title={name}
              aria-label={name}
              aria-current={active ? "page" : undefined}
              onClick={() => navigate(name)}
              className={
                "flex items-center gap-[1.68em] rounded-full font-medium " +
                (active
                  ? "bg-[var(--cashier-primary)] text-white"
                  : "text-cashier-muted hover:bg-cashier-warm")
              }
            >
              <HomeIcon
                name={name === "Staff Data" ? "Staff" : name}
                className={
                  "size-[clamp(35px,5.34vh,3.42857em)] rounded-full " +
                  (active
                    ? "bg-cashier-surface/10 text-white"
                    : "bg-cashier-raised text-cashier-muted")
                }
              />
              <span className={hidden + " text-[1.142857em]"}>{name}</span>
            </Button>
          );
        })}
      </nav>
    </aside>
  );
}

// Lets the cashier switch order modes or floors.

type HomeTabsProps = {
  board: boolean;
  active: string | undefined;
  onSelect: (index: number) => void;
};
// Use the same tab styles for floor selection and order type selection.
function HomeTabs({ board, active, onSelect }: HomeTabsProps) {
  return (
    <div className="mr-auto flex flex-wrap gap-2 max-md:w-full min-[72rem]:gap-[2.40476em] min-[87.5rem]:ml-[1.49em] min-[87.5rem]:translate-y-[.25em] min-[87.5rem]:[&>button:first-child]:mr-[.35714em]">
      {(board ? floors : modes).map((name, i) => (
        <Button
          key={name}
          aria-pressed={active === name}
          onClick={() => onSelect(i)}
          className={
            "bg-cashier-warm/85 text-cashier-muted hover:bg-cashier-warm aria-pressed:text-cashier-text inline-flex items-center justify-center rounded-full px-[1.142857em] py-[.571429em] leading-none tracking-normal ring-1 ring-orange-100 ring-inset aria-pressed:bg-[var(--cashier-soft)] aria-pressed:ring-0 " +
            (board ? "font-medium" : "font-bold")
          }
        >
          <span
            className="flex h-[1.52381em] items-center justify-center whitespace-nowrap"
            style={board ? undefined : { width: [74 / 21, 119 / 21, 89 / 21][i] + "em" }}
          >
            {name}
          </span>
        </Button>
      ))}
    </div>
  );
}
