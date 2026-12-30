"use client";

// Shared cards, artwork and dialogs for Cashier.
import { cn } from "@ff/ui";
import { type ComponentPropsWithoutRef, useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Controls";
import type { StaticImageData } from "next/image";

// Provides the shared surface for cards and sections.

// Render a standard section or article and pass through the screen's content and HTML props.
export function Card({
  as: Tag = "section",
  className,
  ...props
}: ComponentPropsWithoutRef<"section"> & { as?: "section" | "article" }) {
  return <Tag {...props} className={cn("cashier-card", className)} />;
}

// Shares modal focus, Escape handling and the standard title bar.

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

// Add the standard heading and close action to the shared dialog shell.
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

// Shapes imported image artwork for reuse without copying asset imports.

// Render reusable Cashier artwork from an imported asset with the caller's label and classes.
export function Art({
  image,
  className = "",
  alt = "",
}: {
  image: StaticImageData | string;
  className?: string;
  alt?: string;
}) {
  return (
    <span
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={!alt}
      className={"block bg-center bg-no-repeat " + className}
      style={{
        backgroundImage: "url(" + (typeof image === "string" ? image : image.src) + ")",
      }}
    />
  );
}
