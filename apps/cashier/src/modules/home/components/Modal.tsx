"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

const defaultClassName =
  "m-auto w-[min(92vw,440px)] rounded-3xl p-6 text-sm text-stone-800 shadow-xl backdrop:bg-black/40";

type ModalProps = {
  title: string;
  close: () => void;
  children: ReactNode;
  className?: string;
};

export function Modal({ title, close, children, className = defaultClassName }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (!dialog.open) dialog.showModal();

    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      className={className}
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">{title}</h2>
        <button
          type="button"
          aria-label="Close dialog"
          className="shrink-0 rounded-full bg-stone-50 p-2"
          onClick={close}
        >
          <X size={17} aria-hidden="true" />
        </button>
      </div>

      {children}
    </dialog>
  );
}
