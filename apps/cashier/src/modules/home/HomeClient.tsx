"use client";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { TablesBoard } from "../tables/components/TablesBoard";
import { DineInOrderScreen } from "../dine-in/DineInOrderScreen";
import { newOrder } from "./model";
import type { Order } from "./types/home.types";
import { useHome } from "./hooks/useHome";
import { HomeHeader } from "./components/HomeHeader";
import { HomeContent } from "./components/HomeContent";
import { HomeDialogs } from "./components/HomeDialogs";
import { OrderPanel } from "./components/OrderPanel";
import { AIHelper } from "./components/AIHelper";
import { HomeSidebar } from "./HomeSidebar";
import { HomeIcon } from "./HomeIcon";
import pattern from "./assets/food-pattern.png";

export function HomeClient({
  tablesPage = false,
  menuPage = false,
  selectedOrderId,
}: {
  tablesPage?: boolean;
  menuPage?: boolean;
  selectedOrderId?: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const isHomePreview =
    process.env.NODE_ENV === "development" && pathname === "/login/home-preview";
  const [previewTables, setPreviewTables] = useState(false);
  const showingTables = tablesPage || (isHomePreview && previewTables);
  const controller = useHome(selectedOrderId);
  const [dineTab, setDineTab] = useState<"details" | "menu">(menuPage ? "menu" : "details");
  const [hideDinePanel, setHideDinePanel] = useState(false);
  const [menuCartOpen, setMenuCartOpen] = useState(true);
  const dineDraft =
    controller.draft?.mode === "Dine In"
      ? controller.draft
      : menuPage
        ? newOrder(controller.data.next, 0, "Dine In")
        : undefined;
  const dineMenu = Boolean(dineDraft && dineTab === "menu");
  const autoDinePanel = Boolean(dineDraft && !dineMenu && !hideDinePanel);

  function closeDineIn() {
    controller.edit(undefined);
    setDineTab("details");
    setHideDinePanel(false);
    setMenuCartOpen(true);
  }

  function saveDineIn(order: Order) {
    controller.edit(order);
    controller.save({
      ...controller.data,
      orders: [...controller.data.orders.filter((item) => item.id !== order.id), order],
      next: Math.max(controller.data.next, order.id + 1),
    });
  }

  function returnHome() {
    if (isHomePreview) {
      controller.home();
      setPreviewTables(false);
    } else {
      router.push("/home");
    }
  }
  const {
    mobile,
    drawer,
    board,
    mini,
    collapse,
    navigate,
    panel,
    open,
    choose,
    data,
    selectedOrder,
    schedule,
    remove,
    start,
    inspect,
    filterPanel,
    chat,
    helper,
  } = controller;
  return (
    <div
      data-tables-expanded={!dineDraft && showingTables && !mini && !mobile}
      data-tables={!dineDraft && showingTables}
      data-dine={Boolean(dineDraft)}
      data-dine-menu={dineMenu}
      data-home={!dineDraft && !showingTables && !board && !panel}
      data-chat={helper && !panel}
      className="group/screen fixed inset-0 z-40 flex h-dvh overflow-hidden bg-white text-[13px] text-[#111111] [--chat-inset:max(4.6875vw,6.25em)] [--chat-width:clamp(318px,calc(25vw_-_48px),492px)] data-[dine=true]:text-[clamp(13px,.8vw,16px)] md:text-[14px] min-[90rem]:text-[clamp(14px,min(.97222vw,1.6vh),21px)] min-[90rem]:data-[home=true]:text-[clamp(14px,min(1.094vw,1.56vh),21px)] [&_button]:cursor-pointer [&_button:disabled]:cursor-not-allowed [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-orange-500 min-[105rem]:data-[tables-expanded=true]:[&>aside:first-of-type]:w-[clamp(350px,21.5vw,414px)]! min-[105rem]:data-[tables-expanded=true]:[&>aside:first-of-type_nav]:top-[32.5%]! min-[105rem]:data-[tables-expanded=true]:[&>aside:first-of-type_nav]:w-[255px]! min-[105rem]:data-[tables-expanded=true]:[&>aside:first-of-type_nav]:gap-[clamp(8px,calc((67.5dvh_-_8*clamp(48px,5.34dvh,72px))_/_8),46px)]! min-[105rem]:data-[tables-expanded=true]:[&>aside:first-of-type_nav>button]:h-[clamp(48px,5.34dvh,72px)] min-[105rem]:data-[tables-expanded=true]:[&>aside:first-of-type_nav>button>svg]:size-[clamp(48px,5.34dvh,72px)] [&[data-tables=true]_nav>button[aria-current=page]]:rounded-[48px] [&[data-tables=true]_nav>button[aria-current=page]]:bg-[#D79555]"
      style={{
        backgroundImage: "url(" + (typeof pattern === "string" ? pattern : pattern.src) + ")",
        backgroundSize: "86.857em 98.286em",
        backgroundPosition: "-23.29em 0",
      }}
    >
      {mobile && (
        <button
          aria-label="Close navigation"
          onClick={() => drawer(false)}
          className="fixed inset-0 z-30 bg-black/20 md:hidden"
        />
      )}
      <HomeSidebar
        {...{ mini, mobile, collapse, drawer }}
        menuActive={dineMenu}
        board={!dineDraft && (showingTables || board)}
        navigate={(name) => {
          if (name === "Menu") {
            drawer(false);
            if (!dineDraft) {
              if (!isHomePreview) {
                router.push("/menu");
                return;
              }
              controller.reset();
              controller.create(0, "Dine In");
            }
            setMenuCartOpen(true);
            setDineTab("menu");
            return;
          }
          if (dineDraft) closeDineIn();
          if (name === "Tables") {
            drawer(false);
            if (showingTables) return;
            if (isHomePreview) {
              controller.home();
              setPreviewTables(true);
            } else {
              router.push("/tables");
            }
          } else if (name === "Home" && (showingTables || menuPage)) {
            returnHome();
          } else {
            navigate(name);
          }
        }}
      />
      <main className="flex min-w-0 flex-1 flex-col px-4 pt-[3vh] group-data-[dine=true]/screen:px-[clamp(12px,1.55vw,30px)]! group-data-[dine=true]/screen:pt-[clamp(16px,3vh,38px)]! md:px-[1.714em] min-[72rem]:pt-[3.7vh] min-[87.5rem]:pt-[5.99vh] min-[87.5rem]:pr-[2.28571em] min-[87.5rem]:pl-[2.21429em] min-[87.5rem]:group-data-[home=true]/screen:px-[1.714em] min-[87.5rem]:group-data-[home=true]/screen:pt-[3.55vh] min-[105rem]:group-data-[tables=true]/screen:px-9! min-[105rem]:group-data-[tables=true]/screen:pt-[4vh]!">
        {dineDraft ? (
          <DineInOrderScreen
            key={dineDraft.id}
            draft={dineDraft}
            data={data}
            tab={dineTab}
            menuCartOpen={menuCartOpen}
            setTab={setDineTab}
            onBack={() => {
              closeDineIn();
              if (menuPage) returnHome();
            }}
            onSave={saveDineIn}
            onHome={() => {
              closeDineIn();
              returnHome();
            }}
            onOrders={(order) => {
              closeDineIn();
              if (menuPage) router.push(`/home?order=${order.id}`);
              else controller.view(order);
            }}
            onNotifications={() => controller.popup("Notifications")}
            onSchedule={(order) =>
              schedule({
                id: 0,
                guest: order.guest,
                phone: order.phone,
                table: order.table || undefined,
                when: "",
                people: 2,
              })
            }
          />
        ) : showingTables ? (
          <TablesBoard {...controller} onBack={returnHome} />
        ) : (
          <>
            <HomeHeader {...controller} />
            <HomeContent {...controller} />
          </>
        )}
      </main>
      {panel && !dineMenu && (
        <button
          className="fixed inset-0 z-10 bg-black/15 xl:hidden"
          aria-label="Dismiss panel"
          onClick={() => open(false)}
        />
      )}
      <aside
        className={[
          "relative z-20 h-full shrink-0 rounded-l-[2vw] bg-[#ffead5]",
          panel && !dineMenu
            ? "w-[min(86vw,clamp(320px,25.3vw,540px))] max-xl:fixed max-xl:right-0"
            : "w-4 max-md:ml-1",
          (!panel || dineMenu) && (dineDraft ? "md:w-9" : "md:w-[4em]"),
          autoDinePanel && "xl:w-[clamp(270px,22vw,400px)]",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <button
          aria-label={
            dineMenu
              ? menuCartOpen
                ? "Hide order cart"
                : "Show order cart"
              : panel
                ? "Close order panel"
                : "Open order panel"
          }
          className="absolute top-[50.42%] left-0 grid size-[3.286em] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#6859d5] text-white shadow-lg max-md:size-8"
          onClick={() => {
            if (dineMenu) {
              setMenuCartOpen(!menuCartOpen);
              return;
            }
            if (autoDinePanel && window.matchMedia("(min-width: 1280px)").matches) {
              setHideDinePanel(true);
              open(false);
            } else {
              open(!panel);
            }
            choose(undefined);
          }}
        >
          <HomeIcon
            name="double"
            className={
              dineMenu
                ? menuCartOpen
                  ? "size-full rotate-180"
                  : "size-full"
                : panel
                  ? "size-full rotate-180"
                  : autoDinePanel
                    ? "size-full xl:rotate-180"
                    : "size-full"
            }
          />
        </button>
        {!dineMenu && (panel || autoDinePanel) && (
          <div className={panel ? "h-full" : "hidden h-full xl:block"}>
            <OrderPanel
              data={data}
              selected={selectedOrder}
              choose={choose}
              edit={schedule}
              remove={remove}
              start={
                dineDraft
                  ? () => {
                      closeDineIn();
                      if (menuPage) router.push("/tables");
                      else controller.book(true);
                    }
                  : showingTables
                    ? () => controller.popup("Choose a table")
                    : start
              }
              review={inspect}
              filter={(name) => {
                if (dineDraft) closeDineIn();
                filterPanel(name);
              }}
            />
          </div>
        )}
      </aside>
      <AIHelper data={data} open={helper} onOpenChange={chat} />
      <HomeDialogs {...controller} draft={dineDraft ? undefined : controller.draft} />
    </div>
  );
}
