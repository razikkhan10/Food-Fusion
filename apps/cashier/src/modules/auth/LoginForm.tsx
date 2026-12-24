"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";

import cashierImg from "../../../public/assets/login-popup/cashier.svg";
import arrow1 from "../../../public/assets/icons/arrow1.svg";
import arrow2 from "../../../public/assets/icons/arrow2.svg";
import close from "../../../public/assets/icons/close.svg";

const ROLE_IMAGES = {
  cashier: cashierImg,
};

const IS_DEV = process.env.NODE_ENV === "development";

interface LoginFormProps {
  roleId: keyof typeof ROLE_IMAGES;
  roleLabel: string;
  onClose: () => void;
}

export default function LoginForm({ roleId, roleLabel, onClose }: LoginFormProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const demoCodeRef = useRef("");
  const [error, setError] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    const input = inputRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    if (IS_DEV && input) {
      if (!demoCodeRef.current) {
        const digits = String(Math.floor(Math.random() * 10_000_000_000)).padStart(10, "0");

        demoCodeRef.current = `02CA${digits}`;
      }

      input.value = demoCodeRef.current;
    }

    input?.focus();
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!IS_DEV) {
      setError("Cashier sign-in is not connected yet.");
      return;
    }

    const enteredCode = inputRef.current?.value.trim().toUpperCase();

    if (!demoCodeRef.current || enteredCode !== demoCodeRef.current) {
      setError("Enter the generated demo code.");
      return;
    }

    router.replace("/login/home-preview");
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-label={`${roleLabel} sign in`}
      className="m-auto w-[clamp(360px,32vw,610px)] max-w-[calc(100vw_-_2rem)] rounded-2xl bg-white p-6 text-gray-900 backdrop:bg-black/50 xl:p-10"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 flex size-8 cursor-pointer items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200"
      >
        <img src={close.src} alt="" className="size-4" />
      </button>

      <div className="flex flex-col items-center gap-3">
        <img src={ROLE_IMAGES[roleId].src} alt="" className="h-[246px] w-[164px] object-contain" />
      </div>

      <form onSubmit={handleSubmit} className="mt-8 text-center">
        <label htmlFor="staff-code" className="text-lg text-gray-600">
          Please enter your code
        </label>

        <div className="relative mt-3">
          <input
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
            className="w-full rounded-full bg-orange-100 px-14 py-3 text-center text-lg tracking-wider outline-none focus:ring-2 focus:ring-orange-200"
          />

          <button
            type="submit"
            aria-label="Sign in"
            className="absolute top-1/2 right-2 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-gray-600 hover:text-amber-600"
          >
            <img src={arrow1.src} alt="" className="-mr-1 size-4" />
            <img src={arrow2.src} alt="" className="-ml-1 size-4" />
          </button>
        </div>

        {error && (
          <p id="staff-code-error" role="alert" className="mt-2 text-sm text-red-600">
            {error}
          </p>
        )}
      </form>
    </dialog>
  );
}
