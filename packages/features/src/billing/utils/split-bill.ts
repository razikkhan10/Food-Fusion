/**
 * split-bill.ts - split a total equally between N people without losing a paisa.
 * The remainder paise are given one each to the first people, so parts always add up to the total.
 */
export function splitEqually(totalPaise: number, people: number): number[] {
  if (!Number.isInteger(totalPaise) || totalPaise < 0) throw new Error("totalPaise must be a non-negative integer");
  if (!Number.isInteger(people) || people < 1) throw new Error("people must be >= 1");
  const base = Math.floor(totalPaise / people);
  const remainder = totalPaise % people;
  return Array.from({ length: people }, (_, i) => base + (i < remainder ? 1 : 0));
}
