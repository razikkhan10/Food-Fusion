// Displays the empty view and its illustration for the active mode.
import { Button } from "@/components/Button";
import { DiningAnimation } from "@/components/DiningAnimation";
export function EmptyState({
  title,
  action,
  go,
}: {
  title: string;
  action: string;
  go: () => void;
}) {
  return (
    <Button
      onClick={go}
      className="group relative m-auto flex flex-col items-center self-center px-2 text-center md:bottom-[4.2vh] min-[72rem]:bottom-[5.6vh] min-[72rem]:max-[87.5rem]:left-[.5%] min-[87.5rem]:bottom-[5.1vh]"
    >
      <DiningAnimation />
      <strong className="text-cashier-muted mt-[.48em] text-[clamp(19px,1.55vw,29px)] leading-[1.4] font-semibold max-md:text-xl">
        {title}
      </strong>
      <span className="mt-[.8em] text-[clamp(13px,1vw,17px)] tracking-[.05em] text-[var(--cashier-primary)] max-md:text-sm">
        {action}
      </span>
    </Button>
  );
}
