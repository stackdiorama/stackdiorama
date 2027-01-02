import { useMemo, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode } from "react";
import { ArrowLeftIcon } from "./Icons/ArrowLeftIcon";
import { ArrowRightIcon } from "./Icons/ArrowRightIcon";

import { customStyle, remRadius, optionalColor, safeBackground, safeStyleValue } from "./customize";
import { calendarDayStyle, calendarNavStyle } from "./calendarVariant";
import { MonthYearPicker } from "./MonthYearPicker";
import type { CalendarVariant } from "./calendarVariant";

export type { CalendarVariant };

export type CalendarSize = "sm" | "md" | "lg";

export interface CalendarEvent {
  date: Date | string;
  label?: string;
  color?: string;
}

export interface CalendarDay {
  date: Date;
  inMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
  inRange: boolean;
  disabled: boolean;
  events: CalendarEvent[];
}

export interface CalendarProps {
  /** Selected date. Controlled when set. */
  value?: Date | string | null;
  defaultValue?: Date | string | null;
  onSelect?: (date: Date) => void;
  /** Alias event fired together with onSelect on every pick. */
  onChange?: (date: Date) => void;
  /**
   * Fired for every day click, including disabled days (which never
   * select). When set, disabled days stay clickable so this can fire.
   */
  onDayClick?: (day: CalendarDay, event: MouseEvent<HTMLButtonElement>) => void;
  /** Day and month-nav button style, as in the Stackdio UX Space. */
  variant?: CalendarVariant;
  /** Click twice to select a range, as in the Space. */
  range?: boolean;
  rangeValue?: [Date | string | null, Date | string | null];
  defaultRangeValue?: [Date | string | null, Date | string | null];
  onRangeChange?: (range: [Date | null, Date | null]) => void;
  /** Visible month. Controlled when set. */
  month?: Date | string;
  defaultMonth?: Date | string;
  onMonthChange?: (month: Date) => void;
  minDate?: Date | string;
  maxDate?: Date | string;
  /** Short alias for minDate; minDate wins when both are set. */
  min?: Date | string;
  /** Short alias for maxDate; maxDate wins when both are set. */
  max?: Date | string;
  /** Disables day picking and month navigation. */
  disabled?: boolean;
  disabledDates?: Array<Date | string>;
  isDateDisabled?: (date: Date) => boolean;
  events?: CalendarEvent[];
  /** 0 = Sunday, 1 = Monday. */
  weekStartsOn?: 0 | 1;
  /** First weekday, 0 = Sunday to 6 = Saturday. Wins over weekStartsOn. */
  firstDay?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  size?: CalendarSize;
  locale?: string;
  showOutsideDays?: boolean;
  showTodayButton?: boolean;
  todayLabel?: string;
  /** Custom day cell content; receives the day state. */
  renderDay?: (day: CalendarDay) => ReactNode;
  /** Extra class for each day button, or a function of the day state. */
  dayClassName?: string | ((day: CalendarDay) => string);
  /** Extra style for each day button, or a function of the day state. */
  dayStyle?: CSSProperties | ((day: CalendarDay) => CSSProperties);
  header?: ReactNode;
  footer?: ReactNode;
  /** Text color; also the selected-day accent unless accentColor is set. */
  color?: string;
  background?: string;
  /** Root corner radius. Use dayRadius for the day buttons. */
  radius?: number | string;
  accentColor?: string;
  dayRadius?: number | string;
  showWeekdays?: boolean;
  navLabels?: { previous?: string; next?: string };
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  className?: string;
  style?: CSSProperties;
  /** Enables the root background gradient; background applies while off. */
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

function toDate(value: Date | string): Date {
  const date = value instanceof Date ? new Date(value)
    : /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(`${value}T00:00:00`)
    : new Date(value);
  date.setHours(0, 0, 0, 0);
  return date;
}
function parseDate(value: Date | string | null | undefined): Date | null {
  if (!value) return null;
  const date = toDate(value);
  return Number.isNaN(date.getTime()) ? null : date;
}
const CALENDAR_SIZES: Record<CalendarSize, {
  nav: string; day: string; dayFont: string; month: string;
  weekday: string; gap: string; padding: string;
}> = {
  sm: { nav: "2.25rem", day: "2rem", dayFont: "0.75rem", month: "0.875rem", weekday: "0.625rem", gap: "0.125rem", padding: "0.75rem" },
  md: { nav: "2.75rem", day: "2.375rem", dayFont: "0.84375rem", month: "1rem", weekday: "0.6875rem", gap: "0.25rem", padding: "1rem" },
  lg: { nav: "3.25rem", day: "2.875rem", dayFont: "0.9375rem", month: "1.125rem", weekday: "0.75rem", gap: "0.375rem", padding: "1.25rem" },
};
function dayKey(date: Date): string {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}
function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function Calendar({
  value, defaultValue, onSelect, onChange, onDayClick, variant = "default", range = false,
  rangeValue, defaultRangeValue, onRangeChange,
  month, defaultMonth, onMonthChange,
  minDate, maxDate, min: minAlias, max: maxAlias, disabled = false,
  disabledDates, isDateDisabled, events = [],
  weekStartsOn = 1, firstDay, size = "md", locale, showOutsideDays = true, showTodayButton = false,
  todayLabel = "Today", renderDay, dayClassName, dayStyle, header, footer,
  color, accentColor, background, radius, dayRadius, showWeekdays = true, navLabels, children, attributes, className = "", style, gradient, gradientFrom, gradientTo,
}: CalendarProps) {
  const accent = accentColor ?? color ?? "#FF5A5F";
  const today = useMemo(() => toDate(new Date()), []);
  const metrics = CALENDAR_SIZES[size];
  const weekStart = firstDay ?? weekStartsOn;
  const [internalValue, setInternalValue] = useState<Date | null>(
    () => parseDate(defaultValue),
  );
  const selected = value === undefined ? internalValue : parseDate(value);
  const [internalRange, setInternalRange] = useState<[Date | null, Date | null]>(() => [
    parseDate(defaultRangeValue?.[0]),
    parseDate(defaultRangeValue?.[1]),
  ]);
  const rangeSel: [Date | null, Date | null] = rangeValue
    ? [parseDate(rangeValue[0]), parseDate(rangeValue[1])]
    : internalRange;
  const [internalMonth, setInternalMonth] = useState<Date>(() => {
    const date = parseDate(defaultMonth) ?? parseDate(defaultValue) ?? today;
    return new Date(date.getFullYear(), date.getMonth(), 1);
  });
  const [monthYearOpen, setMonthYearOpen] = useState(false);
  const visibleMonth = (() => {
    const date = parseDate(month);
    return date ? new Date(date.getFullYear(), date.getMonth(), 1) : internalMonth;
  })();

  const [focusedKey, setFocusedKey] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const goToMonth = (next: Date) => {
    const target = new Date(next.getFullYear(), next.getMonth(), 1);
    if (month === undefined) setInternalMonth(target);
    onMonthChange?.(target);
  };
  const moveMonth = (offset: number) =>
    goToMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + offset, 1));

  const min = parseDate(minDate ?? minAlias);
  const max = parseDate(maxDate ?? maxAlias);
  const disabledSet = useMemo(
    () => new Set(
      (disabledDates ?? [])
        .map((date) => parseDate(date))
        .filter((date): date is Date => date !== null)
        .map(dayKey),
    ),
    [disabledDates],
  );
  const eventsByDay = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    for (const event of events) {
      const date = parseDate(event.date);
      if (!date) continue;
      const key = dayKey(date);
      map.set(key, [...(map.get(key) ?? []), event]);
    }
    return map;
  }, [events]);

  const firstOfMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1);
  const lead = (firstOfMonth.getDay() - weekStart + 7) % 7;
  const gridStart = addDays(firstOfMonth, -lead);
  const days: CalendarDay[] = Array.from({ length: 42 }, (_, index) => {
    const date = addDays(gridStart, index);
    const dayDisabled = Boolean(
      disabled || (min && date < min) || (max && date > max) ||
      disabledSet.has(dayKey(date)) || isDateDisabled?.(date),
    );
    return {
      date,
      inMonth: date.getMonth() === visibleMonth.getMonth(),
      isToday: dayKey(date) === dayKey(today),
      isSelected: range
        ? rangeSel.some((end) => end !== null && dayKey(date) === dayKey(end))
        : selected !== null && dayKey(date) === dayKey(selected),
      inRange: Boolean(
        range && rangeSel[0] && rangeSel[1] && date > rangeSel[0] && date < rangeSel[1],
      ),
      disabled: dayDisabled,
      events: eventsByDay.get(dayKey(date)) ?? [],
    };
  });

  const weekdayNames = Array.from({ length: 7 }, (_, index) =>
    addDays(gridStart, index).toLocaleDateString(locale, { weekday: "short" }).slice(0, 2),
  );
  const monthLabel = visibleMonth.toLocaleDateString(locale, { month: "long", year: "numeric" });

  const pick = (day: CalendarDay, event: MouseEvent<HTMLButtonElement>) => {
    onDayClick?.(day, event);
    if (day.disabled) return;
    if (range) {
      const [start, end] = rangeSel;
      let next: [Date | null, Date | null];
      if (!start || (start && end)) next = [day.date, null];
      else if (dayKey(day.date) === dayKey(start)) next = [start, day.date];
      else next = day.date < start ? [day.date, start] : [start, day.date];
      if (rangeValue === undefined) setInternalRange(next);
      onRangeChange?.(next);
    }
    if (value === undefined) setInternalValue(day.date);
    if (!day.inMonth) goToMonth(day.date);
    onSelect?.(day.date);
    onChange?.(day.date);
  };

  const prevDisabled = disabled ||
    (min !== null && new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 0) < min);
  const nextDisabled = disabled ||
    (max !== null && new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1) > max);
  const todayDisabled = disabled ||
    (min !== null && today < min) || (max !== null && today > max);
  const navStyle = (navDisabled: boolean): CSSProperties => ({
    ...calendarNavStyle(variant),
    width: metrics.nav, height: metrics.nav,
    ...(navDisabled ? { opacity: 0.45, cursor: "not-allowed" } : null),
  });
  const {
    className: attributesClassName, style: attributesStyle, ...restAttributes
  } = attributes ?? {};


  return (
    <div {...restAttributes} className={`[font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] [padding:var(--stackdiorama-space-4)] [border:0.0625rem_solid_var(--stackdiorama-border)] [border-radius:var(--stackdiorama-radius-lg)] [background:var(--stackdiorama-surface)] ${attributesClassName ?? ""} ${className}`.trim()}
      data-variant={variant} data-size={size}
      style={customStyle({
        background: safeBackground(background), borderRadius: remRadius(radius),
        color: "var(--stackdiorama-text, light-dark(#20242c, #f2f4f7))",
        ...(size !== "md" ? { padding: metrics.padding } : null),
      }, { color: optionalColor(color), gradient, gradientFrom, gradientTo }, { ...attributesStyle, ...style })}>
      {header ? <div className="flex items-center justify-between [gap:var(--stackdiorama-space-3)] [margin:0_0_var(--stackdiorama-space-3)]" style={{ marginBottom: "0.75rem" }}>{header}</div> : null}
      <div className="stackdiorama-calendar__nav"
        style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.625rem" }}>
        <button type="button" className="stackdiorama-calendar__prev" aria-label={navLabels?.previous ?? "Previous month"}
          disabled={prevDisabled} style={navStyle(prevDisabled)} onClick={() => moveMonth(-1)}>
          <ArrowLeftIcon />
        </button>
        <button
          type="button"
          className="stackdiorama-calendar__month"
          aria-expanded={monthYearOpen}
          aria-live="polite"
          aria-label={`Choose month and year, currently ${monthLabel}`}
          disabled={disabled}
          style={{ border: "none", background: "transparent", padding: "0.375rem 0.25rem", font: "inherit", fontSize: metrics.month, fontWeight: 800, color: optionalColor(color ?? undefined), cursor: safeStyleValue(disabled ? "not-allowed" : "pointer") }}
          onClick={() => setMonthYearOpen((current) => !current)}
        >
          {monthLabel}
        </button>
        <span style={{ display: "inline-flex", gap: "0.5rem" }}>
          {showTodayButton ? (
            <button type="button" className="stackdiorama-calendar__today" disabled={todayDisabled}
              style={{ ...navStyle(todayDisabled), width: "auto", padding: "0 0.75rem", fontWeight: 600, fontSize: "0.8125rem" }}
              onClick={() => goToMonth(today)}>
              {todayLabel}
            </button>
          ) : null}
          <button type="button" className="stackdiorama-calendar__next" aria-label={navLabels?.next ?? "Next month"}
            disabled={nextDisabled} style={navStyle(nextDisabled)} onClick={() => moveMonth(1)}>
            <ArrowRightIcon />
          </button>
        </span>
      </div>
      {monthYearOpen ? (
        <MonthYearPicker
          value={visibleMonth}
          locale={locale}
          min={min}
          max={max}
          disabled={disabled}
          color={accent}
          onChange={goToMonth}
        />
      ) : (
        <>
      {showWeekdays ? <div className="grid [grid-template-columns:repeat(7,1fr)] [gap:var(--stackdiorama-space-1)] [margin-bottom:var(--stackdiorama-space-2)] text-center [color:var(--stackdiorama-muted)] [font-size:var(--stackdiorama-font-size-sm)]" aria-hidden="true"
        style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: metrics.gap }}>
        {weekdayNames.map((name, index) => (
          <span key={index} style={{ textAlign: "center", fontSize: metrics.weekday, fontWeight: 800, color: "var(--stackdiorama-faint, light-dark(#98a0ac, #7c8594))", padding: "0.25rem 0" }}>
            {name}
          </span>
        ))}
      </div> : null}
      <div ref={gridRef} className="grid [grid-template-columns:repeat(7,1fr)] [gap:var(--stackdiorama-space-1)]" role="grid" aria-label={monthLabel}
        style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: metrics.gap }}
        onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
          const moves: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
          const current = days.find((day) => dayKey(day.date) === focusedKey) ?? days.find((day) => day.isSelected) ?? days.find((day) => day.inMonth);
          if (!current) return;
          let next: Date | null = null;
          if (event.key in moves) next = addDays(current.date, moves[event.key]);
          else if (event.key === "Home") next = addDays(current.date, -((current.date.getDay() - weekStart + 7) % 7));
          else if (event.key === "End") next = addDays(current.date, 6 - ((current.date.getDay() - weekStart + 7) % 7));
          else if (event.key === "PageUp") next = new Date(current.date.getFullYear(), current.date.getMonth() - (event.shiftKey ? 12 : 1), current.date.getDate());
          else if (event.key === "PageDown") next = new Date(current.date.getFullYear(), current.date.getMonth() + (event.shiftKey ? 12 : 1), current.date.getDate());
          if (!next) return;
          event.preventDefault();
          setFocusedKey(dayKey(next));
          if (next.getMonth() !== visibleMonth.getMonth() || next.getFullYear() !== visibleMonth.getFullYear()) goToMonth(next);
          requestAnimationFrame(() => gridRef.current?.querySelector<HTMLButtonElement>(`[data-day="${dayKey(next)}"]`)?.focus());
        }}>
        {days.map((day) => {
          if (!day.inMonth && !showOutsideDays) {
            return <span key={dayKey(day.date)} aria-hidden="true" />;
          }
          const label = day.date.toLocaleDateString(locale, {
            weekday: "long", day: "numeric", month: "long", year: "numeric",
          }) + (day.events.length ? `. ${day.events.map((event) => event.label ?? "Event").join(", ")}` : "");
          return (
            <button key={dayKey(day.date)} type="button" role="gridcell" data-day={dayKey(day.date)}
              tabIndex={focusedKey ? (focusedKey === dayKey(day.date) ? 0 : -1) : (day.isSelected || (day.inMonth && day.date.getDate() === 1) ? 0 : -1)}
              onFocus={() => setFocusedKey(dayKey(day.date))}
              aria-label={label} aria-selected={day.isSelected}
              aria-current={day.isToday ? "date" : undefined}
              aria-disabled={day.disabled || undefined}
              disabled={day.disabled && !onDayClick} onClick={(event) => pick(day, event)}
              className={`stackdiorama-calendar__day${day.inMonth ? "" : " is-outside"}${day.isToday ? " is-today" : ""}${day.isSelected ? " is-selected" : ""}${day.inRange ? " is-in-range" : ""}${day.disabled ? " is-disabled" : ""} ${typeof dayClassName === "function" ? dayClassName(day) : dayClassName ?? ""}`.trim()}
              style={{
                ...calendarDayStyle(variant, {
                  selected: day.isSelected, inRange: day.inRange, today: day.isToday,
                  outside: !day.inMonth, disabled: day.disabled,
                }, accent, dayRadius),
                minHeight: metrics.day, fontSize: metrics.dayFont,
                ...(color && !day.isSelected && day.inMonth ? { color: optionalColor(color) } : null),
                ...(typeof dayStyle === "function" ? dayStyle(day) : dayStyle),
              }}>
              {renderDay ? renderDay(day) : (
                <>
                  <span>{day.date.getDate()}</span>
                  {day.events.length ? (
                    <span className="stackdiorama-calendar__dots" aria-hidden="true"
                      style={{ position: "absolute", bottom: "0.25rem", display: "flex", gap: "0.25rem" }}>
                      {day.events.slice(0, 3).map((event, index) => (
                        <span key={index} style={{
                          width: "0.3125rem", height: "0.3125rem", borderRadius: "50%",
                          background: safeBackground(day.isSelected ? "currentColor" : event.color ?? accent),
                        }} />
                      ))}
                    </span>
                  ) : null}
                </>
              )}
            </button>
          );
        })}
      </div>
        </>
      )}
      {footer ? <div className="stackdiorama-calendar__footer" style={{ marginTop: "0.75rem" }}>{footer}</div> : null}
      {children}
    </div>
  );
}

export default Calendar;
