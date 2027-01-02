import { useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, FocusEvent, HTMLAttributes, KeyboardEvent, ReactNode } from "react";
import { customStyle, optionalColor, safeBackground } from "./customize";

export interface NumberFieldProps {
  value?: number | null;
  defaultValue?: number | null;
  onChange?: (value: number | null) => void;
  /** Fires when a stepper button or arrow key changes the value. */
  onStep?: (value: number, direction: 1 | -1) => void;
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
  onFocus?: (event: FocusEvent<HTMLInputElement>) => void;
  onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Decimal places kept after stepping/clamping. Derived from step. */
  precision?: number;
  allowEmpty?: boolean;
  label?: string;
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
  prefix?: ReactNode;
  suffix?: ReactNode;
  showSteppers?: boolean;
  decrementIcon?: ReactNode;
  incrementIcon?: ReactNode;
  decrementLabel?: string;
  incrementLabel?: string;
  /** Display formatting applied when the field is not focused. */
  formatValue?: (value: number) => string;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLDivElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

function decimalsOf(step: number) {
  const text = String(step).toLowerCase();
  if (text.includes("e")) {
    const [mantissa, exponent] = text.split("e");
    const fraction = mantissa.includes(".") ? mantissa.split(".")[1].length : 0;
    return Math.max(0, fraction - Number(exponent));
  }
  return text.includes(".") ? text.split(".")[1].length : 0;
}

/**
 * Numeric input with steppers and clamping. ArrowUp/ArrowDown step,
 * Shift multiplies the step by 10, PageUp/PageDown step by 10,
 * Home/End jump to min/max. Values clamp on blur.
 */
export function NumberField({
  value, defaultValue = null, onChange, onStep, onBlur, onFocus, onKeyDown: userKeyDown,
  min, max, step = 1, precision, allowEmpty = true,
  label, hint, error, placeholder, disabled = false, required, name, id,
  color, radius, className = "", style, prefix, suffix,
  showSteppers = true, decrementIcon, incrementIcon,
  decrementLabel = "Decrease", incrementLabel = "Increase",
  formatValue, children, attributes, background, gradient, gradientFrom, gradientTo, ...rest
}: NumberFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const safeStep = Number.isFinite(step) && step > 0 ? step : 1;
  const places = Math.min(15, Math.max(0, Math.floor(precision ?? decimalsOf(safeStep)) || 0));

  const [internalValue, setInternalValue] = useState<number | null>(defaultValue);
  const current = value !== undefined ? value : internalValue;
  const [focused, setFocused] = useState(false);
  const [text, setText] = useState(() => (current === null ? "" : String(current)));
  const inputRef = useRef<HTMLInputElement>(null);

  function round(next: number) {
    const factor = 10 ** places;
    return Math.round(next * factor) / factor;
  }

  function clamp(next: number) {
    let result = next;
    if (min !== undefined) result = Math.max(min, result);
    if (max !== undefined) result = Math.min(max, result);
    return round(result);
  }

  function display(next: number | null) {
    if (next === null) return "";
    return formatValue ? formatValue(next) : String(next);
  }

  // Reflect outside value changes while the user is not typing.
  useEffect(() => {
    if (!focused) setText(display(current));
    // display reads formatValue; current/focused are the real drivers.
  }, [current, focused]);

  function emit(next: number | null) {
    if (value === undefined) setInternalValue(next);
    onChange?.(next);
  }

  function stepBy(direction: 1 | -1, multiplier = 1) {
    if (disabled) return;
    const base = current ?? min ?? 0;
    const next = clamp(base + direction * safeStep * multiplier);
    emit(next);
    setText(String(next));
    onStep?.(next, direction);
  }

  function commit() {
    const cleaned = text.replace(/,/g, "").trim();
    if (cleaned === "" || cleaned === "-" || cleaned === ".") {
      if (allowEmpty) {
        emit(null);
        setText("");
      } else {
        const fallback = clamp(min ?? 0);
        emit(fallback);
        setText(display(fallback));
      }
      return;
    }
    const parsed = Number(cleaned);
    if (Number.isNaN(parsed)) {
      setText(display(current));
      return;
    }
    const next = clamp(parsed);
    emit(next);
    setText(display(next));
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    userKeyDown?.(event);
    if (event.defaultPrevented) return;
    const multiplier = event.shiftKey ? 10 : 1;
    if (event.key === "ArrowUp") {
      event.preventDefault();
      stepBy(1, multiplier);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      stepBy(-1, multiplier);
    } else if (event.key === "PageUp") {
      event.preventDefault();
      stepBy(1, 10);
    } else if (event.key === "PageDown") {
      event.preventDefault();
      stepBy(-1, 10);
    } else if (event.key === "Home" && min !== undefined) {
      event.preventDefault();
      emit(clamp(min));
      setText(String(clamp(min)));
    } else if (event.key === "End" && max !== undefined) {
      event.preventDefault();
      emit(clamp(max));
      setText(String(clamp(max)));
    } else if (event.key === "Enter") {
      commit();
    }
  }

  const atMin = current !== null && min !== undefined && current <= min;
  const atMax = current !== null && max !== undefined && current >= max;

  return (
    <div
      {...attributes}
      className={`grid gap-[0.375rem] [font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] ${className} ${attributes?.className ?? ""}`.trim()}
      style={{ ["--stackdiorama-accent" as string]: safeBackground(color), color: optionalColor(color), ...attributes?.style, ...style }}
    >
      {label ? <label className="text-[0.8125rem] font-bold [color:var(--stackdiorama-text)]" htmlFor={inputId}>{label}</label> : null}
      <div className={`inline-flex w-fit max-w-full items-center overflow-hidden [border:0.09375rem_solid_var(--stackdiorama-border-2)] [border-radius:var(--stackdiorama-radius)] [background:var(--stackdiorama-surface)] focus-within:[border-color:var(--stackdiorama-orange)] focus-within:shadow-[0_0_0_0.1875rem_rgba(255,138,71,0.22)]${error ? " [border-color:var(--stackdiorama-danger)] focus-within:[border-color:var(--stackdiorama-danger)] focus-within:shadow-[0_0_0_0.1875rem_rgba(217,45,32,0.16)]" : ""}${disabled ? " [background:var(--stackdiorama-surface-2)]" : ""}`} style={customStyle({ position: "relative" }, { color: optionalColor(color), background: safeBackground(background), radius, gradient, gradientFrom, gradientTo })}>
        {showSteppers ? (
          <button
            type="button"
            className="flex h-[2.75rem] w-[2.625rem] flex-none items-center justify-center border-none [background:var(--stackdiorama-surface-2)] text-[1.125rem] font-extrabold [color:var(--stackdiorama-text)] hover:[background:var(--stackdiorama-border)] disabled:cursor-not-allowed disabled:opacity-40"
            aria-label={decrementLabel}
            disabled={disabled || atMin}
            style={{ color: optionalColor(color), background: safeBackground(background !== undefined || gradient ? "transparent" : undefined) }}
            onClick={() => { stepBy(-1); inputRef.current?.focus(); }}
          >
            {decrementIcon ?? "-"}
          </button>
        ) : null}
        {prefix ? <span className="flex-none px-1 text-[0.8125rem] font-bold [color:var(--stackdiorama-muted)]" aria-hidden="true">{prefix}</span> : null}
        <input
          ref={inputRef}
          id={inputId}
          name={name}
          type="text"
          inputMode="decimal"
          role="spinbutton"
          aria-valuenow={current ?? undefined}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuetext={current === null ? undefined : display(current)}
          aria-label={label ? undefined : rest["aria-label"]}
          aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
          aria-invalid={error ? true : undefined}
          className={`h-[2.75rem] min-w-0 border-none bg-transparent text-center text-[0.9375rem] font-extrabold [color:var(--stackdiorama-text)] outline-none placeholder:font-medium placeholder:[color:var(--stackdiorama-faint)] disabled:cursor-not-allowed disabled:[color:var(--stackdiorama-faint)] ${prefix || suffix ? "w-auto flex-1" : "w-[3.5rem]"}`}
          style={{ color: optionalColor(color) }}
          value={text}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          autoComplete="off"
          onChange={(event) => {
            const nextText = event.target.value;
            if (!/^-?\d*\.?\d*$/.test(nextText.replace(/,/g, ""))) return;
            setText(nextText);
            const parsed = Number(nextText.replace(/,/g, ""));
            if (nextText.trim() !== "" && !Number.isNaN(parsed)) emit(round(parsed));
            else if (nextText.trim() === "" && allowEmpty) emit(null);
          }}
          onFocus={(event) => {
            setFocused(true);
            setText(current === null ? "" : String(current));
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            commit();
            onBlur?.(event);
          }}
          onKeyDown={onKeyDown}
        />
        {suffix ? <span className="flex-none px-1 text-[0.8125rem] font-bold [color:var(--stackdiorama-muted)]" aria-hidden="true">{suffix}</span> : null}
        {showSteppers ? (
          <button
            type="button"
            className="flex h-[2.75rem] w-[2.625rem] flex-none items-center justify-center border-none [background:var(--stackdiorama-surface-2)] text-[1.125rem] font-extrabold [color:var(--stackdiorama-text)] hover:[background:var(--stackdiorama-border)] disabled:cursor-not-allowed disabled:opacity-40"
            aria-label={incrementLabel}
            disabled={disabled || atMax}
            style={{ color: optionalColor(color), background: safeBackground(background !== undefined || gradient ? "transparent" : undefined) }}
            onClick={() => { stepBy(1); inputRef.current?.focus(); }}
          >
            {incrementIcon ?? "+"}
          </button>
        ) : null}
      </div>
      {hint && !error ? <p className="m-0 text-[0.75rem] font-medium [color:var(--stackdiorama-muted)]" id={hintId}>{hint}</p> : null}
      {error ? <p className="m-0 text-[0.75rem] font-medium [color:var(--stackdiorama-danger)]" id={errorId} role="alert">{error}</p> : null}
      {children}
    </div>
  );
}

export default NumberField;
