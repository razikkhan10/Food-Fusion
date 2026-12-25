import { Minus, Plus, Pencil } from "lucide-react";
import { itemPrice, menu, total } from "../home/model";
import type { Order } from "../home/types/home.types";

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
    <span className="inline-flex shrink-0 items-center gap-1 rounded-sm bg-[#fff1e5] p-0.5 text-[clamp(12px,.8vw,14px)]">
      <button
        type="button"
        aria-label={`Decrease ${name}`}
        onClick={() => change(index, -1)}
        className="grid size-[clamp(26px,1.7vw,32px)] place-items-center rounded-sm bg-white"
      >
        <Minus size={12} />
      </button>
      <span className="min-w-4 text-center tabular-nums">{count}</span>
      <button
        type="button"
        aria-label={`Increase ${name}`}
        onClick={() => change(index, 1)}
        className="grid size-[clamp(26px,1.7vw,32px)] place-items-center rounded-sm bg-white"
      >
        <Plus size={12} />
      </button>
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
        {items.length === 0 && <p className="py-4 text-stone-500">No items added yet.</p>}
        {items.map(({ index, name, count, details }, position) => (
          <div key={index} className="py-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span>
                {position + 1}. {name}
              </span>
              <Quantity {...{ index, count, name, change }} />
            </div>
            <div className="mt-1.5 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => editItem(index)}
                aria-label={`Edit ${name} notes`}
                className="flex min-w-0 items-center gap-2 text-left text-[clamp(12px,.78vw,14px)] text-stone-500"
              >
                <Pencil size={13} className="shrink-0 text-[#6859cd]" />
                <span className="line-clamp-2">
                  {details?.notes ? `Notes: ${details.notes}` : "Notes / Add Ons"}
                </span>
              </button>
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
    <div className="min-h-[clamp(108px,11vh,155px)] overflow-x-auto rounded-[18px] border border-stone-200 bg-white">
      <table className="w-full min-w-[440px] border-collapse text-left text-[clamp(12px,.84vw,15px)]">
        <thead className="bg-[#fff1e5]">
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
            <tr className="border-b border-stone-100" key={index}>
              <td className="px-2.5 py-1.5 xl:px-3.5">{position + 1}</td>
              <td className="px-2.5 py-1.5 xl:px-3.5">{name}</td>
              <td className="px-2.5 py-1.5 xl:px-3.5">
                <button
                  type="button"
                  onClick={() => editItem(index)}
                  aria-label={`Edit ${name} notes`}
                  className="text-left text-stone-600 hover:text-[#6859cd]"
                >
                  {[...(details?.extras.map((extra) => extra.name) ?? []), details?.notes]
                    .filter(Boolean)
                    .join(", ") || "Add notes"}
                </button>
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
