"use client";

// Manages the original dev-only cashier code and login feedback.

import { Dialog } from "@/components/ui/Surfaces";
import { Button, Input } from "@/components/ui/Controls";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";

import cashierImg from "@/assets/images/auth/cashier-popup.svg";
import arrow1 from "@/assets/icons/submit-arrow-start.svg";
import arrow2 from "@/assets/icons/submit-arrow-end.svg";
import close from "@/assets/icons/close.svg";

const ROLE_IMAGES = {
  cashier: cashierImg,
};

const FRONTEND_DEMO =
  process.env.NODE_ENV === "development" &&
  process.env.NEXT_PUBLIC_CASHIER_FRONTEND_ONLY === "true";

interface LoginFormProps {
  roleId: keyof typeof ROLE_IMAGES;
  roleLabel: string;
  onClose: () => void;
}

// Render the selected role's sign-in form and local demo code.
export default function LoginForm({ roleId, roleLabel, onClose }: LoginFormProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const demoCodeRef = useRef("");
  const [error, setError] = useState("");

  useEffect(() => {
    const input = inputRef.current;

    if (FRONTEND_DEMO && input) {
      if (!demoCodeRef.current) {
        const digits = String(Math.floor(Math.random() * 10_000_000_000)).padStart(10, "0");

        demoCodeRef.current = `02CA${digits}`;
      }

      input.value = demoCodeRef.current;
    }

    input?.focus();
  }, []);

  // Validate the submitted sign-in details and continue through the configured login flow.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!FRONTEND_DEMO) {
      setError(
        process.env.NODE_ENV === "development"
          ? "Enable frontend-only mode to use the local Cashier demo."
          : "Cashier sign-in is not connected yet.",
      );
      return;
    }

    const enteredCode = inputRef.current?.value.trim().toUpperCase();

    if (!demoCodeRef.current || enteredCode !== demoCodeRef.current) {
      setError("Enter the generated demo code.");
      return;
    }

    router.replace("/home");
  }

  return (
    <Dialog
      onDismiss={onClose}
      title={`${roleLabel} sign in`}
      className="bg-cashier-surface text-cashier-text m-auto w-[clamp(360px,32vw,610px)] max-w-[calc(100vw_-_2rem)] rounded-2xl p-6 backdrop:bg-black/50 xl:p-10"
    >
      <Button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="bg-cashier-raised text-cashier-muted hover:bg-cashier-raised absolute top-4 right-4 flex size-8 cursor-pointer items-center justify-center rounded-full"
      >
        <img src={close.src} alt="" className="size-4" />
      </Button>

      <div className="flex flex-col items-center gap-3">
        <img src={ROLE_IMAGES[roleId].src} alt="" className="h-[246px] w-[164px] object-contain" />
      </div>

      <form onSubmit={handleSubmit} className="mt-8 text-center">
        <label htmlFor="staff-code" className="text-cashier-muted text-lg">
          Please enter your code
        </label>

        <div className="relative mt-3">
          <Input
            variant="bare"
            ref={inputRef}
            id="staff-code"
            type="text"
            defaultValue=""
            onChange={() => setError("")}
            required
            autoComplete="off"
            spellCheck={false}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "staff-code-error" : undefined}
            className="bg-cashier-warm w-full rounded-full px-14 py-3 text-center text-lg tracking-wider outline-none focus:ring-2 focus:ring-orange-200"
          />

          <Button
            type="submit"
            aria-label="Sign in"
            className="bg-cashier-surface text-cashier-muted absolute top-1/2 right-2 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full hover:text-amber-600"
          >
            <img src={arrow1.src} alt="" className="-mr-1 size-4" />
            <img src={arrow2.src} alt="" className="-ml-1 size-4" />
          </Button>
        </div>

        {error && (
          <p id="staff-code-error" role="alert" className="mt-2 text-sm text-red-600">
            {error}
          </p>
        )}
      </form>
    </Dialog>
  );
}
