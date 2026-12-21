/** price-tag.tsx - shows a price from integer paise, formatted as INR. */
import { formatINR } from "@ff/utils";

export function PriceTag({ paise, className }: { paise: number; className?: string }) {
  return <span className={className}>{formatINR(paise)}</span>;
}
