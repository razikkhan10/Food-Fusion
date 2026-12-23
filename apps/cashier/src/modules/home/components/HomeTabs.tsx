import { floors, modes } from "../model";
type Props = {
  board: boolean;
  active: string | undefined;
  onSelect: (index: number) => void;
};
export function HomeTabs({ board, active, onSelect }: Props) {
  return (
    <div className="mr-auto flex flex-wrap gap-2 max-md:w-full min-[72rem]:gap-[2.40476em] min-[87.5rem]:ml-[1.49em] min-[87.5rem]:translate-y-[.25em] min-[87.5rem]:[&>button:first-child]:mr-[.35714em]">
      {(board ? floors : modes).map((name, i) => (
        <button
          key={name}
          aria-pressed={active === name}
          onClick={() => onSelect(i)}
          className={
            "inline-flex items-center justify-center rounded-full bg-[#fffaf5]/85 px-[1.142857em] py-[.571429em] leading-none tracking-normal text-[#707070] ring-1 ring-orange-100 ring-inset hover:bg-orange-100 aria-pressed:bg-[#ffe9d4] aria-pressed:text-[#111111] aria-pressed:ring-0 " +
            (board ? "font-medium" : "font-bold")
          }
        >
          <span
            className="flex h-[1.52381em] items-center justify-center whitespace-nowrap"
            style={board ? undefined : { width: [74 / 21, 119 / 21, 89 / 21][i] + "em" }}
          >
            {name}
          </span>
        </button>
      ))}
    </div>
  );
}
