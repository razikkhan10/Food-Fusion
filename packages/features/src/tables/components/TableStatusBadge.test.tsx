import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { TableStatusBadge } from "./TableStatusBadge";

describe("TableStatusBadge", () => {
  it("shows payment pending with red styling hook", () => {
    render(<TableStatusBadge status="payment_pending" />);
    expect(screen.getByText("Payment Pending")).toHaveAttribute("data-status", "payment_pending");
  });
});
