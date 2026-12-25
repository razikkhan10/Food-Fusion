// Chooses the table, empty or filtered order views.
import { Card } from "@/components/Card";
import { TableSection } from "@/components/TableSection";
import { TableCard } from "@/components/TableCard";
import { EmptyState } from "@/components/EmptyState";
import { OrderDetails } from "@/components/OrderDetails";
import type { HomeController } from "@/hooks/useHome";
type Props = Pick<
  HomeController,
  | "board"
  | "visible"
  | "data"
  | "selected"
  | "view"
  | "create"
  | "filtered"
  | "q"
  | "mode"
  | "start"
>;
export function HomeContent({
  board,
  visible,
  data,
  selected,
  view,
  create,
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
            {[2, 4, 12].map((n) => {
              const group = visible.filter((t) => t.seats === n);
              return group.length ? (
                <TableSection
                  key={n}
                  title={n === 12 ? "Table for Family" : "Table for " + n + " members"}
                  capacity={n === 12 ? 12 : undefined}
                >
                  {group.map((t) => {
                    const o = data.orders.find((x) => x.table === t.id);
                    return (
                      <TableCard
                        key={t.id}
                        id={t.id}
                        guest={o?.guest}
                        selected={!!o && selected === o.id}
                        go={() => (o ? view(o) : create(t.id))}
                      />
                    );
                  })}
                </TableSection>
              ) : null;
            })}
            {!visible.length && <p className="my-6">No matching tables on this floor.</p>}
          </>
        ) : filtered.length ? (
          <div className="mt-5 grid grid-cols-[repeat(auto-fill,minmax(min(100%,var(--cashier-home-tile)),var(--cashier-home-tile)))] gap-[1.14em] p-1 min-[87.5rem]:gap-[1.71em]">
            {filtered.map((o) =>
              o.table ? (
                <TableCard
                  key={o.id}
                  id={o.table}
                  guest={o.guest}
                  go={() => view(o)}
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
