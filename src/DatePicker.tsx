import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { CSSProperties, FocusEvent, HTMLAttributes, KeyboardEvent, MouseEvent as ReactMouseEvent, ReactNode } from "react";
import { CloseIcon } from "./Icons/CloseIcon";

import { customStyle, remRadius, optionalColor, safeBackground, safeStyleValue } from "./customize";
import { calendarDayStyle, calendarNavStyle } from "./calendarVariant";
import { MonthYearPicker } from "./MonthYearPicker";
import type { CalendarVariant } from "./calendarVariant";

export type { CalendarVariant };

export type DatePickerSize = "sm" | "md" | "lg";

export interface DatePickerProps {
  /** ISO date string, yyyy-mm-dd, or null. */
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null, date: Date | null) => void;
  /** Fires for every day picked, including each range endpoint and Today. */
  onSelect?: (value: string, date: Date) => void;
  /** Fires when the value is cleared. */
  onClear?: () => void;
  /** Controlled calendar visibility. Pair with onOpenChange. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onOpen?: () => void;
  onClose?: () => void;
  /** Fires when the visible month changes through navigation or arrow keys. */
  onMonthChange?: (month: Date) => void;
  /**
   * Fires for every day click, including disabled days (which never
   * select). When set, disabled days stay clickable so this can fire.
   */
  onDayClick?: (value: string, date: Date, event: ReactMouseEvent<HTMLButtonElement>) => void;
  /** Visible month, ISO date or Date. Controlled when set; pair with onMonthChange. */
  month?: string | Date;
  defaultMonth?: string | Date;
  /** Fires when focus enters the field or calendar from outside. */
  onFocus?: (event: FocusEvent<HTMLDivElement>) => void;
  /** Fires when focus leaves the field and calendar entirely. */
  onBlur?: (event: FocusEvent<HTMLDivElement>) => void;
  onClick?: (event: ReactMouseEvent<HTMLInputElement>) => void;
  onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
  autoFocus?: boolean;
  /** Day and month-nav button style, as in the Stackdio UX Space. */
  variant?: CalendarVariant;
  size?: DatePickerSize;
  /** Click twice to select a range, as in the Space. */
  range?: boolean;
  rangeValue?: [string | null, string | null];
  defaultRangeValue?: [string | null, string | null];
  onRangeChange?: (range: [string | null, string | null]) => void;
  dayRadius?: number | string;
  /** Earliest selectable ISO date, yyyy-mm-dd. */
  min?: string;
  /** Latest selectable ISO date, yyyy-mm-dd. */
  max?: string;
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
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  className?: string;
  style?: CSSProperties;
  calendarClassName?: string;
  locale?: string;
  /** 0 for Sunday, 1 for Monday. */
  weekStartsOn?: 0 | 1;
  clearable?: boolean;
  closeOnSelect?: boolean;
  todayLabel?: string;
  clearLabel?: string;
  icon?: ReactNode;
  clearIcon?: ReactNode;
  prevIcon?: ReactNode;
  nextIcon?: ReactNode;
  formatDate?: (date: Date) => string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

function parseISO(text: string | null | undefined): Date | null {
  if (!text) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  // Reject rollovers such as 2026-02-31 instead of selecting March.
  // setFullYear keeps years below 100 literal (new Date maps 0-99 to 19xx).
  date.setFullYear(year);
  return date.getFullYear() === year && date.getMonth() === month - 1
    && date.getDate() === day ? date : null;
}

function toISO(date: Date) {
  const pad = (part: number) => String(part).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function addDays(date: Date, days: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function addMonths(date: Date, months: number) {
  const next = new Date(date.getFullYear(), date.getMonth() + months, 1);
  const lastDay = new Date(next.getFullYear(), next.getMonth() + 1, 0).getDate();
  next.setDate(Math.min(date.getDate(), lastDay));
  return next;
}

function shiftMonthKeepingDay(viewMonth: Date, day: number, months: number) {
  const target = addMonths(new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 1), months);
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  target.setDate(Math.min(day, lastDay));
  return target;
}

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear()
    && a.getMonth() === b.getMonth()
    && a.getDate() === b.getDate();
}

