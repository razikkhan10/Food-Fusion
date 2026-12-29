// Reusable buttons and form controls for Cashier.
import { cn } from "@ff/ui";
import { type ComponentPropsWithRef, type ReactNode, useId } from "react";
import { ChevronDown } from "lucide-react";

// Shares button styles while keeping native button props and screen-specific classes.

const sizes = {
  sm: "min-h-9 px-4 text-xs",
  md: "min-h-12 px-6 text-sm",
};

export type ButtonProps = ComponentPropsWithRef<"button"> & {
  variant?: "bare" | "primary" | "outline" | "accent" | "link";
  size?: keyof typeof sizes;
  icon?: ReactNode;
  fullWidth?: boolean;
};

export function Button({
  variant = "bare",
  size,
  icon,
  fullWidth,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={cn(
        variant !== "bare" && ["cashier-button", `cashier-${variant}-button`],
        size && sizes[size],
        fullWidth && "w-full",
        className,
      )}
    >
      {children}
      {icon}
    </button>
  );
}

// Shares input styles and connects optional labels and errors to the native field.

const variants = {
  field: "cashier-field",
  order:
    "mt-1.5 min-h-[clamp(40px,3vw,48px)] w-full rounded-[clamp(8px,.52vw,12px)] border border-[#777] bg-cashier-surface px-[clamp(12px,1.1vw,24px)] py-2 text-[clamp(14px,.95vw,17px)] font-medium outline-none placeholder:text-[clamp(12px,.83vw,14px)] placeholder:font-normal placeholder:text-[#777] focus:border-[#bf803e]",
  bare: "",
};

type InputProps = ComponentPropsWithRef<"input"> & {
  label?: string;
  error?: string;
  wrapperClassName?: string;
  variant?: keyof typeof variants;
};

export function Input({
  label,
  error,
  wrapperClassName,
  variant = "field",
  id,
  className,
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
  ...props
}: InputProps) {
  const generatedId = useId();
  const fieldId = id ?? (label || error ? generatedId : undefined);
  const errorId = error ? `${fieldId}-error` : undefined;
  const field = (
    <input
      {...props}
      id={fieldId}
      className={cn(variants[variant], className)}
      aria-invalid={error ? true : invalid}
      aria-describedby={[describedBy, errorId].filter(Boolean).join(" ") || undefined}
    />
  );

  if (!label && !error) return field;
  return (
    <div className={wrapperClassName}>
      {label && (
        <label htmlFor={fieldId} className="block">
          {label}
        </label>
      )}
      {field}
      {error && (
        <p id={errorId} className="mt-1 text-sm text-rose-700">
          {error}
        </p>
      )}
    </div>
  );
}

// Styles native dropdowns while keeping keyboard and form support.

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
