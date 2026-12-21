/**
 * cart.store.ts - Zustand store for the cart / POS draft (browser-only temporary state).
 * Server data (menu, orders) is NOT stored here - that is TanStack Query's job.
 * Money = integer paise.
 */
import { create } from "zustand";

export interface CartItem {
  dishId: string;
  name: string;
  price: number; // paise per unit
  qty: number;
  notes?: string;
}

interface CartState {
  items: CartItem[];
  add: (item: CartItem) => void;
  changeQty: (dishId: string, delta: number) => void;
  clear: () => void;
  total: () => number; // paise
}

export const useCart = create<CartState>((set, get) => ({
  items: [],
  // Same dish again -> increase qty instead of adding a duplicate row.
  add: (item) =>
    set((s) => {
      const existing = s.items.find((i) => i.dishId === item.dishId && i.notes === item.notes);
      if (existing) {
        return { items: s.items.map((i) => (i === existing ? { ...i, qty: i.qty + item.qty } : i)) };
      }
      return { items: [...s.items, item] };
    }),
  // qty reaching 0 removes the line.
  changeQty: (dishId, delta) =>
    set((s) => ({
      items: s.items.map((i) => (i.dishId === dishId ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0),
    })),
  clear: () => set({ items: [] }),
  total: () => get().items.reduce((sum, i) => sum + i.price * i.qty, 0),
}));
