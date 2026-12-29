"use client";

// Home content, including the empty state and its animation.
import { tableGroups } from "@/modules/orderModel";
import { Card } from "@/components/ui/Surfaces";
import { TableSection, TableCard } from "@/components/features/Tables";
import { OrderDetails } from "@/components/features/OrderCards";
import type { HomeController } from "@/hooks/useHome";
import { Button } from "@/components/ui/Controls";
import { useEffect, useRef } from "react";

// Chooses the table, empty or filtered order views.

type Props = Pick<
  HomeController,
  "board" | "visible" | "openTable" | "selected" | "view" | "filtered" | "q" | "mode" | "start"
>;
export function HomeContent({
  board,
  visible,
  openTable,
  selected,
  view,
  filtered,
  q,
  mode,
  start,
}: Props) {
  return (
    <>
      <div className="flex flex-1 [scrollbar-width:none] flex-col overflow-y-auto pt-[.07em] has-[section]:pb-24 md:group-data-[chat=true]/screen:pr-[calc(var(--chat-width)+var(--chat-inset)_-_4em)] [&::-webkit-scrollbar]:hidden">
        {board ? (
          <>
            {tableGroups.map(({ seats, title }) => (
              <TableSection
                key={seats}
                title={title}
                seats={seats}
                tables={visible}
                selected={selected}
                onTableClick={openTable}
                compact
              />
            ))}
            {!visible.length && <p className="my-6">No matching tables on this floor.</p>}
          </>
        ) : filtered.length ? (
          <div className="cashier-table-grid cashier-table-grid-compact mt-5 p-1">
            {filtered.map((o) =>
              o.table ? (
                <TableCard
                  key={o.id}
                  id={o.table}
                  guest={o.guest}
                  status="Active"
                  onClick={() => view(o)}
                  selected={o.id === selected}
                />
              ) : (
                <Card
                  as="article"
                  className="rounded-xl bg-[var(--cashier-soft)] p-4 text-left break-words shadow-md"
                  key={o.id}
                >
                  <OrderDetails order={o} onOpen={() => view(o)} />
                </Card>
              ),
            )}
          </div>
        ) : q ? (
          <p className="py-6">No matching orders.</p>
        ) : (
          <EmptyState
            title={mode === "Dine In" ? "No Active Tables" : "No " + mode + " Orders"}
            action={
              mode === "Dine In"
                ? "Ready to Book your first one? Let’s get started!"
                : "Create your first " + mode + " order"
            }
            go={start}
          />
        )}
      </div>
    </>
  );
}

// Displays the empty view and its illustration for the active mode.

function EmptyState({ title, action, go }: { title: string; action: string; go: () => void }) {
  return (
    <Button
      onClick={go}
      className="group relative m-auto flex flex-col items-center self-center px-2 text-center md:bottom-[4.2vh] min-[72rem]:bottom-[5.6vh] min-[72rem]:max-[87.5rem]:left-[.5%] min-[87.5rem]:bottom-[5.1vh]"
    >
      <DiningAnimation />
      <strong className="text-cashier-muted mt-[.48em] text-[clamp(19px,1.55vw,29px)] leading-[1.4] font-semibold max-md:text-xl">
        {title}
      </strong>
      <span className="mt-[.8em] text-[clamp(13px,1vw,17px)] tracking-[.05em] text-[var(--cashier-primary)] max-md:text-sm">
        {action}
      </span>
    </Button>
  );
}

// Renders the decorative dining illustration and its motion.

