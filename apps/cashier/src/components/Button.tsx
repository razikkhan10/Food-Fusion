import type { ComponentPropsWithRef } from "react";

export type ButtonProps = ComponentPropsWithRef<"button"> & {
  variant?: "bare" | "primary" | "outline" | "accent";
};

// One button primitive keeps browser semantics and accepts screen-specific layout props.
export function Button({ variant = "bare", className, ...props }: ButtonProps) {
  const style =
    variant === "bare"
      ? className
      : ["cashier-button", `cashier-${variant}-button`, className].filter(Boolean).join(" ");
  return <button {...props} className={style} />;
}
