import { Check } from "lucide-react";
import { useEffect, useRef } from "react";

export function SuccessDialog({
  orderId,
  onOrders,
  onHome,
}: {
  orderId: number;
  onOrders: () => void;
  onHome: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      onCancel={(event) => {
        event.preventDefault();
        onHome();
      }}
      aria-labelledby="dine-success-title"
      className="m-auto max-h-[calc(100dvh-24px)] w-[min(380px,calc(100vw-24px))] overflow-y-auto rounded-[clamp(16px,1.1vw,22px)] bg-white px-[clamp(20px,2.4vw,38px)] pt-[clamp(20px,2.5vw,38px)] pb-[clamp(20px,2.4vw,36px)] text-center text-[#303030] backdrop:bg-black/50"
    >
      <span
        aria-hidden="true"
        className="mx-auto grid size-[clamp(64px,5vw,84px)] place-items-center rounded-full bg-[#95d82b] p-1.5 text-white ring-[clamp(3px,.26vw,5px)] ring-[#95d82b] ring-inset"
      >
        <span className="grid size-full place-items-center rounded-full border-[clamp(3px,.26vw,5px)] border-white">
          <Check className="size-[72%]" strokeWidth={2.8} />
        </span>
      </span>
      <h2
        id="dine-success-title"
        className="mt-[clamp(12px,1vw,18px)] text-[clamp(21px,1.5vw,26px)] leading-[1.45] font-semibold"
      >
        Order Generated
        <br />
        Successfully!
      </h2>
      <p className="mt-[clamp(8px,.8vw,12px)] text-[clamp(13px,.95vw,16px)] text-[#707070]">
        Order #{orderId} was saved in this cashier demo.
      </p>
      <div className="mt-[clamp(14px,1.4vw,23px)] grid gap-[clamp(8px,.8vw,13px)] text-[clamp(14px,.95vw,16px)] font-medium">
        <button
          type="button"
          onClick={onOrders}
          className="min-h-[clamp(40px,3vw,48px)] rounded-full bg-[#d79555] px-4 text-white"
        >
          Go To Orders
        </button>
        <button
          type="button"
          onClick={onHome}
          className="min-h-[clamp(40px,3vw,48px)] rounded-full border border-[#d79555] bg-white px-4 text-[#aa682d]"
        >
          Go To Homepage
        </button>
      </div>
    </dialog>
  );
}