function chevron(direction: "left" | "right") {
  return (
    <svg viewBox="0 0 24 24" width="1.25rem" height="1.25rem" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={direction === "left" ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
    </svg>
  );
}

const DATE_PICKER_SIZES: Record<DatePickerSize, {
  inputMinHeight: string; inputPadding: string; inputFont: string;
  panelWidth: string; panelPadding: string; nav: string; day: string;
  dayFont: string; month: string; weekday: string; gap: string;
  footerFont: string; clear: string;
}> = {
  sm: {
    inputMinHeight: "2.25rem", inputPadding: "0.4375rem 0.625rem", inputFont: "0.8125rem",
    panelWidth: "19rem", panelPadding: "0.75rem", nav: "2.25rem", day: "2rem",
    dayFont: "0.75rem", month: "0.875rem", weekday: "0.625rem", gap: "0.125rem",
    footerFont: "0.75rem", clear: "1.5rem",
  },
  md: {
    inputMinHeight: "2.875rem", inputPadding: "0 0.875rem", inputFont: "0.90625rem",
    panelWidth: "21.25rem", panelPadding: "0.875rem", nav: "2.75rem", day: "2.375rem",
    dayFont: "0.84375rem", month: "1rem", weekday: "0.6875rem", gap: "0.25rem",
    footerFont: "0.8125rem", clear: "1.75rem",
  },
  lg: {
    inputMinHeight: "3rem", inputPadding: "0.6875rem 0.875rem", inputFont: "1rem",
    panelWidth: "23.5rem", panelPadding: "1rem", nav: "3.25rem", day: "2.875rem",
    dayFont: "0.9375rem", month: "1.125rem", weekday: "0.75rem", gap: "0.375rem",
    footerFont: "0.875rem", clear: "2rem",
  },
};

// Rem equivalents of the calendarVariant radii, so day and nav sizing
// scales with the root font size instead of staying in px.
const DAY_RADIUS_REM: Record<CalendarVariant, string> = {
  default: "0.5rem", rounded: "0.875rem", square: "0.125rem", pill: "62.4375rem",
  bordered: "0.5rem", ghost: "0.5rem", gradient: "0.5rem", "today-outline": "0.5rem",
};
const NAV_RADIUS_REM: Record<CalendarVariant, string> = {
  default: "0.5625rem", rounded: "0.875rem", square: "0.125rem", pill: "50%",
  bordered: "0.5625rem", ghost: "0.5625rem", gradient: "0.5625rem", "today-outline": "0.5625rem",
};

// Token fallbacks follow prefers-color-scheme through light-dark();
// styles.css sets color-scheme (light dark by default, forced by
// data-theme), so no theme is forced here.
const TEXT = "var(--stackdiorama-text, light-dark(#20242c, #f2f4f7))";
const MUTED = "var(--stackdiorama-muted, light-dark(#68707d, #a6aebb))";
const FAINT = "var(--stackdiorama-faint, light-dark(#98a0ac, #7c8594))";
const SURFACE = "var(--stackdiorama-surface, light-dark(#ffffff, #1d2129))";
const BORDER = "var(--stackdiorama-border, light-dark(#e3e6eb, #2e343f))";
const DANGER = "var(--stackdiorama-danger, light-dark(#d92d20, #ff8a80))";

/**
 * Date field with a calendar popover. Month navigation, min/max
 * bounds, and keyboard support: arrows move by day/week, PageUp and
 * PageDown change month, Enter selects, Escape closes.
 */
export function DatePicker({
  value, defaultValue = null, onChange, onSelect, onClear,
  open: openProp, defaultOpen = false, onOpenChange, onOpen, onClose,
  onMonthChange, onDayClick, month, defaultMonth, onFocus, onBlur, onClick, onKeyDown, autoFocus,
  variant = "default", size = "md", range = false,
  rangeValue, defaultRangeValue, onRangeChange, dayRadius, min, max,
  label, hint, error, placeholder = "Select date", disabled = false,
  required, name, id, color, radius, className = "", style,
  calendarClassName = "", locale, weekStartsOn = 1, clearable = true,
  closeOnSelect = true, todayLabel = "Today", clearLabel = "Clear",
  icon, clearIcon, prevIcon, nextIcon, formatDate, children, attributes, background, gradient, gradientFrom, gradientTo, ...rest
}: DatePickerProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const panelId = `${inputId}-calendar`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  const [internalValue, setInternalValue] = useState<string | null>(defaultValue);
  const selectedISO = value !== undefined ? value : internalValue;
  const selected = parseISO(selectedISO);
  const [internalRange, setInternalRange] = useState<[string | null, string | null]>(
    defaultRangeValue ?? [null, null],
  );
  const rangeISO = rangeValue ?? internalRange;
  const rangeDates: [Date | null, Date | null] = [parseISO(rangeISO[0]), parseISO(rangeISO[1])];
  const minDate = parseISO(min);
  const maxDate = parseISO(max);
  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const openState = openProp ?? internalOpen;
  const open = openState && !disabled;
  const metrics = DATE_PICKER_SIZES[size];
  const parseMonth = (input: string | Date | undefined): Date | null => {
    if (!input) return null;
    const date = input instanceof Date ? input : parseISO(input);
    return date && !Number.isNaN(date.getTime())
      ? new Date(date.getFullYear(), date.getMonth(), 1) : null;
  };
  const [internalViewMonth, setInternalViewMonth] = useState<Date>(
    () => parseMonth(defaultMonth) ?? selected ?? today,
  );
  const viewMonth = parseMonth(month) ?? internalViewMonth;
  const [focusedDate, setFocusedDate] = useState<Date>(() => selected ?? today);
  const [monthYearOpen, setMonthYearOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const focusDayRef = useRef(false);

  function inRange(date: Date) {
    if (minDate && date < minDate) return false;
    if (maxDate && date > maxDate) return false;
    return true;
  }

  function clampToRange(date: Date) {
    if (minDate && date < minDate) return minDate;
    if (maxDate && date > maxDate) return maxDate;
    return date;
  }

  function updateOpen(next: boolean) {
    if (next === openState) return;
    if (openProp === undefined) setInternalOpen(next);
    onOpenChange?.(next);
    if (next) onOpen?.();
    else onClose?.();
  }

  function openCalendar() {
    if (disabled) return;
    setMonthYearOpen(false);
    const start = clampToRange(selected ?? today);
    setFocusedDate(start);
    changeViewMonth(start);
    focusDayRef.current = true;
    updateOpen(true);
  }

  function closeCalendar(refocus = true) {
    setMonthYearOpen(false);
    updateOpen(false);
    if (refocus) inputRef.current?.focus();
  }

  function changeViewMonth(next: Date) {
    if (month === undefined) setInternalViewMonth(next);
    if (next.getFullYear() !== viewMonth.getFullYear()
      || next.getMonth() !== viewMonth.getMonth()) {
      onMonthChange?.(new Date(next.getFullYear(), next.getMonth(), 1));
    }
  }

  function select(date: Date) {
    if (!inRange(date)) return;
    const iso = toISO(date);
    onSelect?.(iso, date);
    if (range) {
      const [start, end] = rangeDates;
      let next: [string | null, string | null];
      if (!start || (start && end)) next = [iso, null];
      else if (sameDay(date, start)) next = [rangeISO[0], iso];
      else next = date < start ? [iso, rangeISO[0]] : [rangeISO[0], iso];
      if (rangeValue === undefined) setInternalRange(next);
      onRangeChange?.(next);
      if (value === undefined) setInternalValue(next[0]);
      onChange?.(next[0], parseISO(next[0]));
      if (next[1] && closeOnSelect) closeCalendar();
      return;
    }
    if (value === undefined) setInternalValue(iso);
    onChange?.(iso, date);
    if (closeOnSelect) closeCalendar();
  }

  function clear() {
    if (range) {
      if (rangeValue === undefined) setInternalRange([null, null]);
      onRangeChange?.([null, null]);
    }
    if (value === undefined) setInternalValue(null);
    onChange?.(null, null);
    onClear?.();
    inputRef.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        updateOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
    // updateOpen reads the latest open state and callbacks through closure.
  }, [open, openState, openProp, onOpenChange, onOpen, onClose]);

  // Move DOM focus to the roving day button after keyboard navigation.
  useEffect(() => {
    if (!open || !focusDayRef.current) return;
    focusDayRef.current = false;
    document.getElementById(`${inputId}-day-${toISO(focusedDate)}`)?.focus();
  }, [open, focusedDate, viewMonth, inputId]);

  function moveFocus(next: Date) {
    const clamped = clampToRange(next);
    setFocusedDate(clamped);
    changeViewMonth(clamped);
    focusDayRef.current = true;
  }

  function onGridKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const moves: Record<string, Date> = {
      ArrowLeft: addDays(focusedDate, -1),
      ArrowRight: addDays(focusedDate, 1),
      ArrowUp: addDays(focusedDate, -7),
      ArrowDown: addDays(focusedDate, 7),
      Home: addDays(focusedDate, -((focusedDate.getDay() - weekStartsOn + 7) % 7)),
      End: addDays(focusedDate, 6 - ((focusedDate.getDay() - weekStartsOn + 7) % 7)),
      PageUp: addMonths(focusedDate, event.shiftKey ? -12 : -1),
      PageDown: addMonths(focusedDate, event.shiftKey ? 12 : 1),
    };
    if (event.key in moves) {
      event.preventDefault();
      moveFocus(moves[event.key]);
    } else if (event.key === "Escape") {
      event.preventDefault();
      closeCalendar();
    }
  }

  const monthLabel = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" })
    .format(viewMonth);
  const fullDate = (date: Date) => new Intl.DateTimeFormat(locale, { dateStyle: "full" }).format(date);
  const formatOne = (date: Date) => formatDate
    ? formatDate(date)
    : new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(date);
  const display = range && rangeDates[0]
    ? rangeDates[1]
      ? `${formatOne(rangeDates[0])} \u2192 ${formatOne(rangeDates[1])}`
      : formatOne(rangeDates[0])
    : selected ? formatOne(selected) : "";

  const weekdays = useMemo(() => {
    const formatter = new Intl.DateTimeFormat(locale, { weekday: "short" });
    // 2024-01-07 was a Sunday.
    return Array.from({ length: 7 }, (_, index) =>
      formatter.format(new Date(2024, 0, 7 + weekStartsOn + index)).slice(0, 2));
  }, [locale, weekStartsOn]);

  const days = useMemo(() => {
    const first = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 1);
    const offset = (first.getDay() - weekStartsOn + 7) % 7;
    const start = addDays(first, -offset);
    return Array.from({ length: 42 }, (_, index) => addDays(start, index));
  }, [viewMonth, weekStartsOn]);

  const tabbableDate = days.some((date) => sameDay(date, focusedDate))
    ? focusedDate
    : days.find((date) => inRange(date) && date.getMonth() === viewMonth.getMonth())
      ?? days.find((date) => inRange(date)) ?? focusedDate;
  const prevMonthEnd = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 0);
  const nextMonthStart = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1);
  const canGoPrev = !minDate || prevMonthEnd >= minDate;
  const canGoNext = !maxDate || nextMonthStart <= maxDate;

  const {
    className: attributesClassName, style: attributesStyle,
    onFocus: attributesOnFocus, onBlur: attributesOnBlur, ...attributesRest
  } = attributes ?? {};
  const labelContent = label ?? children;
  const hasValue = Boolean(selected || (range && rangeDates[0]));
  const showClear = clearable && hasValue && !disabled;
  const navStyle = (navDisabled: boolean): CSSProperties => ({
    ...calendarNavStyle(variant),
    width: metrics.nav, height: metrics.nav, borderRadius: NAV_RADIUS_REM[variant],
    // calendarVariant fallbacks are light-only; re-point them at the
    // scheme-aware tokens so dark mode is not forced light.
    ...(variant === "ghost" ? { color: optionalColor(MUTED) } : null),
    ...(variant !== "ghost" && variant !== "gradient" ? {
      background: safeBackground(SURFACE), color: optionalColor(TEXT),
      borderColor: "var(--stackdiorama-border-2, light-dark(#d3d8e0, #3c434f))",
    } : null),
    ...(navDisabled ? { opacity: 0.45, cursor: "not-allowed" } : null),
  });

  return (
    <div
      ref={rootRef}
      data-variant={variant}
      data-size={size}
      data-open={open || undefined}
      className={`stackdiorama-date-picker grid gap-[0.375rem] [font-family:var(--stackdiorama-font)] ${open ? "stackdiorama-date-picker--open" : ""} ${className} ${attributesClassName ?? ""}`.trim()}
      style={{ position: "relative", zIndex: open ? 60 : undefined, isolation: "isolate", color: optionalColor(TEXT), ["--stackdiorama-accent" as string]: safeBackground(color), ...attributesStyle, ...style } as CSSProperties}
      {...attributesRest}
      onFocus={(event) => {
        attributesOnFocus?.(event);
        if (!event.currentTarget.contains(event.relatedTarget as Node)) onFocus?.(event);
      }}
      onBlur={(event) => {
        attributesOnBlur?.(event);
        // A null relatedTarget is a click on a non-focusable area, which
        // the outside pointer handler already covers when it is outside.
        if (event.relatedTarget
          && !event.currentTarget.contains(event.relatedTarget as Node)) {
          onBlur?.(event);
          updateOpen(false);
        }
      }}
    >
      {labelContent ? <label className="stackdiorama-date-picker__label text-[0.8125rem] font-bold" style={{ color: optionalColor(TEXT) }} htmlFor={inputId}>{labelContent}</label> : null}
      <div className="stackdiorama-date-picker__field" style={{ position: "relative" }}>
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          readOnly
          className="stackdiorama-input stackdiorama-date-picker__input"
          style={customStyle(
            {
              borderRadius: remRadius(radius) ?? "var(--stackdiorama-radius, 0.5625rem)",
              width: "100%", boxSizing: "border-box",
              minHeight: metrics.inputMinHeight, padding: metrics.inputPadding,
              paddingRight: showClear && icon ? "4rem" : showClear ? "2.5rem" : icon ? "2.25rem" : undefined,
              font: "inherit", fontSize: metrics.inputFont, color: optionalColor(TEXT),
              background: safeBackground(SURFACE), border: safeStyleValue(`0.09375rem solid ${error ? DANGER : "var(--stackdiorama-border-2, light-dark(#d3d8e0, #3c434f))"}`),
              cursor: safeStyleValue(disabled ? undefined : "pointer"),
            },
            { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo },
          )}
          autoFocus={autoFocus}
          value={display}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={labelContent ? undefined : rest["aria-label"]}
          aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
          aria-invalid={error ? true : undefined}
          onClick={(event) => {
            onClick?.(event);
            if (event.defaultPrevented) return;
            if (open) closeCalendar(false);
            else openCalendar();
          }}
          onKeyDown={(event) => {
            onKeyDown?.(event);
            if (event.defaultPrevented) return;
            if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              openCalendar();
            } else if (event.key === "Escape" && open) {
              closeCalendar(false);
            } else if ((event.key === "Backspace" || event.key === "Delete") && clearable && hasValue) {
              event.preventDefault();
              clear();
            }
          }}
        />
        {icon ? <span className="stackdiorama-date-picker__icon" aria-hidden="true" style={{ position: "absolute", right: showClear ? "2.5rem" : "0.75rem", top: "50%", transform: "translateY(-50%)", display: "inline-flex", pointerEvents: "none", color: optionalColor(MUTED) }}>{icon}</span> : null}
        {showClear ? (
          <button
            type="button"
            className="stackdiorama-date-picker__clear"
            aria-label={clearLabel}
            tabIndex={-1}
            style={{ position: "absolute", right: "0.5rem", top: "50%", transform: "translateY(-50%)", display: "inline-flex", alignItems: "center", justifyContent: "center", width: metrics.clear, height: metrics.clear, padding: 0, border: "none", borderRadius: "0.5rem", background: "transparent", color: optionalColor(MUTED), cursor: "pointer" }}
            onMouseDown={(event) => event.preventDefault()}
            onClick={clear}
          >
            {clearIcon ?? <CloseIcon size="1rem" />}
          </button>
        ) : null}
        {open && !disabled ? (
          <div
            id={panelId}
            role="dialog"
            aria-label={typeof label === "string" ? label : rest["aria-label"] ?? "Choose date"}
            data-variant={variant}
            className={`stackdiorama-date-picker__calendar ${calendarClassName}`.trim()}
            style={{
              position: "absolute", top: "calc(100% + 0.5rem)", left: 0, zIndex: 60,
              width: `min(${metrics.panelWidth}, calc(100vw - 2rem))`, boxSizing: "border-box",
              padding: metrics.panelPadding, border: safeStyleValue(`0.0625rem solid ${BORDER}`),
              borderRadius: remRadius(radius) ?? "0.875rem", background: safeBackground(SURFACE), color: optionalColor(TEXT),
              boxShadow: "var(--stackdiorama-shadow-lg, 0 1.125rem 2.75rem -1.125rem rgba(16, 24, 40, 0.35))",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.625rem" }}>
              <button
                type="button"
                className="stackdiorama-date-picker__nav stackdiorama-date-picker__nav--prev"
                aria-label="Previous month"
                disabled={!canGoPrev}
                style={navStyle(!canGoPrev)}
                onClick={() => {
                  const next = addMonths(viewMonth, -1);
                  changeViewMonth(next);
                  setFocusedDate(clampToRange(shiftMonthKeepingDay(viewMonth, focusedDate.getDate(), -1)));
                }}
              >
                {prevIcon ?? chevron("left")}
              </button>
              <button
                type="button"
                className="stackdiorama-date-picker__month"
                aria-expanded={monthYearOpen}
                aria-live="polite"
                aria-label={`Choose month and year, currently ${monthLabel}`}
                style={{ border: "none", background: "transparent", padding: "0.375rem 0.25rem", font: "inherit", fontSize: metrics.month, fontWeight: 800, color: optionalColor(TEXT), cursor: "pointer" }}
                onClick={() => setMonthYearOpen((current) => !current)}
              >
                {monthLabel}
              </button>
              <button
                type="button"
                className="stackdiorama-date-picker__nav stackdiorama-date-picker__nav--next"
                aria-label="Next month"
                disabled={!canGoNext}
                style={navStyle(!canGoNext)}
                onClick={() => {
                  const next = addMonths(viewMonth, 1);
                  changeViewMonth(next);
                  setFocusedDate(clampToRange(shiftMonthKeepingDay(viewMonth, focusedDate.getDate(), 1)));
                }}
              >
                {nextIcon ?? chevron("right")}
              </button>
            </div>
            {monthYearOpen ? (
              <MonthYearPicker
                value={viewMonth}
                locale={locale}
                min={minDate}
                max={maxDate}
                color={color}
                onChange={(next) => {
                  changeViewMonth(next);
                  setFocusedDate(clampToRange(shiftMonthKeepingDay(next, focusedDate.getDate(), 0)));
                }}
              />
            ) : (
              <>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: metrics.gap }} aria-hidden="true">
              {weekdays.map((day, weekdayIndex) => (
                <span key={weekdayIndex} className="stackdiorama-date-picker__weekday"
                  style={{ textAlign: "center", fontSize: metrics.weekday, fontWeight: 800, color: optionalColor(FAINT), padding: "0.25rem 0" }}>{day}</span>
              ))}
            </div>
            <div
              style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: metrics.gap }}
              role="grid"
              aria-label={monthLabel}
              onKeyDown={onGridKeyDown}
            >
              {Array.from({ length: 6 }, (_, week) => (
                <div key={week} role="row" className="stackdiorama-date-picker__row" style={{ display: "contents" }}>
                  {days.slice(week * 7, week * 7 + 7).map((date) => {
                    const iso = toISO(date);
                    const isSelected = range
                      ? rangeDates.some((end) => end !== null && sameDay(date, end))
                      : selected !== null && sameDay(date, selected);
                    const isInRange = Boolean(
                      range && rangeDates[0] && rangeDates[1]
                      && date > rangeDates[0] && date < rangeDates[1],
                    );
                    const isToday = sameDay(date, today);
                    const outside = date.getMonth() !== viewMonth.getMonth();
                    const dayDisabled = !inRange(date);
                    // Scheme-aware overrides for calendarVariant's
                    // light-only fallbacks; variant identity is kept.
                    const dayStyle: CSSProperties = {
                      ...calendarDayStyle(variant, {
                        selected: isSelected, inRange: isInRange, today: isToday,
                        outside, disabled: dayDisabled,
                      }, color ?? "var(--stackdiorama-coral, #ff5a5f)", dayRadius),
                      minHeight: metrics.day, fontSize: metrics.dayFont,
                      borderRadius: dayRadius
                        ?? (isInRange && !isSelected && variant === "default"
                          ? 0 : DAY_RADIUS_REM[variant]),
                      ...(variant === "ghost" && isToday
                        ? { textUnderlineOffset: "0.25rem" } : null),
                      ...(variant === "gradient" && isSelected
                        ? { boxShadow: "0 0.5rem 1.125rem -0.5rem rgba(255, 90, 95, 0.7)" } : null),
                      ...(!isSelected ? { color: optionalColor(outside ? FAINT : TEXT) } : null),
                      ...(variant === "bordered" && !isSelected
                        ? {
                          ...(isInRange ? null : { background: safeBackground(SURFACE) }),
                          borderColor: "var(--stackdiorama-border-2, light-dark(#d3d8e0, #3c434f))",
                        } : null),
                      ...(isInRange && !isSelected ? {
                        background: safeBackground(`color-mix(in srgb, var(--stackdiorama-orange, #ff8a47) ${variant === "bordered" ? 14 : 18}%, ${SURFACE})`),
                      } : null),
                      ...(isSelected && (variant === "bordered" || variant === "ghost") ? {
                        background: safeBackground(`color-mix(in srgb, var(--stackdiorama-coral, #ff5a5f) ${variant === "bordered" ? 12 : 14}%, ${SURFACE})`),
                        color: "var(--stackdiorama-coral-text, light-dark(#c22e35, #ff8a8e))",
                      } : null),
                      ...(variant === "today-outline" && isToday ? {
                        boxShadow: safeStyleValue(isSelected
                          ? `inset 0 0 0 0.125rem var(--stackdiorama-orange, #ff8a47), inset 0 0 0 0.25rem ${SURFACE}`
                          : "inset 0 0 0 0.125rem var(--stackdiorama-orange, #ff8a47)"),
                      } : null),
                    };
                    return (
                      <button
                        key={iso}
                        id={`${inputId}-day-${iso}`}
                        type="button"
                        role="gridcell"
                        aria-selected={isSelected}
                        aria-label={fullDate(date)}
                        aria-current={isToday ? "date" : undefined}
                        aria-disabled={dayDisabled || undefined}
                        disabled={dayDisabled && !onDayClick}
                        tabIndex={sameDay(date, tabbableDate) ? 0 : -1}
                        className={[
                          "stackdiorama-date-picker__day",
                          isSelected ? "stackdiorama-date-picker__day--selected is-selected" : "",
                          isInRange ? "stackdiorama-date-picker__day--in-range is-in-range" : "",
                          isToday ? "stackdiorama-date-picker__day--today is-today" : "",
                          outside ? "stackdiorama-date-picker__day--outside is-outside" : "",
                        ].filter(Boolean).join(" ")}
                        style={dayStyle}
                        onClick={(event) => {
                          onDayClick?.(iso, date, event);
                          if (!event.defaultPrevented) select(date);
                        }}
                        onFocus={() => setFocusedDate(date)}
                      >
                        {date.getDate()}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
              </>
            )}
            <div className="stackdiorama-date-picker__footer" style={{ display: "flex", justifyContent: "space-between", marginTop: "0.625rem" }}>
              <button
                type="button"
                className="stackdiorama-date-picker__today"
                disabled={!inRange(today)}
                style={{ border: "none", background: "transparent", padding: "0.375rem 0.5rem", font: "inherit", fontSize: metrics.footerFont, fontWeight: 700, color: optionalColor(color ?? "var(--stackdiorama-coral-text, light-dark(#c22e35, #ff8a8e))"), cursor: "pointer" }}
                onClick={() => select(today)}
              >
                {todayLabel}
              </button>
              {clearable ? (
                <button
                  type="button"
                  className="stackdiorama-date-picker__clear-action"
                  disabled={!hasValue}
                  style={{ border: "none", background: "transparent", padding: "0.375rem 0.5rem", font: "inherit", fontSize: metrics.footerFont, fontWeight: 600, color: optionalColor(MUTED), cursor: "pointer" }}
                  onClick={() => { clear(); closeCalendar(); }}
                >
                  {clearLabel}
                </button>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
      {name ? <input type="hidden" name={name} value={(range ? rangeISO[0] : selectedISO) ?? ""} disabled={disabled} /> : null}
      {hint && !error ? <p className="stackdiorama-date-picker__hint m-0 text-[0.8125rem]" style={{ color: optionalColor(MUTED) }} id={hintId}>{hint}</p> : null}
      {error ? <p className="stackdiorama-date-picker__error m-0 text-[0.8125rem]" style={{ color: optionalColor(DANGER) }} id={errorId} role="alert">{error}</p> : null}
      {label !== undefined ? children : null}
    </div>
  );
}

export default DatePicker;
