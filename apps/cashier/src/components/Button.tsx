import type { ComponentPropsWithRef } from "react";

type ButtonProps = ComponentPropsWithRef<"button"> & {
  variant?: "bare" | "primary";
};

// One button primitive keeps browser semantics and accepts screen-specific layout props.
export function Button({ variant = "bare", className, ...props }: ButtonProps) {
  const style = variant === "primary" ? `cashier-primary-button ${className ?? ""}` : className;
  return <button {...props} className={style} />;
}