// Coordinates in a 416-unit viewBox. Each row is rest, outward tilt, rebound.
// Interpolating the same joints keeps the legs connected to the seats.
const poses = {
  lamp: [
    [208, 63, 208, 90, 169, 136, 208, 136, 247, 136, 208, 90],
    [208, 60, 205, 82, 154, 113, 197, 145, 248, 126, 205, 82],
    [208, 68, 212, 110, 178, 164, 216, 194, 253, 159, 212, 110],
  ],
  rays: [
    [178, 162, 172, 172, 208, 170, 208, 182, 238, 162, 244, 172],
    [175, 123, 175, 123, 199, 127, 199, 127, 225, 129, 225, 129],
    [191, 204, 185, 215, 221, 211, 221, 220, 246, 200, 251, 208],
  ],
  top: [
    [138, 231, 278, 231, 278, 256, 138, 256],
    [140, 196, 278, 212, 275, 238, 137, 222],
    [138, 247, 278, 238, 278, 265, 138, 272],
  ],
  legs: [
    [188, 256, 164, 352, 228, 256, 251, 352],
    [188, 228, 164, 352, 224, 232, 251, 352],
    [188, 269, 164, 352, 228, 267, 251, 352],
  ],
  chair: [
    [66, 231, 92, 231, 92, 283, 138, 283, 138, 309, 88, 309, 66, 309, 66, 285],
    [27, 234, 50, 226, 65, 280, 114, 273, 118, 298, 72, 306, 51, 309, 43, 287],
    [83, 228, 107, 232, 93, 286, 139, 290, 137, 316, 85, 312, 64, 310, 70, 288],
  ],
  feet: [
    [78, 308, 66, 352, 127, 310, 138, 352],
    [58, 305, 53, 352, 105, 301, 124, 341],
    [80, 312, 66, 352, 127, 315, 138, 352],
  ],
};
type Part = keyof typeof poses;
const paths: Record<Part, string> = {
  lamp: "M L L Q L",
  rays: "M L M L M L",
  top: "M L L L Z",
  legs: "M L M L",
  chair: "M L L L L L Q Z",
  feet: "M L M L",
};
function path(part: Part, position = 0) {
  const rest = poses[part][0]!;
  const target = poses[part][position < 0 ? 2 : 1]!;
  let i = 0;
  return paths[part].replace(/[MLQ]/g, (cmd) => {
    const end = i + (cmd === "Q" ? 4 : 2);
    let path = cmd;
    while (i < end) {
      const start = rest[i]!;
      path += " " + (start + (target[i]! - start) * Math.abs(position)).toFixed(2);
      i++;
    }
    return path;
  });
}
const timing = [
  [0, 0],
  [330, 0.04],
  [640, 0.8],
  [980, 1],
  [1600, 0.92],
  [2350, -1],
  [2800, -0.35],
  [3600, 0],
] as const;
function poseAt(ms: number) {
  for (let i = 1; i < timing.length; i++) {
    const [end, to] = timing[i]!;
    if (ms > end) continue;
    const [start, from] = timing[i - 1]!;
    const t = (ms - start) / (end - start);
    return from + (to - from) * t * t * (3 - 2 * t);
  }
  return 0;
}
function DiningAnimation() {
  const icon = useRef<SVGSVGElement>(null);
  const frame = useRef<number | null>(null);
  function play() {
    const svg = icon.current;
    if (!svg) return;
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    const parts = Array.from(svg.querySelectorAll<SVGPathElement>("path[data-part]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const start = performance.now();
    function tick(now: number) {
      const elapsed = Math.max(0, now - start);
      const position = reduced.matches ? 0 : poseAt(elapsed);
      for (const el of parts) {
        const part = el.dataset.part as Part;
        el.setAttribute("d", path(part, position));
        if (part === "rays")
          el.setAttribute("opacity", String(Math.max(0, Math.min(1, 1 - 2 * position))));
      }
      frame.current = !reduced.matches && elapsed < 3600 ? requestAnimationFrame(tick) : null;
    }
    tick(start);
  }
  useEffect(() => {
    play();
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, []);
  const part = (name: Part) => <path data-part={name} d={path(name)} />;
  return (
    <svg
      ref={icon}
      onMouseEnter={play}
      viewBox="0 0 416 416"
      aria-hidden="true"
      className="block size-[min(15.714286em,29vh)] md:translate-x-[.38em]"
      fill="none"
      stroke="#6f6f6f"
      strokeWidth="14"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="416" height="416" fill="transparent" stroke="none" />
      <g stroke="#d79555">
        {part("lamp")}
        {part("rays")}
      </g>
      {part("legs")}
      {part("top")}
      {part("feet")}
      {part("chair")}
      <g transform="translate(416 0) scale(-1 1)">
        {part("feet")}
        {part("chair")}
      </g>
    </svg>
  );
}
