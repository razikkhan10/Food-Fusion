"use client";

import { X } from "lucide-react";
import { Button } from "@/components/Button";
import { useEffect, useRef, type ReactNode } from "react";

type DialogProps = {
  title?: string;
  titleId?: string;
  onDismiss: () => void;
  className?: string;
  children: ReactNode;
};

// Share native modal focus and Escape behavior across login, recommendations and success.
export function Dialog({ title, titleId, onDismiss, className, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
      className={className}
    >
      {children}
    </dialog>
  );
}

// Standard dialog header shared by recommendations and register forms.
const defaultClassName =
  "m-auto w-[min(92vw,440px)] rounded-3xl p-6 text-sm text-cashier-text shadow-xl backdrop:bg-black/40";

type ModalProps = {
  title: string;
  close: () => void;
  children: ReactNode;
  className?: string;
};

export function Modal({ title, close, children, className = defaultClassName }: ModalProps) {
  return (
    <Dialog title={title} onDismiss={close} className={className}>
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">{title}</h2>
        <Button
          type="button"
          aria-label="Close dialog"
          className="bg-cashier-raised shrink-0 rounded-full p-2"
          onClick={close}
        >
          <X size={17} aria-hidden="true" />
        </Button>
      </div>

      {children}
    </Dialog>
  );
}
