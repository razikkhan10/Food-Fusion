// Shows order confirmation with the existing two follow-up actions.
import { Button } from "@/components/Button";
import { Check } from "lucide-react";
import { Dialog } from "@/components/Dialog";

export function SuccessDialog({
  orderId,
  onOrders,
  onHome,
}: {
  orderId: number;
  onOrders: () => void;
  onHome: () => void;
}) {
  return (
    <Dialog
      onDismiss={onHome}
      titleId="dine-success-title"
      className="bg-cashier-surface text-cashier-text m-auto max-h-[calc(100dvh-24px)] w-[min(380px,calc(100vw-24px))] overflow-y-auto rounded-[clamp(16px,1.1vw,22px)] px-[clamp(20px,2.4vw,38px)] pt-[clamp(20px,2.5vw,38px)] pb-[clamp(20px,2.4vw,36px)] text-center backdrop:bg-black/50"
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
      <p className="text-cashier-muted mt-[clamp(8px,.8vw,12px)] text-[clamp(13px,.95vw,16px)]">
        Order #{orderId} was saved in this cashier demo.
      </p>
      <div className="mt-[clamp(14px,1.4vw,23px)] grid gap-[clamp(8px,.8vw,13px)] text-[clamp(14px,.95vw,16px)] font-medium">
        <Button
          type="button"
          onClick={onOrders}
          className="min-h-[clamp(40px,3vw,48px)] rounded-full bg-[var(--cashier-primary)] px-4 text-white"
        >
          Go To Orders
        </Button>
        <Button
          type="button"
          onClick={onHome}
          className="bg-cashier-surface min-h-[clamp(40px,3vw,48px)] rounded-full border border-[var(--cashier-primary)] px-4 text-[var(--cashier-primary-ink)]"
        >
          Go To Homepage
        </Button>
      </div>
    </Dialog>
  );
}
