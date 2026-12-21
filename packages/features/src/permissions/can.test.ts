import { describe, it, expect } from "vitest";
import { can } from "./can";

describe("can()", () => {
  it("cashier cannot change menu price", () => expect(can("cashier", "menu.price.update")).toBe(false));
  it("waiter cannot settle payment", () => expect(can("waiter", "payment.collect")).toBe(false));
  it("cashier can collect payment", () => expect(can("cashier", "payment.collect")).toBe(true));
  it("manager can toggle menu stock", () => expect(can("manager", "menu.stock.toggle")).toBe(true));
  it("admin can do anything", () => expect(can("admin", "anything.at.all")).toBe(true));
});
