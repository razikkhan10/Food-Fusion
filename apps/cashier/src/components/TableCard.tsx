// Shows a table's current state and delegates clicks to its caller.
import { Button } from "@/components/Button";
import { CheckCircle2, ReceiptText, ArrowRight } from "lucide-react";
import { TableIcon } from "@/components/TableIcon";
export function TableCard({
  id,
  guest,
  go,
  selected = false,
}: {
  id: number;
  guest?: string;
  go: () => void;
  selected?: boolean;
}) {
  return (
    <Button
      type="button"
      onClick={go}
      aria-label={"Table " + id + " " + (guest || "Available")}
      className={
        "relative flex aspect-[14/15] flex-col justify-between rounded-xl bg-[var(--cashier-soft)] p-[10%] text-left shadow-[0_5px_14px_#39220820] transition hover:-translate-y-1 hover:ring-1 hover:ring-amber-600 " +
        (selected ? "ring-1 ring-stone-500" : "")
      }
    >
      <TableIcon />
      {guest && (
        <CheckCircle2
          aria-label="Booked"
          className="absolute top-[7%] right-[7%] h-auto w-[14%] rounded-full bg-lime-500 text-white"
        />
      )}
      <span className="flex w-full items-center justify-between gap-1 text-[.86em]">
        <span className="min-w-0">
          Table {id}
          <strong className="block truncate font-medium">{guest || "Available"}</strong>
        </span>
        <span className="bg-cashier-surface/40 rounded-md p-1">
          {guest ? <ReceiptText size={16} /> : <ArrowRight size={16} />}
        </span>
      </span>
    </Button>
  );
}
