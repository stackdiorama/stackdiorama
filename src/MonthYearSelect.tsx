import { safeColor, optionalColor, safeBackground, safeGradient, safeStyleValue } from "./customize";
import type { CSSProperties } from "react";

const CHEVRON =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2368707D' stroke-width='2.4' stroke-linecap='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")";

export interface MonthYearSelectProps {
  /** Visible month; only its year and month are read. */
  value: Date;
  locale?: string;
  min?: Date | null;
  max?: Date | null;
  disabled?: boolean;
  fontSize?: string;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  onChange: (month: Date) => void;
}

/**
 * Clear month and year pickers for calendar headers: two labelled
 * native selects, one chevron each, no tiling.
 */
export function MonthYearSelect({
  value: valueProp, locale, min: minProp, max: maxProp,
  disabled = false, fontSize = "0.90625rem",
  color, background, gradient, gradientFrom, gradientTo, radius, className = "", style, onChange,
}: MonthYearSelectProps) {
  // An Invalid Date is still a Date, so a failed parse upstream must not
  // render NaN options; fall back to the current month, ignore bad bounds.
  const valid = (date: Date | null | undefined) =>
    date && !Number.isNaN(date.getTime()) ? date : null;
  const value = valid(valueProp) ?? new Date();
  const min = valid(minProp);
  const max = valid(maxProp);
  const year = value.getFullYear();
  const month = value.getMonth();
  const monthNames = Array.from({ length: 12 }, (_, index) =>
    new Intl.DateTimeFormat(locale, { month: "long" }).format(new Date(2024, index, 1)));
  const firstYear = Math.min(min?.getFullYear() ?? year - 10, year);
  const lastYear = Math.max(max?.getFullYear() ?? year + 10, year);
  const years = Array.from(
    { length: lastYear - firstYear + 1 },
    (_, index) => firstYear + index,
  );
  const monthDisabled = (candidate: number) => {
    const start = new Date(year, candidate, 1);
    const end = new Date(year, candidate + 1, 0);
    return Boolean((min && end < min) || (max && start > max));
  };
  const selectStyle: CSSProperties = {
    appearance: "none",
    WebkitAppearance: "none",
    height: "2.25rem",
    minWidth: 0,
    border: "0.09375rem solid var(--stackdiorama-border-2, light-dark(#d3d8e0, #3c434f))",
    borderRadius: radius ?? "0.5625rem",
    backgroundColor: optionalColor(background ?? "var(--stackdiorama-surface, light-dark(#ffffff, #1d2129))"),
    backgroundImage: safeBackground(gradient
      ? safeGradient(`${CHEVRON}, linear-gradient(135deg, ${safeColor(gradientFrom, "#ff5a5f")}, ${safeColor(gradientTo, "#ff8a47")})`)
      : CHEVRON),
    backgroundRepeat: "no-repeat",
    backgroundPosition: "right 0.5rem center",
    backgroundSize: "1rem",
    padding: "0 1.75rem 0 0.625rem",
    font: "inherit",
    fontSize,
    fontWeight: 700,
    color: optionalColor(color ?? "var(--stackdiorama-text, light-dark(#20242c, #f2f4f7))"),
    cursor: safeStyleValue(disabled ? "not-allowed" : "pointer"),
  };
  return (
    <span
      className={`stackdiorama-month-year-select ${className}`.trim()}
      style={{ display: "flex", flex: 1, minWidth: 0, gap: "0.375rem", ...style }}
    >
      <select
        aria-label="Month"
        className="stackdiorama-month-year-select__month"
        disabled={disabled}
        value={month}
        style={{ ...selectStyle, flex: "1 1 auto" }}
        onChange={(event) => onChange(new Date(year, Number(event.target.value), 1))}
      >
        {monthNames.map((name, index) => (
          <option key={name} value={index} disabled={monthDisabled(index)}>
            {name}
          </option>
        ))}
      </select>
      <select
        aria-label="Year"
        className="stackdiorama-month-year-select__year"
        disabled={disabled}
        value={year}
        style={{ ...selectStyle, flex: "0 1 auto" }}
        onChange={(event) => onChange(new Date(Number(event.target.value), month, 1))}
      >
        {years.map((candidate) => (
          <option key={candidate} value={candidate}>
            {candidate}
          </option>
        ))}
      </select>
    </span>
  );
}

export default MonthYearSelect;
