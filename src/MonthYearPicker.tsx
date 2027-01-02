import { safeColor, optionalColor, safeBackground, safeGradient, safeStyleValue } from "./customize";
import { useState } from "react";
import type { CSSProperties } from "react";

export interface MonthYearPickerProps {
  value: Date;
  onChange: (month: Date) => void;
  locale?: string;
  min?: Date | null;
  max?: Date | null;
  disabled?: boolean;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  gradientAngle?: number;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
}

const surface = "var(--stackdiorama-surface, light-dark(#ffffff, #1d2129))";
const surface2 = "var(--stackdiorama-surface-2, light-dark(#eef0f3, #262c36))";
const border = "var(--stackdiorama-border, light-dark(#e3e6eb, #2e343f))";
const text = "var(--stackdiorama-text, light-dark(#20242c, #f2f4f7))";
const muted = "var(--stackdiorama-muted, light-dark(#68707d, #a6aebb))";

function monthStart(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function monthEnd(date: Date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

function validDate(date: Date | null | undefined) {
  return date && !Number.isNaN(date.getTime()) ? date : null;
}

export function MonthYearPicker({
  value: valueProp,
  onChange,
  locale,
  min: minProp,
  max: maxProp,
  disabled = false,
  color,
  background,
  gradient = false,
  gradientFrom,
  gradientVia,
  gradientTo,
  gradientAngle = 135,
  radius = "0.5625rem",
  className = "",
  style,
}: MonthYearPickerProps) {
  // An Invalid Date is still a Date, so a failed parse upstream must not
  // crash the tree; fall back to the current month and ignore bad bounds.
  const value = validDate(valueProp) ?? new Date();
  const min = validDate(minProp);
  const max = validDate(maxProp);
  const [view, setView] = useState<"month" | "year">("month");
  const [yearPage, setYearPage] = useState(() => Math.floor(value.getFullYear() / 12) * 12);
  const monthName = new Intl.DateTimeFormat(locale, { month: "long" }).format(value);
  const shortMonth = new Intl.DateTimeFormat(locale, { month: "short" });
  const accent = color ?? "var(--stackdiorama-coral, #ff5a5f)";
  const activeBackground = gradient
    ? safeGradient(`linear-gradient(${Number.isFinite(gradientAngle) ? gradientAngle : 135}deg, ${safeColor(gradientFrom, "#ff5a5f")}${gradientVia ? `, ${safeColor(gradientVia, "#ff8a47")}` : ""}, ${safeColor(gradientTo, "#ff8a47")})`)
    : accent;

  const monthDisabled = (month: number) => {
    const candidate = new Date(value.getFullYear(), month, 1);
    return disabled || Boolean(min && monthEnd(candidate) < min) || Boolean(max && candidate > max);
  };
  const yearDisabled = (year: number) => {
    const first = new Date(year, 0, 1);
    const last = new Date(year, 11, 31);
    return disabled || Boolean(min && last < min) || Boolean(max && first > max);
  };
  const chooseMonth = (month: number) => {
    let next = new Date(value.getFullYear(), month, 1);
    if (min && monthEnd(next) < min) next = monthStart(min);
    if (max && next > max) next = monthStart(max);
    onChange(next);
  };
  const chooseYear = (year: number) => {
    let next = new Date(year, value.getMonth(), 1);
    if (min && monthEnd(next) < min) next = monthStart(min);
    if (max && next > max) next = monthStart(max);
    onChange(next);
    setView("month");
  };
  const tabStyle = (active: boolean): CSSProperties => ({
    minHeight: "2.75rem",
    padding: "0 0.875rem",
    border: safeStyleValue(`0.0625rem solid ${active ? accent : border}`),
    borderRadius: radius,
    background: safeBackground(active ? activeBackground : background ?? surface),
    color: optionalColor(active ? "#ffffff" : text),
    font: "inherit",
    fontWeight: 800,
    cursor: safeStyleValue(disabled ? "not-allowed" : "pointer"),
  });
  const optionStyle = (active: boolean, optionDisabled: boolean): CSSProperties => ({
    minHeight: "2.75rem",
    padding: "0.5rem",
    border: safeStyleValue(`0.0625rem solid ${active ? accent : border}`),
    borderRadius: radius,
    background: safeBackground(active ? activeBackground : background ?? surface2),
    color: optionalColor(active ? "#ffffff" : text),
    font: "inherit",
    fontWeight: active ? 800 : 650,
    cursor: safeStyleValue(optionDisabled ? "not-allowed" : "pointer"),
    opacity: optionDisabled ? 0.4 : 1,
  });

  return (
    <div
      className={`stackdiorama-month-year-picker ${className}`.trim()}
      style={{ display: "grid", gap: "0.75rem", color: optionalColor(text), ...style }}
    >
      <div role="group" aria-label="Choose month or year" style={{ display: "flex", gap: "0.5rem" }}>
        <button
          type="button"
          className="stackdiorama-month-year-picker__month"
          aria-pressed={view === "month"}
          disabled={disabled}
          style={{ ...tabStyle(view === "month"), flex: 1 }}
          onClick={() => setView("month")}
        >
          {monthName}
        </button>
        <button
          type="button"
          className="stackdiorama-month-year-picker__year"
          aria-pressed={view === "year"}
          disabled={disabled}
          style={{ ...tabStyle(view === "year"), flex: 1 }}
          onClick={() => {
            setYearPage(Math.floor(value.getFullYear() / 12) * 12);
            setView("year");
          }}
        >
          {value.getFullYear()}
        </button>
      </div>
      {view === "month" ? (
        <div
          className="stackdiorama-month-year-picker__months"
          role="group"
          aria-label={`Months in ${value.getFullYear()}`}
          style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "0.5rem" }}
        >
          {Array.from({ length: 12 }, (_, month) => {
            const optionDisabled = monthDisabled(month);
            return (
              <button
                key={month}
                type="button"
                aria-pressed={month === value.getMonth()}
                disabled={optionDisabled}
                style={optionStyle(month === value.getMonth(), optionDisabled)}
                onClick={() => chooseMonth(month)}
              >
                {shortMonth.format(new Date(2024, month, 1))}
              </button>
            );
          })}
        </div>
      ) : (
        <div style={{ display: "grid", gap: "0.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
            <button
              type="button"
              aria-label="Previous years"
              disabled={disabled}
              style={{ ...optionStyle(false, disabled), minWidth: "2.75rem" }}
              onClick={() => setYearPage((page) => page - 12)}
            >
              {"\u2039"}
            </button>
            <strong style={{ color: optionalColor(muted), fontSize: "0.8125rem" }}>
              {yearPage} - {yearPage + 11}
            </strong>
            <button
              type="button"
              aria-label="Next years"
              disabled={disabled}
              style={{ ...optionStyle(false, disabled), minWidth: "2.75rem" }}
              onClick={() => setYearPage((page) => page + 12)}
            >
              {"\u203a"}
            </button>
          </div>
          <div
            className="stackdiorama-month-year-picker__years"
            role="group"
            aria-label="Years"
            style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "0.5rem" }}
          >
            {Array.from({ length: 12 }, (_, index) => yearPage + index).map((year) => {
              const optionDisabled = yearDisabled(year);
              return (
                <button
                  key={year}
                  type="button"
                  aria-pressed={year === value.getFullYear()}
                  disabled={optionDisabled}
                  style={optionStyle(year === value.getFullYear(), optionDisabled)}
                  onClick={() => chooseYear(year)}
                >
                  {year}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default MonthYearPicker;
