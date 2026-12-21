/**
 * parse-order-text.ts - simple rule-based parser: "2 paneer tikka aur 4 butter naan" -> items.
 * ALWAYS match the result against the real menu and ask the customer to confirm.
 * For better accuracy use an LLM on the BACKEND (API key never in frontend).
 */
export interface ParsedItem {
  qty: number;
  name: string;
}

export function parseOrderText(text: string): ParsedItem[] {
  return text
    .toLowerCase()
    .split(/\s+(?:aur|and)\s+|,/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const m = part.match(/^(\d+)\s+(.+)$/);
      return m ? { qty: Number(m[1]), name: m[2]!.trim() } : { qty: 1, name: part };
    });
}
