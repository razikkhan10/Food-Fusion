/** input.tsx - styled text input. Always pair with a <label> for accessibility. */
import type { InputHTMLAttributes } from "react";
import { cn } from "../../lib/cn";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn("h-10 w-full rounded-md border border-gray-300 bg-white px-3 text-sm focus-visible:outline-2", className)}
      {...props}
    />
  );
}
