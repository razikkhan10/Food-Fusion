import { DiningAnimation } from "../DiningAnimation";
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
    <button
      onClick={go}
      className="group relative m-auto flex flex-col items-center self-center px-2 text-center md:bottom-[4.2vh] min-[72rem]:bottom-[5.6vh] min-[72rem]:max-[87.5rem]:left-[.5%] min-[87.5rem]:bottom-[5.1vh]"
    >
      <DiningAnimation />
      <strong className="mt-[.48em] text-[2em] leading-[1.4] font-semibold text-[#929292] max-md:text-xl">
        {title}
      </strong>
      <span className="mt-[.8em] text-[1.143em] tracking-[.05em] text-[#d79555] max-md:text-sm">
        {action}
      </span>
    </button>
  );
}
