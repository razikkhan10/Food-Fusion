import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
export function Modal({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    el?.showModal();
    return () => el?.close();
  }, []);
  return (
    <dialog
      aria-label={title}
      ref={ref}
      onCancel={close}
      className="m-auto w-[min(92vw,440px)] rounded-3xl p-6 text-sm text-stone-800 shadow-xl backdrop:bg-black/40"
    >
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold">{title}</h2>
        <button aria-label="Close dialog" className="rounded-full bg-stone-50 p-2" onClick={close}>
          <X size={17} />
        </button>
      </div>
      {children}
    </dialog>
  );
}
