"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";

// Popup images for each role
import cashierImg from "../../../public/assets/login-popup/cashier.svg";

//Arrow and close icons
import arrow1 from "../../../public/assets/icons/arrow1.svg";
import arrow2 from "../../../public/assets/icons/arrow2.svg";
import close from "../../../public/assets/icons/close.svg";

const ROLE_IMAGES = {
  cashier: cashierImg,
};

// DEMO ONLY: Replace with a real API check.
const DEMO_CODE = "02CA7566347585";

// Route of the home page shown after sign-in
const HOME_ROUTE = "/";

interface LoginFormProps {
  roleId: keyof typeof ROLE_IMAGES;
  roleLabel: string;
  onClose: () => void;
}

/** Sign-in popup: the user enters a staff code for the selected role. */
export default function LoginForm({ roleId, roleLabel, onClose }: LoginFormProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  // Open as a modal (dimmed background, Esc to close) and focus the input
  useEffect(() => {
    if (!dialogRef.current?.open) dialogRef.current?.showModal();
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (code.trim() === DEMO_CODE) {
      router.replace(HOME_ROUTE);
    } else {
      setError("Invalid code. Please try again.");
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-label={`${roleLabel} sign in`}
      className="m-auto w-[clamp(360px,32vw,610px)] max-w-[calc(100vw-2rem)] rounded-2xl bg-white p-6 text-gray-900 backdrop:bg-black/50 xl:p-10"
    >
      {/* Close button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 flex size-8 cursor-pointer items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200"
      >
        <img src={close.src} alt="" className="size-4" />
      </button>

      {/* Role image and name */}
      <div className="flex flex-col items-center gap-3">
        <img src={ROLE_IMAGES[roleId].src} alt="" className="h-[246px] w-[164px] object-contain" />
      </div>

      {/* Staff code */}
      <form onSubmit={handleSubmit} className="mt-8 text-center">
        <label htmlFor="staff-code" className="text-lg text-gray-600">
          Please enter your code
        </label>

        <div className="relative mt-3">
          <input
            ref={inputRef}
            id="staff-code"
            value={code}
            onChange={(e) => {
              setCode(e.target.value.toUpperCase());
              setError("");
            }}
            required
            autoComplete="off"
            className="w-full rounded-full bg-orange-100 px-14 py-3 text-center text-lg outline-none focus:ring-2 focus:ring-orange-100"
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
          <p role="alert" className="mt-2 text-sm text-red-600">
            {error}
          </p>
        )}
      </form>
    </dialog>
  );
}
