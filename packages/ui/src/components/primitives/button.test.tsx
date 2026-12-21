import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Button } from "./button";

describe("Button", () => {
  it("renders its label and defaults to type=button", () => {
    render(<Button>Place Order</Button>);
    expect(screen.getByRole("button", { name: "Place Order" })).toHaveAttribute("type", "button");
  });
});
