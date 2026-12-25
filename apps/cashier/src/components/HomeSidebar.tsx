// Shares sidebar navigation across Home, Menu and Tables.
import { Button } from "@/components/Button";
import { X } from "lucide-react";
import { HomeIcon } from "@/components/HomeIcon";
import { Art } from "@/components/Art";
import avatar from "@/images/home/cashier.png";
const entries = [
  "Home",
  "Menu",
  "Tables",
  "Orders",
  "Schedule",
  "Staff Data",
  "Settings",
  "Logout",
] as const;
type Props = {
  menuActive?: boolean;
  board: boolean;
  mini: boolean;
  mobile: boolean;
  collapse: (value: boolean) => void;
  drawer: (value: boolean) => void;
  navigate: (name: string) => void;
};
export function HomeSidebar({
  board,
  mini,
  mobile,
  collapse,
  drawer,
  navigate,
  menuActive = false,
}: Props) {
  const hidden = mobile ? "" : mini ? "md:hidden" : "md:max-[72rem]:hidden";
  return (
    <aside
      className={
        "bg-cashier-surface relative h-full shrink-0 [scrollbar-width:none] overflow-y-auto rounded-r-[2.14em] shadow-[4px_1px_14px_#0002] md:w-[5.86em] [&::-webkit-scrollbar]:hidden " +
        (mobile
          ? "md:max-[72rem]:absolute md:max-[72rem]:w-[19.714em]!"
          : mini
            ? ""
            : "min-[72rem]:w-[19.714em]!"
        ).concat(" ") +
        (mobile ? "z-40 max-md:fixed max-md:w-60" : "max-md:hidden")
      }
    >
      <div
        className={
          "absolute top-[.88em] " +
          (mini ? "left-1/2 -translate-x-1/2" : "right-[1.214em] md:max-[72rem]:hidden")
        }
      >
        <Button
          aria-label="Toggle sidebar"
          className="bg-cashier-warm hidden size-[2.86em] place-items-center rounded-[.7em] border border-[#e4d3bf] text-[#754d24] md:grid"
          onClick={() => collapse(!mini)}
        >
          <HomeIcon name="toggle" className={mini ? "size-full rotate-180" : "size-full"} />
        </Button>
        <Button aria-label="Close menu" onClick={() => drawer(false)} className="md:hidden">
          <X />
        </Button>
      </div>
      <Button
        className="bg-cashier-warm absolute top-2 left-[2.93em] hidden size-10 -translate-x-1/2 place-items-center rounded-lg border border-orange-200 md:max-[72rem]:grid"
        aria-label="Open sidebar labels"
        onClick={() => drawer(!mobile)}
      >
        <HomeIcon name="toggle" className="size-full rotate-180" />
      </Button>
      <div
        className={
          "mr-[1.857143em] ml-auto w-[12.142857em] text-center font-bold max-md:mx-auto " + hidden
        }
      >
        <div className="absolute top-[max(5.86%,3.95em)] flex h-[2.143em] items-center gap-[.5em] md:top-[max(5.86%,3.95em)]">
          <HomeIcon name="brand" className="size-[2em]" />
          <span className="flex h-[1.22222em] w-[7.55556em] items-center [font-family:var(--ff-home-brand)] text-[1.285714em] leading-none font-semibold tracking-normal whitespace-nowrap text-[var(--cashier-primary)] [text-shadow:0_.235185em_.235185em_rgb(0_0_0/25%)]">
            FOOD FUSION
          </span>
        </div>
        <div className="absolute top-[max(14.39%,6.6em)] w-[12.142857em] min-[72rem]:group-data-[home=true]/screen:top-[max(16.35%,6.6em)]">
          <Art
            image={avatar}
            alt="Shumaila Khan"
            className="mx-auto mb-[1vh] size-[min(4.29em,9vh)] rounded-full bg-cover"
          />
          <p>Shumaila Khan</p>
          <p>Cashier</p>
        </div>
      </div>
      <nav
        className={
          "absolute flex flex-col pb-1 min-[72rem]:[@media(max-height:760px)]:gap-[clamp(5px,calc(8vh_-_38px),21px)]! " +
          (mobile
            ? "top-[max(28.64583%,222px)] right-[1.85em] w-[12.142857em] gap-[min(2.93vh,2.142857em)]"
            : mini
              ? "md:top-[13.6%] md:left-1/2 md:-translate-x-1/2 md:gap-[min(3.9vh,3em)]"
              : "md:max-[72rem]:top-[13.6%] md:max-[72rem]:left-1/2 md:max-[72rem]:-translate-x-1/2 md:max-[72rem]:gap-[3.9vh] min-[72rem]:top-[max(28.64583%,222px)] min-[72rem]:right-[1.785714em] min-[72rem]:w-[12.142857em] min-[72rem]:gap-[min(2.93vh,2.142857em)] min-[72rem]:group-data-[home=true]/screen:top-[max(32.5%,222px)] min-[72rem]:group-data-[home=true]/screen:gap-[min(3.33vh,2.142857em)]") +
          " max-md:top-[max(29%,213px)] max-md:left-6 max-md:w-44 max-md:gap-3"
        }
      >
        {entries.map((name) => {
          const active = menuActive ? name === "Menu" : board ? name === "Tables" : name === "Home";
          return (
            <Button
              key={name}
              title={name}
              aria-label={name}
              aria-current={active ? "page" : undefined}
              onClick={() => navigate(name)}
              className={
                "flex items-center gap-[1.68em] rounded-full " +
                (board ? "font-medium" : "font-bold").concat(" ") +
                (active
                  ? "bg-[var(--cashier-primary)] text-white"
                  : "text-cashier-muted hover:bg-cashier-warm")
              }
            >
              <HomeIcon
                name={name === "Staff Data" ? "Staff" : name}
                className={
                  "size-[clamp(35px,5.34vh,3.42857em)] rounded-full " +
                  (active
                    ? "bg-cashier-surface/10 text-white"
                    : "bg-cashier-raised text-cashier-muted")
                }
              />
              <span className={hidden + " text-[1.142857em]"}>{name}</span>
            </Button>
          );
        })}
      </nav>
    </aside>
  );
}
