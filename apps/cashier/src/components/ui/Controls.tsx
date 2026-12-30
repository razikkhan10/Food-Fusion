"use client";

// Shared button, input and dropdown styles for Cashier screens.
import { cn } from "@ff/ui";
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { type ComponentPropsWithRef, type ReactNode, useId, useRef, useState } from "react";

// Shared heights and padding keep action buttons aligned in every screen.
const buttonSizes = {
  sm: "min-h-9 px-4 text-xs",
  md: "min-h-12 px-6 text-sm",
  lg: "min-h-14 px-7 text-base",
  order:
    "min-h-[clamp(40px,3vw,48px)] px-[clamp(14px,1.45vw,26px)] py-2 text-[clamp(13px,.92vw,16px)] disabled:cursor-not-allowed",
};

export type ButtonProps = ComponentPropsWithRef<"button"> & {
  variant?: "bare" | "primary" | "outline" | "accent" | "link";
  size?: keyof typeof buttonSizes;
  icon?: ReactNode;
  iconPosition?: "start" | "end";
  fullWidth?: boolean;
};

// Combine the selected appearance and size with local classes, icons and native button props.
export function Button({
  variant = "bare",
  size,
  icon,
  iconPosition = "end",
  fullWidth,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={cn(
        variant !== "bare" && ["cashier-button", `cashier-${variant}-button`],
        size && buttonSizes[size],
        fullWidth && "w-full",
        className,
      )}
    >
      {iconPosition === "start" && icon}
      {children}
      {iconPosition === "end" && icon}
    </button>
  );
}

// Override the base field height when a screen passes controlSize.
const controlSizes = {
  sm: "[--cashier-control-height:2.25rem]",
  md: "[--cashier-control-height:3rem]",
  lg: "[--cashier-control-height:3.5rem]",
};

type FieldProps = {
  label?: string;
  error?: string;
  wrapperClassName?: string;
  controlSize?: keyof typeof controlSizes;
};

// Group the label, field and error message when the caller needs a field wrapper.
function FieldFrame({
  id,
  label,
  error,
  className,
  children,
}: {
  id?: string;
  label?: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  if (!label && !error && !className) return children;

  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="block">
          {label}
        </label>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-rose-700">
          {error}
        </p>
      )}
    </div>
  );
}

// Connect the input or select to its label and error message with a stable ID.
function useFieldAttributes({
  id,
  label,
  error,
  describedBy,
  invalid,
}: Pick<FieldProps, "label" | "error"> & {
  id?: string;
  describedBy?: string;
  invalid?: ComponentPropsWithRef<"input">["aria-invalid"];
}) {
  const generatedId = useId();
  const fieldId = id ?? (label || error ? generatedId : undefined);
  return {
    id: fieldId,
    "aria-invalid": error ? true : invalid,
    "aria-describedby":
      [describedBy, error && `${fieldId}-error`].filter(Boolean).join(" ") || undefined,
  } as const;
}

const orderInput =
  "mt-1.5 min-h-[clamp(40px,3vw,48px)] w-full rounded-[clamp(8px,.52vw,12px)] border border-[#777] bg-cashier-surface px-[clamp(12px,1.1vw,24px)] py-2 text-[clamp(14px,.95vw,17px)] font-medium outline-none placeholder:text-[clamp(12px,.83vw,14px)] placeholder:font-normal placeholder:text-[#777] focus:border-[#bf803e]";

const inputVariants = {
  field: "cashier-field",
  order: orderInput,
  orderMuted: cn(
    orderInput,
    "placeholder-shown:bg-cashier-raised placeholder-shown:border-transparent",
  ),
  search:
    "min-w-0 flex-1 bg-transparent text-[clamp(13px,.95vw,16px)] outline-none placeholder:text-[clamp(12px,.83vw,14px)]",
  bare: "",
};

export type InputProps = ComponentPropsWithRef<"input"> &
  FieldProps & {
    variant?: keyof typeof inputVariants;
  };

// Use one styled native input for text, search, date, time and choice controls.
export function Input({
  label,
  error,
  wrapperClassName,
  controlSize,
  variant = "field",
  id,
  className,
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
  ...props
}: InputProps) {
  const attributes = useFieldAttributes({
    id,
    label,
    error,
    describedBy,
    invalid,
  });

  return (
    <FieldFrame id={attributes.id} label={label} error={error} className={wrapperClassName}>
      <input
        {...props}
        {...attributes}
        className={cn(
          inputVariants[variant],
          controlSize && [controlSizes[controlSize], "min-h-[var(--cashier-control-height)]"],
          className,
        )}
      />
    </FieldFrame>
  );
}

export type SelectProps = ComponentPropsWithRef<"select"> &
  FieldProps & {
    variant?: "field" | "order" | "muted";
  };

// Render a native dropdown, the shared chevron and the same label and error behavior as Input.
export function Select({
  label,
  error,
  wrapperClassName,
  controlSize,
  variant = "field",
  className,
  id,
  children,
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
  ...props
}: SelectProps) {
  const attributes = useFieldAttributes({
    id,
    label,
    error,
    describedBy,
    invalid,
  });

  return (
    <FieldFrame id={attributes.id} label={label} error={error} className={wrapperClassName}>
      <span className={cn("cashier-select-wrap", variant === "order" && "mt-1.5")}>
        <select
          {...props}
          {...attributes}
          className={cn(
            "cashier-select",
            variant !== "field" && `cashier-select-${variant}`,
            controlSize && controlSizes[controlSize],
            className,
          )}
        >
          {children}
        </select>
        <ChevronDown aria-hidden="true" className="cashier-select-chevron" />
      </span>
    </FieldFrame>
  );
}

