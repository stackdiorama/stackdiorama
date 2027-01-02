import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, KeyboardEvent, ReactNode } from "react";
import { CloseIcon } from "./Icons/CloseIcon";

import { customStyle, optionalColor, safeBackground, safeStyleValue } from "./customize";

export type TimePickerVariant = "outline" | "filled" | "ghost";
export type TimePickerSize = "sm" | "md" | "lg";
/** Display format: 24-hour, 12-hour with AM/PM, or a custom formatter receiving the HH:mm value. */
export type TimePickerFormat = "24h" | "12h" | ((value: string) => string);

export interface TimePickerProps {
  /** 24-hour time string, HH:mm, or null. Controlled when provided. */
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
  /** Fires when a time is picked from the panel or the Now button, not when cleared. */
  onSelect?: (value: string) => void;
  /** Controlled panel visibility. Uncontrolled when omitted. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
  onOpenChange?: (open: boolean) => void;
  /** Earliest selectable time, HH:mm. */
  min?: string;
  /** Latest selectable time, HH:mm. */
  max?: string;
  /** Minute options step, for example 5 or 15. Overrides minuteStep. */
  step?: number;
  /** Minute options step, for example 5 or 15. */
  minuteStep?: number;
  hour12?: boolean;
  /** Display format. "12h" and "24h" also set the hour column; a function only formats the field text. */
  format?: TimePickerFormat;
  variant?: TimePickerVariant;
  size?: TimePickerSize;
  /** Field label. Falls back to children when omitted. */
  label?: ReactNode;
  hint?: string;
  error?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  id?: string;
  "aria-label"?: string;
  color?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  panelClassName?: string;
  clearable?: boolean;
  showNow?: boolean;
  nowLabel?: string;
  clearLabel?: string;
  doneLabel?: string;
  hourLabel?: string;
  minuteLabel?: string;
  icon?: ReactNode;
  clearIcon?: ReactNode;
  /** Label content when label is omitted; extra content below the field when label is set. */
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

interface TimeParts { hour: number; minute: number; }

function parseTime(text: string | null | undefined): TimeParts | null {
  if (!text) return null;
  const match = /^(\d{1,2}):(\d{1,2})(?::\d{1,2})?$/.exec(text.trim());
  if (!match) return null;
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  if (hour > 23 || minute > 59) return null;
  return { hour, minute };
}

function toValue(parts: TimeParts) {
  const pad = (part: number) => String(part).padStart(2, "0");
  return `${pad(parts.hour)}:${pad(parts.minute)}`;
}

function toMinutes(parts: TimeParts) {
  return parts.hour * 60 + parts.minute;
}

function formatTime(parts: TimeParts, hour12: boolean) {
  const pad = (part: number) => String(part).padStart(2, "0");
  if (!hour12) return `${pad(parts.hour)}:${pad(parts.minute)}`;
  const period = parts.hour >= 12 ? "PM" : "AM";
  const hour = parts.hour % 12 === 0 ? 12 : parts.hour % 12;
  return `${hour}:${pad(parts.minute)} ${period}`;
}

function normalizeStep(step: number | undefined, minuteStep: number) {
  const raw = step !== undefined && Number.isFinite(step) ? step : minuteStep;
  if (!Number.isFinite(raw)) return 5;
  return Math.min(60, Math.max(1, Math.floor(raw)));
}

const sizeClasses: Record<TimePickerSize, { field: string; input: string; option: string }> = {
  sm: { field: "h-[2.375rem] [padding:0_0.6875rem]", input: "text-[0.8125rem]", option: "min-h-[2.25rem] py-[0.4375rem] text-[0.8125rem]" },
  md: { field: "h-[2.875rem] [padding:0_0.875rem]", input: "text-[0.90625rem]", option: "min-h-[2.625rem] py-[0.625rem] text-[0.875rem]" },
  lg: { field: "h-[3.375rem] [padding:0_1rem]", input: "text-[1rem]", option: "min-h-[3rem] py-[0.75rem] text-[0.9375rem]" },
};

const variantClasses: Record<TimePickerVariant, string> = {
  outline: "[border:1.5px_solid_var(--stackdiorama-border-2)] [background:var(--stackdiorama-surface)]",
  filled: "[border:1.5px_solid_transparent] [background:var(--stackdiorama-surface-2)]",
  ghost: "[border:1.5px_solid_transparent] bg-transparent hover:[background:var(--stackdiorama-surface-2)]",
};

/**
 * Time field with hour and minute columns in a popover. Values are
 * always 24-hour HH:mm strings; hour12 and format only change the
 * display. Arrow keys move inside and between columns, Escape closes.
 */
export function TimePicker({
  value, defaultValue = null, onChange, onSelect,
  open: openProp, defaultOpen = false, onOpen, onClose, onOpenChange,
  min, max, step, minuteStep = 5,
  hour12 = false, format, variant = "outline", size = "md",
  label, hint, error, placeholder = "Select time",
  disabled = false, required, name, id, color, radius,
  className = "", style, panelClassName = "", clearable = true,
  showNow = true, nowLabel = "Now", clearLabel = "Clear",
  doneLabel = "Done", hourLabel = "Hour", minuteLabel = "Minute",
  icon, clearIcon, children, attributes, background, gradient, gradientFrom, gradientTo, ...rest
}: TimePickerProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const panelId = `${inputId}-panel`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  const [internalValue, setInternalValue] = useState<string | null>(defaultValue);
  const selectedValue = value !== undefined ? value : internalValue;
  const selected = parseTime(selectedValue);
  const parsedMin = parseTime(min);
  const parsedMax = parseTime(max);
  const swapped = parsedMin && parsedMax && toMinutes(parsedMin) > toMinutes(parsedMax);
  const minParts = swapped ? parsedMax : parsedMin;
  const maxParts = swapped ? parsedMin : parsedMax;
  const effectiveStep = normalizeStep(step, minuteStep);
  const effectiveHour12 = format === "12h" ? true : format === "24h" ? false : hour12;

  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const open = (openProp !== undefined ? openProp : internalOpen) && !disabled;
  const [draft, setDraft] = useState<TimeParts>(() => {
    const start = selected ?? { hour: 9, minute: 0 };
    if (minParts && toMinutes(start) < toMinutes(minParts)) return minParts;
    if (maxParts && toMinutes(start) > toMinutes(maxParts)) return maxParts;
    return start;
  });
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  function inRange(parts: TimeParts) {
    const total = toMinutes(parts);
    if (minParts && total < toMinutes(minParts)) return false;
    if (maxParts && total > toMinutes(maxParts)) return false;
    return true;
  }

  function clampToRange(parts: TimeParts): TimeParts {
    if (minParts && toMinutes(parts) < toMinutes(minParts)) return minParts;
    if (maxParts && toMinutes(parts) > toMinutes(maxParts)) return maxParts;
    return parts;
  }

  function updateOpen(next: boolean) {
    if (next && disabled) return;
    if (next === open) return;
    if (openProp === undefined) setInternalOpen(next);
    onOpenChange?.(next);
    if (next) onOpen?.();
    else onClose?.();
  }

  function emit(parts: TimeParts | null) {
    if (disabled) return;
    const next = parts ? toValue(clampToRange(parts)) : null;
    if (value === undefined) setInternalValue(next);
    if (parts) setDraft(clampToRange(parts));
    onChange?.(next);
    if (next !== null) onSelect?.(next);
  }

  function openPanel() {
    if (disabled || open) return;
    setDraft(clampToRange(selected ?? { hour: 9, minute: 0 }));
    updateOpen(true);
  }

  function closePanel(refocus = true) {
    if (!open) return;
    updateOpen(false);
    if (refocus) inputRef.current?.focus();
  }

  // A controlled open prop or a value change while open must move the
  // draft too, otherwise the highlighted option disagrees with the value.
  useEffect(() => {
    if (open) setDraft(clampToRange(selected ?? { hour: 9, minute: 0 }));
    // clampToRange and selected are derived from the watched values.
  }, [open, selectedValue, min, max]);

  // Disabling closes an open panel once. Mounting disabled (even with a
  // controlled open prop, which never showed) must not fire onClose.
  const wasOpenRef = useRef(false);
  useEffect(() => {
    if (disabled && wasOpenRef.current) {
      if (openProp === undefined) setInternalOpen(false);
      onOpenChange?.(false);
      onClose?.();
    }
    wasOpenRef.current = open;
    // Callbacks are read fresh on the disabled/open transition.
  }, [disabled, open]);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        updateOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
    // updateOpen reads the latest open and callbacks through closure.
  }, [open, openProp, onOpen, onClose, onOpenChange]);

  // Scroll each column so its selected option is visible on open.
  useEffect(() => {
    if (!open || !panelRef.current) return;
    panelRef.current.querySelectorAll<HTMLElement>(".stackdiorama-time-picker__column").forEach((column) => {
      const active = column.querySelector<HTMLElement>("[aria-selected='true']");
      if (active) column.scrollTop = active.offsetTop - column.clientHeight / 2 + active.clientHeight / 2;
    });
  }, [open]);

  const minutes = useMemo(() => {
    const list: number[] = [];
    for (let minute = 0; minute < 60; minute += effectiveStep) list.push(minute);
    if (!list.includes(draft.minute)) list.push(draft.minute);
    // Exact min and max minutes stay selectable even off the step grid.
    if (minParts && draft.hour === minParts.hour && !list.includes(minParts.minute)) list.push(minParts.minute);
    if (maxParts && draft.hour === maxParts.hour && !list.includes(maxParts.minute)) list.push(maxParts.minute);
    return list.sort((a, b) => a - b);
    // minParts and maxParts are derived from min and max.
  }, [effectiveStep, draft.minute, draft.hour, min, max]);

  const period = draft.hour >= 12 ? "PM" : "AM";
  const displayHours = effectiveHour12
    ? [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
    : Array.from({ length: 24 }, (_, hour) => hour);

  function hourToActual(displayHour: number, forPeriod: "AM" | "PM") {
    if (!effectiveHour12) return displayHour;
    const base = displayHour % 12;
    return forPeriod === "PM" ? base + 12 : base;
  }

  function hourDisabled(displayHour: number) {
    const actual = hourToActual(displayHour, period);
    return !minutes.some((minute) => inRange({ hour: actual, minute }))
      && !(minParts?.hour === actual || maxParts?.hour === actual);
  }

  // Keep the chosen hour when the draft minute falls outside the range
  // for that hour, instead of clamping across into another hour.
  function pickHour(actual: number) {
    if (inRange({ hour: actual, minute: draft.minute })) {
      emit({ hour: actual, minute: draft.minute });
    } else if (minParts && actual === minParts.hour) {
      emit({ hour: actual, minute: minParts.minute });
    } else if (maxParts && actual === maxParts.hour) {
      emit({ hour: actual, minute: maxParts.minute });
    } else {
      emit(clampToRange({ hour: actual, minute: draft.minute }));
    }
  }

  function onColumnKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      const columns = Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(".stackdiorama-time-picker__column") ?? [],
      );
      const column = columns.indexOf(event.currentTarget);
      const target = columns[column + (event.key === "ArrowRight" ? 1 : -1)];
      target
        ?.querySelector<HTMLElement>("[aria-selected='true']:not([disabled])")
        ?.focus();
      return;
    }
    const buttons = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>("button:not([disabled])"),
    );
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
    let next = index;
    if (event.key === "ArrowDown") next = Math.min(buttons.length - 1, index + 1);
    if (event.key === "ArrowUp") next = Math.max(0, index - 1);
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = buttons.length - 1;
    buttons[next]?.focus();
  }

  function renderOption(
    key: string, text: string, isSelected: boolean, isDisabled: boolean, onPick: () => void,
  ) {
    return (
      <button
        key={key}
        type="button"
        role="option"
        aria-selected={isSelected}
        disabled={isDisabled}
        tabIndex={isSelected ? 0 : -1}
        className={`flex w-full items-center justify-center rounded-[0.4375rem] border-none px-[0.6875rem] font-semibold [color:var(--stackdiorama-text)] hover:[background:var(--stackdiorama-surface-2)] focus-visible:[outline:2px_solid_var(--stackdiorama-coral)] focus-visible:[outline-offset:-2px] disabled:cursor-not-allowed disabled:opacity-40 ${sizeClasses[size].option} ${isSelected ? "[background:color-mix(in_srgb,var(--stackdiorama-coral)_8%,var(--stackdiorama-surface))] [color:var(--stackdiorama-coral-text)]" : "bg-transparent"}`}
        style={isSelected && color ? { background: safeBackground(color), color: "#fff" } : undefined}
        onClick={onPick}
      >
        {text}
      </button>
    );
  }

  const pad = (part: number) => String(part).padStart(2, "0");
  const labelContent = label ?? children;
  const displayValue = selected
    ? typeof format === "function"
      ? format(toValue(selected))
      : formatTime(selected, effectiveHour12)
    : "";

  return (
    <div
      {...attributes}
      ref={rootRef}
      data-variant={variant}
      data-size={size}
      data-open={open || undefined}
      className={`grid gap-[0.375rem] [font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] ${open ? "stackdiorama-time-picker--open" : ""} ${attributes?.className ?? ""} ${className}`.trim()}
      style={{ ["--stackdiorama-accent" as string]: safeBackground(color), ...attributes?.style, ...style }}
      onBlur={(event) => {
        attributes?.onBlur?.(event);
        // A null relatedTarget is a click on a non-focusable area, which
        // the outside pointer handler already covers when it is outside.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) {
          updateOpen(false);
        }
      }}
    >
      {labelContent ? <label className="text-[0.8125rem] font-bold [color:var(--stackdiorama-text)]" htmlFor={inputId}>{labelContent}</label> : null}
      <div className={`relative flex items-center [border-radius:var(--stackdiorama-radius)] transition-shadow focus-within:[border-color:var(--stackdiorama-orange)] focus-within:shadow-[0_0_0_0.1875rem_rgba(255,138,71,0.22)] ${sizeClasses[size].field} ${variantClasses[variant]}${error ? " [border-color:var(--stackdiorama-danger)] focus-within:[border-color:var(--stackdiorama-danger)] focus-within:shadow-[0_0_0_0.1875rem_rgba(217,45,32,0.16)]" : ""}${disabled && variant !== "ghost" ? " [background:var(--stackdiorama-surface-2)]" : ""}`} style={customStyle(undefined, { background: safeBackground(background), gradient, gradientFrom, gradientTo, radius })}>
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          readOnly
          className={`h-full w-full min-w-0 flex-1 border-none bg-transparent p-0 [color:var(--stackdiorama-text)] outline-none placeholder:[color:var(--stackdiorama-faint)] disabled:cursor-not-allowed disabled:[color:var(--stackdiorama-faint)] ${sizeClasses[size].input}`}
          style={{ color: optionalColor(color), cursor: safeStyleValue(disabled ? undefined : "pointer") }}
          value={displayValue}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={labelContent ? undefined : rest["aria-label"]}
          aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
          aria-invalid={error ? true : undefined}
          onClick={() => (open ? closePanel(false) : openPanel())}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" && open) {
              event.preventDefault();
              panelRef.current
                ?.querySelector<HTMLElement>(".stackdiorama-time-picker__column [aria-selected='true']:not([disabled])")
                ?.focus();
            } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              openPanel();
            } else if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              if (open) closePanel(false);
              else openPanel();
            } else if (event.key === "Escape" && open) {
              event.preventDefault();
              closePanel(false);
            } else if ((event.key === "Backspace" || event.key === "Delete") && clearable && selected) {
              event.preventDefault();
              emit(null);
            }
          }}
        />
        {icon ? <span className="flex flex-none items-center [color:var(--stackdiorama-faint)]" aria-hidden="true">{icon}</span> : null}
        {clearable && selected && !disabled ? (
          <button
            type="button"
            className="flex h-[2.25rem] w-[2.25rem] flex-none items-center justify-center rounded-[0.5625rem] border-none bg-transparent [color:var(--stackdiorama-muted)] hover:[background:var(--stackdiorama-surface-2)] hover:[color:var(--stackdiorama-text)] focus-visible:[outline:2px_solid_var(--stackdiorama-coral)] focus-visible:[outline-offset:-2px]"
            aria-label={clearLabel}
            tabIndex={-1}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => { emit(null); inputRef.current?.focus(); }}
          >
            {clearIcon ?? <CloseIcon size={16} />}
          </button>
        ) : null}
        {open ? (
          <div
            ref={panelRef}
            id={panelId}
            role="dialog"
            aria-label={typeof label === "string" ? label : rest["aria-label"] ?? "Choose time"}
            className={`absolute left-0 top-[calc(100%+0.5rem)] z-40 max-w-[calc(100vw-1rem)] overflow-x-auto [border:1px_solid_var(--stackdiorama-border)] [border-radius:0.6875rem] [background:var(--stackdiorama-surface)] p-[0.375rem] [box-shadow:var(--stackdiorama-shadow-lg)] ${panelClassName}`.trim()}
            style={{ borderRadius: radius }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.preventDefault();
                closePanel();
              }
            }}
          >
            <div className="flex gap-[0.375rem]">
              <div
                className="stackdiorama-time-picker__column max-h-[15rem] min-w-[4rem] overflow-y-auto"
                role="listbox"
                aria-label={hourLabel}
                onKeyDown={onColumnKeyDown}
              >
                {displayHours.map((displayHour) => {
                  const actual = hourToActual(displayHour, period);
                  return renderOption(
                    `hour-${displayHour}`,
                    effectiveHour12 ? String(displayHour) : pad(displayHour),
                    draft.hour === actual,
                    hourDisabled(displayHour),
                    () => pickHour(actual),
                  );
                })}
              </div>
              <div
                className="stackdiorama-time-picker__column max-h-[15rem] min-w-[4rem] overflow-y-auto"
                role="listbox"
                aria-label={minuteLabel}
                onKeyDown={onColumnKeyDown}
              >
                {minutes.map((minute) => renderOption(
                  `minute-${minute}`,
                  pad(minute),
                  draft.minute === minute,
                  !inRange({ hour: draft.hour, minute }),
                  () => emit({ hour: draft.hour, minute }),
                ))}
              </div>
              {effectiveHour12 ? (
                <div
                  className="stackdiorama-time-picker__column max-h-[15rem] min-w-[4rem] overflow-y-auto"
                  role="listbox"
                  aria-label="AM or PM"
                  onKeyDown={onColumnKeyDown}
                >
                  {(["AM", "PM"] as const).map((option) => {
                    const actual = hourToActual(
                      draft.hour % 12 === 0 ? 12 : draft.hour % 12, option,
                    );
                    return renderOption(
                      `period-${option}`,
                      option,
                      period === option,
                      !minutes.some((minute) => inRange({ hour: actual, minute }))
                        && !(minParts?.hour === actual || maxParts?.hour === actual),
                      () => pickHour(actual),
                    );
                  })}
                </div>
              ) : null}
            </div>
            <div className="mt-[0.375rem] flex items-center gap-[0.375rem] [border-top:1px_solid_var(--stackdiorama-border)] px-[0.375rem] pt-[0.625rem] pb-[0.25rem]">
              {showNow ? (
                <button
                  type="button"
                  className="rounded-[0.4375rem] border-none bg-transparent px-[0.6875rem] py-[0.5rem] text-[0.875rem] font-semibold [color:var(--stackdiorama-text)] hover:[background:var(--stackdiorama-surface-2)] focus-visible:[outline:2px_solid_var(--stackdiorama-coral)] focus-visible:[outline-offset:-2px] disabled:cursor-not-allowed disabled:opacity-40"
                  style={{ color: optionalColor(color) }}
                  onClick={() => {
                    // Exact current time; rounding to the step could wrap
                    // 23:58 to 00:00 or land off the step grid.
                    const now = new Date();
                    emit({ hour: now.getHours(), minute: now.getMinutes() });
                  }}
                >
                  {nowLabel}
                </button>
              ) : null}
              {clearable ? (
                <button
                  type="button"
                  className="rounded-[0.4375rem] border-none bg-transparent px-[0.6875rem] py-[0.5rem] text-[0.875rem] font-semibold [color:var(--stackdiorama-text)] hover:[background:var(--stackdiorama-surface-2)] focus-visible:[outline:2px_solid_var(--stackdiorama-coral)] focus-visible:[outline-offset:-2px] disabled:cursor-not-allowed disabled:opacity-40"
                  disabled={!selected}
                  onClick={() => { emit(null); closePanel(); }}
                >
                  {clearLabel}
                </button>
              ) : null}
              <button
                type="button"
                className="rounded-[0.4375rem] border-none bg-transparent px-[0.6875rem] py-[0.5rem] text-[0.875rem] font-semibold [color:var(--stackdiorama-text)] hover:[background:var(--stackdiorama-surface-2)] focus-visible:[outline:2px_solid_var(--stackdiorama-coral)] focus-visible:[outline-offset:-2px] disabled:cursor-not-allowed disabled:opacity-40"
                style={{ color: optionalColor(color) }}
                onClick={() => closePanel()}
              >
                {doneLabel}
              </button>
            </div>
          </div>
        ) : null}
      </div>
      {name ? <input type="hidden" name={name} value={selected ? toValue(selected) : ""} disabled={disabled} /> : null}
      {hint && !error ? <p className="m-0 text-[0.75rem] font-medium [color:var(--stackdiorama-muted)]" id={hintId}>{hint}</p> : null}
      {error ? <p className="m-0 text-[0.75rem] font-medium [color:var(--stackdiorama-danger)]" id={errorId} role="alert">{error}</p> : null}
      {label !== undefined ? children : null}
    </div>
  );
}

export default TimePicker;
