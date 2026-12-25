// Reuses quantity controls and renders the order draft or compact cart.
import { Button } from "@/components/Button";
import { Minus, Plus, Pencil } from "lucide-react";
import { itemPrice, menu, total } from "@/utils/orderModel";
import type { Order } from "@/types/home";

export const rupees = (value: number) => "₹ " + value.toLocaleString("en-IN");

export function Quantity({
  index,
  count,
  name,
  change,
}: {
  index: number;
  count: number;
  name: string;
  change: (index: number, delta: number) => void;
}) {
  return (
    <span className="bg-cashier-warm inline-flex shrink-0 items-center gap-1 rounded-sm p-0.5 text-[clamp(12px,.8vw,14px)]">
      <Button
        type="button"
        aria-label={`Decrease ${name}`}
        onClick={() => change(index, -1)}
        className="bg-cashier-surface grid size-[clamp(26px,1.7vw,32px)] place-items-center rounded-sm"
      >
        <Minus size={12} />
      </Button>
      <span className="min-w-4 text-center tabular-nums">{count}</span>
      <Button
        type="button"
        aria-label={`Increase ${name}`}
        onClick={() => change(index, 1)}
        className="bg-cashier-surface grid size-[clamp(26px,1.7vw,32px)] place-items-center rounded-sm"
      >
        <Plus size={12} />
      </Button>
    </span>
  );
}

export function OrderCart({
  order,
  change,
  editItem,
  compact = false,
  summary = true,
}: {
  order: Order;
  change: (index: number, delta: number) => void;
  editItem: (index: number) => void;
  compact?: boolean;
  summary?: boolean;
}) {
  const items = menu.flatMap(([name], index) => {
    const count = order.items[index] ?? 0;
    return count > 0 ? [{ index, name, count, details: order.itemDetails?.[index] }] : [];
  });

  if (compact)
    return (
      <div className="divide-y divide-stone-200">
        {items.length === 0 && <p className="text-cashier-muted py-4">No items added yet.</p>}
        {items.map(({ index, name, count, details }, position) => (
          <div key={index} className="py-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span>
                {position + 1}. {name}
              </span>
              <Quantity {...{ index, count, name, change }} />
            </div>
            <div className="mt-1.5 flex items-center justify-between gap-2">
              <Button
                type="button"
                onClick={() => editItem(index)}
                aria-label={`Edit ${name} notes`}
                className="text-cashier-muted flex min-w-0 items-center gap-2 text-left text-[clamp(12px,.78vw,14px)]"
              >
                <Pencil size={13} className="shrink-0 text-[#6859cd]" />
                <span className="line-clamp-2">
                  {details?.notes ? `Notes: ${details.notes}` : "Notes / Add Ons"}
                </span>
              </Button>
              <span className="shrink-0 font-medium">
                {rupees(itemPrice(index, order.itemDetails) * count)}
              </span>
            </div>
          </div>
        ))}
        {summary && (
          <div className="flex justify-between gap-2 py-3 font-semibold">
            <span>Subtotal ({items.length} items)</span>
            <span>{rupees(total(order.items, order.itemDetails))}</span>
          </div>
        )}
      </div>
    );

  return (
    <div className="border-cashier-border bg-cashier-surface min-h-[clamp(108px,11vh,155px)] overflow-x-auto rounded-[18px] border">
      <table className="w-full min-w-[440px] border-collapse text-left text-[clamp(12px,.84vw,15px)]">
        <thead className="bg-cashier-warm">
          <tr>
            {["S.No.", "Item’s Name", "Notes/Add Ons", "Quantity", "Price", "Amount"].map(
              (label) => (
                <th key={label} scope="col" className="px-2.5 py-2 font-medium xl:px-3.5">
                  {label}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {items.map(({ index, name, count, details }, position) => (
            <tr className="border-cashier-border border-b" key={index}>
              <td className="px-2.5 py-1.5 xl:px-3.5">{position + 1}</td>
              <td className="px-2.5 py-1.5 xl:px-3.5">{name}</td>
              <td className="px-2.5 py-1.5 xl:px-3.5">
                <Button
                  type="button"
                  onClick={() => editItem(index)}
                  aria-label={`Edit ${name} notes`}
                  className="text-cashier-muted text-left hover:text-[#6859cd]"
                >
                  {[...(details?.extras.map((extra) => extra.name) ?? []), details?.notes]
                    .filter(Boolean)
                    .join(", ") || "Add notes"}
                </Button>
              </td>
              <td className="px-2.5 py-1.5 xl:px-3.5">
                <Quantity {...{ index, count, name, change }} />
              </td>
              <td className="px-2.5 py-1.5 whitespace-nowrap xl:px-3.5">
                {rupees(itemPrice(index, order.itemDetails))}
              </td>
              <td className="px-2.5 py-1.5 whitespace-nowrap xl:px-3.5">
                {rupees(itemPrice(index, order.itemDetails) * count)}
              </td>
            </tr>
          ))}
        </tbody>
        {items.length > 0 && (
          <tfoot>
            <tr>
              <th colSpan={5} scope="row" className="px-2.5 py-2 text-right font-medium">
                Total
              </th>
              <td className="px-2.5 py-2 font-semibold whitespace-nowrap xl:px-3.5">
                {rupees(total(order.items, order.itemDetails))}
              </td>
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}