// Format an actual local calendar date without shifting it to UTC.
function calendarDate(date: Date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part, index) => String(part).padStart(index === 0 ? 4 : 2, "0"))
    .join("-");
}

// Render the same functional calendar for Dine In, Delivery and Pick up.
export function CalendarField({
  label,
  value,
  onChange,
  wrapperClassName,
}: {
  label: string;
  value: string;
  onChange: (date: string) => void;
  wrapperClassName?: string;
}) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [visibleMonth, setMonth] = useState<Date>();
  const [today, setToday] = useState("");
  const first = visibleMonth && new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1);
  const days = first
    ? Array.from(
        { length: 42 },
        (_, index) => new Date(first.getFullYear(), first.getMonth(), index - first.getDay() + 1),
      )
    : [];
  const lastMonth = first && new Date(first.getFullYear(), first.getMonth() - 1, 1);
  const canGoBack = Boolean(
    lastMonth && today && calendarDate(lastMonth).slice(0, 7) >= today.slice(0, 7),
  );

  // Open at the selected month, then place the panel beside the trigger within the viewport.
  function prepare() {
    const now = new Date();
    const start = value ? new Date(value + "T12:00") : now;
    setToday(calendarDate(now));
    setMonth(start);
    requestAnimationFrame(() => {
      const popup = panel.current;
      const anchor = trigger.current?.getBoundingClientRect();
      if (!popup || !anchor || !popup.matches(":popover-open")) return;
      popup.style.left = `${Math.max(12, Math.min(anchor.left, window.innerWidth - popup.offsetWidth - 12))}px`;
      popup.style.top = `${Math.max(12, Math.min(anchor.bottom + 10, window.innerHeight - popup.offsetHeight - 12))}px`;
      popup.querySelector<HTMLButtonElement>("[aria-pressed=true], [aria-current=date]")?.focus();
    });
  }

  // Page through real calendar months. The day grid is rebuilt from local dates each time.
  function changeMonth(offset: number) {
    if (first) setMonth(new Date(first.getFullYear(), first.getMonth() + offset, 1));
  }

  return (
    <FieldFrame id={id + "-trigger"} label={label} className={wrapperClassName}>
      <button
        id={id + "-trigger"}
        ref={trigger}
        type="button"
        aria-label={`${label}: ${value ? value.split("-").reverse().join("-") : "Select Date"}`}
        popoverTarget={id}
        onClick={prepare}
        className={cn(
          orderInput,
          "cashier-date-trigger flex items-center justify-between gap-2 text-left",
          !value && "bg-cashier-raised text-cashier-muted border-transparent",
        )}
      >
        {value ? value.split("-").reverse().join("-") : "Select Date"}
        <CalendarDays aria-hidden="true" className="text-cashier-muted size-5 shrink-0" />
      </button>
      <div
        ref={panel}
        id={id}
        popover="auto"
        role="dialog"
        aria-label="Choose date"
        className="cashier-calendar p-[clamp(14px,1.45vw,28px)]"
      >
        {first && (
          <>
            <div className="mb-[clamp(12px,1.8vw,34px)] flex items-center justify-between gap-2">
              <p aria-live="polite" className="flex items-baseline gap-2 font-medium">
                <span className="text-[clamp(18px,1.2vw,23px)]">
                  {first.toLocaleDateString("en-IN", { month: "long" })}
                </span>
                <strong className="text-[clamp(26px,2vw,38px)] font-medium">
                  {first.getFullYear()}
                </strong>
              </p>
              <div className="flex items-center gap-1">
                <Button
                  type="button"
                  aria-label="Previous month"
                  disabled={!canGoBack}
                  className="grid size-9 place-items-center disabled:opacity-30"
                  onClick={() => changeMonth(-1)}
                >
                  <ChevronLeft aria-hidden="true" size={18} />
                </Button>
                <Button
                  type="button"
                  aria-label="Next month"
                  className="grid size-9 place-items-center"
                  onClick={() => changeMonth(1)}
                >
                  <ChevronRight aria-hidden="true" size={18} />
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-7 place-items-center gap-y-1">
              {days.map((day) => {
                const key = calendarDate(day);
                return (
                  <Button
                    key={key}
                    type="button"
                    aria-label={day.toLocaleDateString("en-IN", { dateStyle: "full" })}
                    aria-pressed={value === key}
                    aria-current={today === key ? "date" : undefined}
                    disabled={key < today}
                    onClick={() => {
                      onChange(key);
                      panel.current?.hidePopover();
                      trigger.current?.focus();
                    }}
                    className={cn(
                      "hover:bg-cashier-warm grid size-[clamp(28px,3.2vw,50px)] place-items-center text-[clamp(14px,1.1vw,22px)] font-medium disabled:opacity-25",
                      day.getMonth() !== first.getMonth() && "text-cashier-muted opacity-45",
                    )}
                  >
                    {day.getDate()}
                  </Button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </FieldFrame>
  );
}
