"use client";

// Coordinates dashboard navigation, selected tables, panes and order entry.

import { Button } from "@/components/ui/Controls";
import { useRouter } from "next/navigation";
import { useState, type CSSProperties } from "react";
import { TablesBoard } from "@/components/features/Tables";
import { OrderEntry, SuccessDialog } from "@/components/features/OrderEntry";
import { newOrder } from "@/modules/orderModel";
import type { Order } from "@/types/home";
import { useHome } from "@/hooks/useHome";
import { HomeHeader, HomeSidebar } from "@/components/layout/Navigation";
import { HomeContent, ScheduleScreen } from "@/components/features/HomeContent";
import { HomeDialogs } from "@/components/features/HomeDialogs";
import { OrderPanel } from "@/components/features/OrderPanel";
import { AIHelper } from "@/components/features/AIHelper";

import { HomeIcon } from "@/assets/icons/HomeIcon";
import pattern from "@/assets/images/home/food-pattern.png";

// Connect shared navigation and register state to Home, Menu, Tables and Schedule.
export function Home({
  tablesPage = false,
  menuPage = false,
  selectedOrderId,
  schedulePage = false,
}: {
  tablesPage?: boolean;
  menuPage?: boolean;
  selectedOrderId?: number;
  schedulePage?: boolean;
}) {
  const router = useRouter();
  const controller = useHome(selectedOrderId);
  const [dineTab, setDineTab] = useState<"details" | "menu">(menuPage ? "menu" : "details");
  const [hideDinePanel, setHideDinePanel] = useState(false);
  const [menuCartOpen, setMenuCartOpen] = useState(true);
  const [scheduleDraft, setScheduleDraft] = useState<Order>();
  const [scheduledConfirmation, setScheduledConfirmation] = useState<Order>();
  const orderDraft = controller.draft ?? (menuPage ? newOrder(0, "Dine In") : undefined);
  const dineMenu = Boolean(orderDraft && dineTab === "menu");
  const autoDinePanel = Boolean(orderDraft && !schedulePage && !dineMenu && !hideDinePanel);

  // Clear the open draft and reset the menu and side panel for the next order.
  function closeOrder() {
    controller.edit(undefined);
    setDineTab("details");
    setHideDinePanel(false);
    setMenuCartOpen(true);
  }

  // Assign a number only when committing a new order. Preserve the number when editing or completing it.
  function saveOrder(order: Order) {
    const saved = {
      ...order,
      id: order.id || controller.data.next,
      created: order.created || Date.now(),
    };
    controller.save({
      ...controller.data,
      orders: [...controller.data.orders.filter((item) => item.id !== saved.id), saved],
      next: Math.max(controller.data.next, saved.id + 1),
    });
    return saved;
  }

  // Reset the dashboard view and navigate back to the Cashier home route.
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
      data-home={!schedulePage && !orderDraft && !tablesPage && !board}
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
        scheduleActive={schedulePage}
        board={!orderDraft && (tablesPage || board)}
        navigate={(name) => {
          if (name === "Schedule") {
            drawer(false);
            if (!schedulePage) router.push("/schedule");
            return;
          }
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
          } else if (name === "Home" && (tablesPage || menuPage || schedulePage)) {
            returnHome();
          } else {
            navigate(name);
          }
        }}
      />
      <main className="flex min-w-0 flex-1 flex-col px-4 pt-[3vh] group-data-[dine=true]/screen:px-[clamp(12px,1.55vw,30px)]! group-data-[dine=true]/screen:pt-[clamp(16px,3vh,38px)]! md:px-[1.714em] min-[72rem]:pt-[3.7vh] min-[87.5rem]:pt-[5.99vh] min-[87.5rem]:pr-[2.28571em] min-[87.5rem]:pl-[2.21429em] min-[87.5rem]:group-data-[home=true]/screen:px-[1.714em] min-[87.5rem]:group-data-[home=true]/screen:pt-[3.55vh] min-[105rem]:group-data-[tables=true]/screen:px-7! min-[105rem]:group-data-[tables=true]/screen:pt-[3vh]!">
        {orderDraft ? (
          <OrderEntry
            key={orderDraft.id}
            draft={orderDraft}
            data={data}
            tab={dineTab}
            menuCartOpen={menuCartOpen}
            setTab={setDineTab}
            onBack={(order) => {
              if (schedulePage) setScheduleDraft(order);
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
              if (menuPage || tablesPage) router.push(`/home?order=${order.id}`);
              else {
                controller.home(order.mode);
                controller.view(order);
              }
            }}
            onNotifications={() => controller.popup("Notifications")}
            onScheduleNew={() => {
              setScheduleDraft(undefined);
              closeOrder();
            }}
          />
        ) : schedulePage ? (
          <ScheduleScreen
            key={scheduledConfirmation?.id ?? 0}
            draft={scheduleDraft}
            data={data}
            onBack={returnHome}
            onNavigation={() => drawer(true)}
            onNotifications={() => controller.popup("Notifications")}
            onSchedule={(draft) => setScheduledConfirmation(saveOrder(draft))}
            onItems={(draft) => {
              controller.edit(draft);
              open(false);
              setDineTab(draft.mode === "Delivery" ? "details" : "menu");
            }}
            onComplete={(order) => {
              if (!order.schedule || order.schedule.completedAt) return;
              saveOrder({
                ...order,
                schedule: { ...order.schedule, completedAt: Date.now() },
              });
            }}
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
              startSchedule={() => router.push("/schedule")}
              remove={remove}
              start={() => {
                // Close the overlay on tablets so the new order form can receive clicks.
                if (!window.matchMedia("(min-width: 1280px)").matches) open(false);
                if (orderDraft) {
                  closeOrder();
                  if (menuPage) router.push("/tables");
                  else controller.book(true);
                } else if (tablesPage || board) {
                  controller.create(0, "Dine In");
                } else {
                  start();
                }
              }}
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
      <HomeDialogs {...controller} />
      {scheduledConfirmation && (
        <SuccessDialog
          order={scheduledConfirmation}
          onHome={returnHome}
          onPrimary={() => {
            setScheduleDraft(undefined);
            setScheduledConfirmation(undefined);
          }}
        />
      )}
    </div>
  );
}
