import { describe, it, expect, beforeEach } from "vitest";
import { useCart } from "./cart.store";

const paneer = { dishId: "d1", name: "Paneer Tikka", price: 25000, qty: 1 };

describe("cart store", () => {
  beforeEach(() => useCart.getState().clear());

  it("adds items and totals in paise", () => {
    useCart.getState().add(paneer);
    useCart.getState().add({ dishId: "d2", name: "Naan", price: 5000, qty: 2 });
    expect(useCart.getState().total()).toBe(35000);
  });
  it("merges the same dish", () => {
    useCart.getState().add(paneer);
    useCart.getState().add(paneer);
    expect(useCart.getState().items).toHaveLength(1);
    expect(useCart.getState().items[0]?.qty).toBe(2);
  });
  it("removes a line when qty reaches 0", () => {
    useCart.getState().add(paneer);
    useCart.getState().changeQty("d1", -1);
    expect(useCart.getState().items).toHaveLength(0);
  });
});
