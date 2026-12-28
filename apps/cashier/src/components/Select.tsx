import { ChevronDown } from "lucide-react";
import type { ComponentPropsWithRef } from "react";

type SelectProps = ComponentPropsWithRef<"select">;

// Preserve native keyboard navigation and form validation across Cashier dropdowns.
export function Select({ className, children, ...props }: SelectProps) {
  return (
    <span className={["cashier-select-wrap", className].filter(Boolean).join(" ")}>
      <select {...props} className="cashier-select">
        {children}
      </select>
      <ChevronDown aria-hidden="true" className="cashier-select-chevron" />
    </span>
  );
}
