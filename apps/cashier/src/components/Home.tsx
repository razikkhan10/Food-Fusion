"use client";

// Coordinates dashboard navigation, selected tables, panes and Dine-in state.

import { Button } from "@/components/Button";
import { useRouter } from "next/navigation";
import { useState, type CSSProperties } from "react";
import { TablesBoard } from "@/components/TablesBoard";
import { DineInOrderScreen } from "@/components/DineInOrderScreen";
import { newOrder } from "@/utils/orderModel";
import type { Order } from "@/types/home";
import { useHome } from "@/hooks/useHome";
import { HomeHeader } from "@/components/HomeHeader";
import { HomeContent } from "@/components/HomeContent";
import { HomeDialogs } from "@/components/HomeDialogs";
import { OrderPanel } from "@/components/OrderPanel";
import { AIHelper } from "@/components/AIHelper";
import { HomeSidebar } from "@/components/HomeSidebar";
import { HomeIcon } from "@/components/HomeIcon";
import pattern from "@/images/home/food-pattern.png";

export function Home({
  tablesPage = false,
  menuPage = false,
  selectedOrderId,
}: {
  tablesPage?: boolean;
  menuPage?: boolean;
  selectedOrderId?: number;
}) {
  const router = useRouter();
  const controller = useHome(selectedOrderId);
  const [dineTab, setDineTab] = useState<"details" | "menu">(menuPage ? "menu" : "details");
  const [hideDinePanel, setHideDinePanel] = useState(false);
  const [menuCartOpen, setMenuCartOpen] = useState(true);
  const orderDraft =
    controller.draft && controller.draft.mode !== "Delivery"
      ? controller.draft
      : menuPage
        ? newOrder(controller.data.next, 0, "Dine In")
        : undefined;
  const dineMenu = Boolean(orderDraft && dineTab === "menu");
  const autoDinePanel = Boolean(orderDraft && !dineMenu && !hideDinePanel);

  function closeOrder() {
    controller.edit(undefined);
    setDineTab("details");
    setHideDinePanel(false);
    setMenuCartOpen(true);
  }

  function saveOrder(order: Order) {
    controller.edit(order);
    controller.save({
      ...controller.data,
      orders: [...controller.data.orders.filter((item) => item.id !== order.id), order],
      next: Math.max(controller.data.next, order.id + 1),
    });
  }

  function returnHome() {
    controller.home();
    router.push("/home");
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
      data-tables-expanded={!orderDraft && tablesPage && !mini && !mobile}
      data-tables={!orderDraft && tablesPage}
      data-compact={!orderDraft}
      data-dine={Boolean(orderDraft)}
      data-dine-menu={dineMenu}
      data-home={!orderDraft && !tablesPage && !board && !panel}
      data-chat={helper && !panel}
      className="cashier-ui cashier-pattern group/screen bg-cashier-surface text-cashier-text fixed inset-0 z-40 flex h-dvh overflow-hidden text-[13px] [--chat-inset:max(4.6875vw,6.25em)] [--chat-width:clamp(318px,calc(25vw_-_48px),492px)] data-[dine=true]:text-[clamp(13px,.8vw,16px)] md:text-[14px] min-[90rem]:text-[clamp(14px,min(.97222vw,1.6vh),21px)] min-[90rem]:data-[compact=true]:text-[clamp(13px,.78vw,16px)]! [&_button]:cursor-pointer [&_button:disabled]:cursor-not-allowed [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-orange-500 min-[105rem]:data-[tables-expanded=true]:[&>aside:first-of-type]:w-[clamp(248px,16.4vw,310px)]! min-[105rem]:data-[tables-expanded=true]:[&>aside:first-of-type_nav]:top-[29%]! min-[105rem]:data-[tables-expanded=true]:[&>aside:first-of-type_nav]:w-[192px]! min-[105rem]:data-[tables-expanded=true]:[&>aside:first-of-type_nav]:gap-[clamp(8px,calc((67.5dvh_-_8*clamp(40px,4.8dvh,54px))_/_8),25px)]! min-[105rem]:data-[tables-expanded=true]:[&>aside:first-of-type_nav>button]:h-[clamp(40px,4.8dvh,54px)] min-[105rem]:data-[tables-expanded=true]:[&>aside:first-of-type_nav>button>svg]:size-[clamp(40px,4.8dvh,54px)] [&[data-tables=true]_nav>button[aria-current=page]]:rounded-[48px] [&[data-tables=true]_nav>button[aria-current=page]]:bg-[var(--cashier-primary)]"
      style={
        {
          "--cashier-pattern-image": `url(${typeof pattern === "string" ? pattern : pattern.src})`,
        } as CSSProperties
      }
    >
      {mobile && (
        <Button
          aria-label="Close navigation"
          onClick={() => drawer(false)}
          className="fixed inset-0 z-30 bg-black/20 md:hidden"
        />
      )}
      <HomeSidebar
        {...{ mini, mobile, collapse, drawer }}
        menuActive={dineMenu}
        board={!orderDraft && (tablesPage || board)}
        navigate={(name) => {
          if (name === "Menu") {
            drawer(false);
            if (!orderDraft) {
              router.push("/menu");
              return;
            }
            setMenuCartOpen(true);
            setDineTab("menu");
            return;
          }
          if (orderDraft) closeOrder();
          if (name === "Tables") {
            drawer(false);
            if (tablesPage) return;
            router.push("/tables");
          } else if (name === "Home" && (tablesPage || menuPage)) {
            returnHome();
          } else {
            navigate(name);
          }
        }}
      />
      <main className="flex min-w-0 flex-1 flex-col px-4 pt-[3vh] group-data-[dine=true]/screen:px-[clamp(12px,1.55vw,30px)]! group-data-[dine=true]/screen:pt-[clamp(16px,3vh,38px)]! md:px-[1.714em] min-[72rem]:pt-[3.7vh] min-[87.5rem]:pt-[5.99vh] min-[87.5rem]:pr-[2.28571em] min-[87.5rem]:pl-[2.21429em] min-[87.5rem]:group-data-[home=true]/screen:px-[1.714em] min-[87.5rem]:group-data-[home=true]/screen:pt-[3.55vh] min-[105rem]:group-data-[tables=true]/screen:px-7! min-[105rem]:group-data-[tables=true]/screen:pt-[3vh]!">
        {orderDraft ? (
          <DineInOrderScreen
            key={orderDraft.id}
            draft={orderDraft}
            data={data}
            tab={dineTab}
            menuCartOpen={menuCartOpen}
            setTab={setDineTab}
            onBack={() => {
              closeOrder();
              if (menuPage) returnHome();
            }}
            onSave={saveOrder}
            onHome={() => {
              closeOrder();
              returnHome();
            }}
            onOrders={(order) => {
              closeOrder();
              if (menuPage) router.push(`/home?order=${order.id}`);
              else {
                controller.home(order.mode);
                controller.view(order);
              }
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
        ) : tablesPage ? (
          <TablesBoard {...controller} onBack={returnHome} />
        ) : (
          <>
            <HomeHeader {...controller} />
            <HomeContent {...controller} />
          </>
        )}
      </main>
      {panel && !dineMenu && (
        <Button
          className="fixed inset-0 z-10 bg-black/15 xl:hidden"
          aria-label="Dismiss panel"
          onClick={() => open(false)}
        />
      )}
      <aside
        className={[
          "relative z-20 h-full shrink-0 rounded-l-[2vw] bg-[var(--cashier-soft)]",
          panel && !dineMenu
            ? "w-[min(86vw,clamp(280px,22vw,410px))] max-xl:fixed max-xl:right-0"
            : "w-4 max-md:ml-1",
          (!panel || dineMenu) && (orderDraft ? "md:w-9" : "md:w-[4em]"),
          autoDinePanel && "xl:w-[clamp(270px,22vw,400px)]",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <Button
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
        </Button>
        {!dineMenu && (panel || autoDinePanel) && (
          <div className={panel ? "h-full" : "hidden h-full xl:block"}>
            <OrderPanel
              data={data}
              selected={selectedOrder}
              choose={choose}
              edit={schedule}
              remove={remove}
              start={
                orderDraft
                  ? () => {
                      closeOrder();
                      if (menuPage) router.push("/tables");
                      else controller.book(true);
                    }
                  : tablesPage
                    ? () => controller.popup("Choose a table")
                    : start
              }
              review={inspect}
              filter={(name) => {
                if (orderDraft) closeOrder();
                filterPanel(name);
              }}
            />
          </div>
        )}
      </aside>
      <AIHelper data={data} open={helper} onOpenChange={chat} />
      <HomeDialogs {...controller} draft={orderDraft ? undefined : controller.draft} />
    </div>
  );
}
