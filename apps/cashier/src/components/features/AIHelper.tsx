"use client";

// Renders the local chat helper and lets the shell control its visibility.

import { Button, Input } from "@/components/ui/Controls";

import { useEffect, useRef, useState } from "react";
import { SendHorizontal } from "lucide-react";
import { label, menu, tables } from "@/modules/orderModel";
import type { Data } from "@/types/home";
import { Art } from "@/components/ui/Surfaces";
import avatar from "@/assets/images/home/cashier.png";
import { HelperIcon } from "@/assets/icons/HelperIcon";

type Message = { from: "helper" | "cashier"; text: string; time: string };
type Props = {
  data: Data;
  open: boolean;
  onOpenChange: (next: boolean) => void;
};

// Answer supported register questions using the current local orders and table counts.
function localReply(q: string, data: Data): string {
  if (/^(hi|hy|hello|hey)[!. ]*$/i.test(q)) return "Hi! I can check a table or count reservations.";
  const id = Number(q.match(/table\s*(?:no\.?\s*|#\s*)?(\d+)/i)?.[1]);
  const o = data.orders.find((x) => x.table === id && id);
  return /send|notify|place/i.test(q)
    ? "The kitchen is not connected. No message was sent."
    : id
      ? o
        ? label(o) +
          " · " +
          o.guest +
          " · " +
          (menu
            .map(([name], i) => (o.items[i] ? o.items[i] + " × " + name : ""))
            .filter(Boolean)
            .join(", ") || "No items yet")
        : tables.some((t) => t.id === id)
          ? "Table " + id + " is available."
          : "Unknown table."
      : /reserv|schedule/i.test(q)
        ? data.bookings.length + " scheduled bookings."
        : /table|avail/i.test(q)
          ? tables.length - data.orders.filter((x) => x.table).length + " tables available."
          : "I can look up tables and reservation counts.";
}
// Format the time shown beside a helper chat message.
function timeLabel() {
  return new Date()
    .toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
    .replace(":", ".");
}
// Render a message or the opening prompt in the helper chat.
function Bubble({ message, greeting }: { message: Message; greeting: boolean }) {
  const own = message.from === "cashier";
  return (
    <div
      className={"flex shrink-0 items-end gap-[.87em] " + (own ? "justify-end" : "justify-start")}
    >
      <div
        className={
          "flex min-w-0 flex-col rounded-[.8em] px-[1em] pt-[.8em] pb-[.6em] [overflow-wrap:anywhere] " +
          (own
            ? "min-h-[5.2em] w-fit max-w-[min(80%,calc(100%_-_4.3em))] min-w-[64%] rounded-br-none bg-[var(--cashier-soft)]"
            : "bg-cashier-raised max-w-[92%] min-w-[min(100%,12em)] " +
              (greeting
                ? "min-h-[7.2em] w-[64%]"
                : "min-h-[7.7em] w-[73%] [&>p:last-of-type]:pr-[3.2em] [&>time]:mt-[-.8em]"))
        }
      >
        {!own && (
          <p className="mb-[.84em] text-[1.2em] font-medium text-[var(--cashier-primary)]">
            AI Helper
          </p>
        )}
        <p className="leading-[1.5] tracking-[-.024em] whitespace-pre-wrap">{message.text}</p>
        <time className="text-cashier-muted mt-auto block text-right text-[1em] leading-[1.25] tracking-[-.03em]">
          {message.time}
        </time>
      </div>
      {own && (
        <div className="relative size-[3.6em] shrink-0">
          <Art image={avatar} alt="Cashier" className="size-full rounded-full bg-cover" />
          <span className="absolute right-0 bottom-0 size-[30%] rounded-full border-2 border-white bg-[#39db16]" />
        </div>
      )}
    </div>
  );
}

// Render the Cashier helper and answer questions from the current demo data.
export function AIHelper({ data, open, onOpenChange }: Props) {
  const dock = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [history, setHistory] = useState<Message[]>([]);
  // Close the helper panel through the parent callback.
  function close() {
    onOpenChange(false);
    launcher.current?.focus({ preventScroll: true });
  }
  // Open or close the helper from its floating button.
  function toggle() {
    if (open) {
      close();
      return;
    }
    if (!history.length)
      setHistory([{ from: "helper", text: "Hi, How can I help you?", time: timeLabel() }]);
    onOpenChange(true);
  }
  useEffect(() => {
    if (!open) return;
    const viewport = window.visualViewport;
    const node = dock.current;
    if (!node) return;
    // Update the helper position when browser size or the visible viewport changes.
    function syncViewport() {
      if (!viewport || !node) return;
      node.style.setProperty("--visible-height", viewport.height + "px");
      node.style.setProperty(
        "--keyboard",
        Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop) + "px",
      );
    }
    syncViewport();
    viewport?.addEventListener("resize", syncViewport);
    viewport?.addEventListener("scroll", syncViewport);
    if (window.matchMedia("(pointer:fine)").matches) input.current?.focus({ preventScroll: true });
    return () => {
      viewport?.removeEventListener("resize", syncViewport);
      viewport?.removeEventListener("scroll", syncViewport);
      node.style.removeProperty("--visible-height");
      node.style.removeProperty("--keyboard");
    };
  }, [open]);
  useEffect(() => {
    const node = log.current;
    if (!open || !node) return;
    const revealLatest = () => {
      node.scrollTop = node.scrollHeight;
    };
    revealLatest();
    const observer = new ResizeObserver(revealLatest);
    observer.observe(node);
    return () => observer.disconnect();
  }, [history, open]);

  return (
    <div
      ref={dock}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          e.preventDefault();
          close();
        }
      }}
      className="pointer-events-none fixed right-[var(--edge)] bottom-[calc(var(--base)+var(--keyboard,0px))] z-30 flex max-h-[calc(var(--visible-height,100dvh)-var(--base)-max(12px,env(safe-area-inset-top)))] flex-col items-end gap-[clamp(10px,1.094vw,24px)] [--base:max(env(safe-area-inset-bottom),clamp(12px,5.85dvh,90px))] [--edge:clamp(12px,4.6875vw,100px)] max-md:[--base:max(14px,env(safe-area-inset-bottom))] max-md:[--edge:14px] md:group-data-[chat=true]/screen:[--base:max(12px,2.667dvh,env(safe-area-inset-bottom))]! md:group-data-[chat=true]/screen:[--edge:var(--chat-inset)]! min-[90rem]:group-data-[home=true]/screen:[--base:min(2.667dvh,40px)] min-[90rem]:group-data-[home=true]/screen:[--edge:min(5.16vw,110px)]"
    >
      {open && (
        <section
          id="cashier-helper"
          role="dialog"
          aria-label="AI Helper"
          className="bg-cashier-surface text-cashier-text pointer-events-auto relative flex h-[clamp(430px,calc(25vw_-_50px),490px)] min-h-0 w-[min(calc(100vw_-_2*var(--edge)),var(--chat-width))] flex-col rounded-[.75em] px-[1.4em] py-[1.6em] text-[clamp(13px,calc(.762vw_-_1.46px),15px)] shadow-[0_5px_18px_#0002] max-md:p-3 max-md:text-sm md:max-h-[calc(80dvh_-_7.8em)] [@media(max-height:680px)]:py-1 [@media(max-height:680px)]:[&_[role=log]_p]:mb-0 [@media(max-height:680px)]:[&_[role=log]>div>div:first-child]:min-h-0 [@media(max-height:680px)]:[&_[role=log]>div>div:first-child]:py-[.48em]"
        >
          <div
            ref={log}
            role="log"
            aria-label="Chat messages"
            aria-live="polite"
            className="flex min-h-0 flex-1 flex-col gap-[1.6em] overflow-y-auto overscroll-contain pb-1 [@media(max-height:680px)]:gap-[.55em]"
          >
            {history.map((message, i) => (
              <Bubble key={i} message={message} greeting={i === 0} />
            ))}
          </div>
          <form
            className="bg-cashier-raised mx-[.25em] mt-[.7em] flex h-[max(44px,3.6em)] shrink-0 items-center rounded-full pr-[.8em] pl-[2.2em]"
            onSubmit={(e) => {
              e.preventDefault();
              const q = input.current?.value.trim();
              if (!q) return;
              const time = timeLabel();
              setHistory((prev) => [
                ...prev,
                { from: "cashier", text: q, time },
                { from: "helper", text: localReply(q, data), time },
              ]);
              e.currentTarget.reset();
              input.current?.focus({ preventScroll: true });
            }}
          >
            <Input
              variant="bare"
              ref={input}
              name="message"
              aria-label="Message"
              autoComplete="off"
              maxLength={180}
              placeholder="Type here"
              className="placeholder:text-cashier-muted min-w-0 flex-1 bg-transparent text-[1.2em] caret-black outline-none max-md:text-base"
            />
            <Button
              type="submit"
              aria-label="Send"
              className="text-cashier-muted hover:text-cashier-text grid size-[max(40px,3em)] shrink-0 place-items-center rounded-full"
            >
              <SendHorizontal size="1.6em" strokeWidth={2.2} />
            </Button>
          </form>
        </section>
      )}
      <Button
        type="button"
        ref={launcher}
        aria-label="AI helper"
        aria-expanded={open}
        aria-controls={open ? "cashier-helper" : undefined}
        onClick={toggle}
        className="text-cashier-text pointer-events-auto grid size-[clamp(56px,min(5.5vw,9dvh),120px)] shrink-0 place-items-center rounded-full bg-[var(--cashier-primary)] shadow-[0_6px_16px_#0003] transition-colors hover:bg-[#d18a47] focus-visible:ring-2 focus-visible:ring-orange-800 max-md:size-14 min-[90rem]:group-data-[home=true]/screen:size-[min(6.25vw,9dvh,120px)]"
      >
        <HelperIcon />
      </Button>
    </div>
  );
}
