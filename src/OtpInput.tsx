import { useEffect, useId, useRef, useState } from "react";
import type {
  ChangeEvent,
  ClipboardEvent,
  DragEvent,
  CSSProperties,
  HTMLAttributes,
  KeyboardEvent,
  ReactNode,
} from "react";
import { customStyle, optionalColor, safeBackground } from "./customize";

type DataAttributes = Record<
  `data-${string}`,
  string | number | boolean | undefined
>;

/* ------------------------------------------------------------------ */
/* OtpInput                                                            */
/* ------------------------------------------------------------------ */

export interface OtpInputProps {
  /** Number of digit boxes. */
  length?: number;
  /** Controlled code value. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Fires once each time the code becomes complete. */
  onComplete?: (value: string) => void;
  /** Restrict input to digits, or allow letters and digits. */
  type?: "numeric" | "alphanumeric";
  /** Mask entered characters like a password field. */
  masked?: boolean;
  label?: string;
  hint?: string;
  error?: string;
  disabled?: boolean;
  autoFocus?: boolean;
  /** Renders a hidden input with this name holding the full code. */
  name?: string;
  size?: "sm" | "md" | "lg";
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  attributes?: HTMLAttributes<HTMLDivElement> & DataAttributes;
}

// Space .otp input: 48x56 boxes, 22px/800 digits, radius 10, gap 8.
const otpSizes = {
    sm: { width: "2.5rem", height: "3rem", font: "1.125rem" },
    md: { width: "3rem", height: "3.5rem", font: "1.375rem" },
    lg: { width: "3.5rem", height: "4rem", font: "1.625rem" },
} as const;

/**
 * One-time password input: one box per character, focus auto-advances
 * as you type, Backspace steps back, and pasting a full code fills
 * every box. Works controlled (value) or uncontrolled (defaultValue).
 */
export function OtpInput({
  length = 6,
  value,
  defaultValue = "",
  onChange,
  onComplete,
  type = "numeric",
  masked = false,
  label,
  hint,
  error,
  disabled = false,
  autoFocus = false,
  name,
  size = "md",
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  radius,
  children,
  className = "",
  style,
  attributes,
}: OtpInputProps) {
  length = Number.isFinite(length) ? Math.min(64, Math.max(1, Math.floor(length) || 1)) : 6;
  const generatedId = useId();
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [internalValue, setInternalValue] = useState(() =>
    sanitize(defaultValue),
  );
  const code = sanitize(value !== undefined ? value : internalValue);
  const wasComplete = useRef(code.length >= length);
  // Keep completion tracking in sync when a controlled value changes
  // outside this component, so onComplete fires on the next completion.
  useEffect(() => {
    wasComplete.current = code.length >= length;
  }, [code, length]);

  function sanitize(text: string) {
    const pattern = type === "numeric" ? /[^0-9]/g : /[^a-zA-Z0-9]/g;
    return text.replace(pattern, "").slice(0, length);
  }

  function emit(next: string) {
    const clean = sanitize(next);
    if (value === undefined) setInternalValue(clean);
    onChange?.(clean);
    const complete = clean.length >= length;
    if (complete && !wasComplete.current) onComplete?.(clean);
    wasComplete.current = complete;
    return clean;
  }

  function focusBox(index: number) {
    const target = Math.max(0, Math.min(length - 1, index));
    const node = inputRefs.current[target];
    node?.focus();
    node?.select();
  }

  function setFrom(index: number, text: string) {
    // The code is contiguous, so typing in a box past the end appends.
    const start = Math.min(index, code.length);
    const chars = code.padEnd(length, " ").split("");
    const clean = sanitize(text);
    clean.split("").forEach((char, offset) => {
      if (start + offset < length) chars[start + offset] = char;
    });
    const next = emit(chars.join("").replace(/ /g, ""));
    return { next, filled: clean.length, start };
  }

  function handleChange(index: number, event: ChangeEvent<HTMLInputElement>) {
    const raw = event.target.value;
    if (raw === "") {
      const chars = code.padEnd(length, " ").split("");
      chars[index] = " ";
      emit(chars.join("").replace(/ /g, ""));
      return;
    }
    // Typing over a filled box sends two characters; keep the new one.
    const text =
      raw.length === 2 && code[index] && raw.startsWith(code[index])
        ? raw.slice(1)
        : raw;
    const { filled, start } = setFrom(index, text);
    if (filled > 0) focusBox(start + filled);
  }

  function handleKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Backspace") {
      event.preventDefault();
      const target = Math.min(index, code.length);
      const chars = code.padEnd(length, " ").split("");
      if (target < length && chars[target] !== " ") {
        chars[target] = " ";
        emit(chars.join("").replace(/ /g, ""));
        focusBox(target);
      } else if (target > 0) {
        chars[target - 1] = " ";
        emit(chars.join("").replace(/ /g, ""));
        focusBox(target - 1);
      }
    } else if (event.key === "Delete") {
      event.preventDefault();
      const chars = code.padEnd(length, " ").split("");
      chars[index] = " ";
      emit(chars.join("").replace(/ /g, ""));
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      focusBox(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      focusBox(index + 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusBox(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusBox(length - 1);
    }
  }

  function handleDrop(index: number, event: DragEvent<HTMLInputElement>) {
    event.preventDefault();
    const text = event.dataTransfer.getData("text");
    const { filled, start } = setFrom(index, text);
    if (filled > 0) focusBox(start + filled);
  }

  function handlePaste(index: number, event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    const text = event.clipboardData.getData("text");
    const { filled, start } = setFrom(index, text);
    if (filled > 0) focusBox(start + filled);
  }

  // The hint is not rendered while an error shows, so it must not be
  // referenced from aria-describedby either.
  const hintId = hint && !error ? `${generatedId}-hint` : undefined;
  const errorId = error ? `${generatedId}-error` : undefined;
  const dimension = otpSizes[size] ?? otpSizes.md;

  return (
    <div
      {...attributes}
      className={`stackdiorama-otp-input grid gap-[0.375rem] [font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] ${attributes?.className ?? ""} ${className}`.trim()}
      style={{ ...attributes?.style, ...style }}
    >
      {label ? <span className="text-[0.8125rem] font-bold">{label}</span> : null}
      <div
        role="group"
        aria-label={label ?? "One-time password"}
        className="flex max-w-full items-center gap-[0.5rem]" style={{ display: "flex", gap: "0.5rem" }}
      >
        {Array.from({ length }, (_, index) => (
          <input
            key={index}
            ref={(node) => {
              inputRefs.current[index] = node;
            }}
            type={masked ? "password" : "text"}
            inputMode={type === "numeric" ? "numeric" : "text"}
            autoComplete={index === 0 ? "one-time-code" : "off"}
            autoFocus={autoFocus && index === 0}
            disabled={disabled}
            value={code[index] ?? ""}
            aria-label={`Character ${index + 1} of ${length}`}
            aria-invalid={error ? true : undefined}
            aria-describedby={
              [hintId, errorId].filter(Boolean).join(" ") || undefined
            }
            onChange={(event) => handleChange(index, event)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            onPaste={(event) => handlePaste(index, event)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => handleDrop(index, event)}
            onFocus={(event) => event.target.select()}
              className={`stackdiorama-otp-input__box box-border min-w-0 flex-[0_1_auto] [border:0.09375rem_solid_var(--stackdiorama-border-2)] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [font-family:inherit] font-extrabold text-center [outline:none] [transition:border-color_0.15s,box-shadow_0.15s] disabled:opacity-50 focus:[border-color:var(--stackdiorama-orange)] focus:[box-shadow:0_0_0_0.1875rem_rgba(255,138,71,0.22)]${code[index] ? " is-filled [border-color:var(--stackdiorama-teal)] [background:color-mix(in_srgb,var(--stackdiorama-teal)_7%,var(--stackdiorama-surface))]" : ""}${error ? " [border-color:var(--stackdiorama-danger,#d92d20)]" : ""}`}
              style={customStyle(
                {
                  width: dimension.width,
                  height: dimension.height,
                  fontSize: dimension.font,
                  borderRadius: radius ?? "0.625rem",
                },
              { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius },
            )}
          />
        ))}
      </div>
      {name ? <input type="hidden" name={name} value={code} disabled={disabled} /> : null}
      {hint && !error ? (
        <p className="m-0 [color:var(--stackdiorama-muted)] text-[0.8125rem] font-medium" id={hintId}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p
          className="m-0 [color:var(--stackdiorama-danger,#d92d20)] text-[0.8125rem]"
          id={errorId}
          role="alert"
        >
          {error}
        </p>
      ) : null}
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Stepper                                                             */
/* ------------------------------------------------------------------ */

export interface StepperProps {
  /** Controlled numeric value. */
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  "aria-label"?: string;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  /** Display formatting for the center value when not editing. */
  formatValue?: (value: number) => string;
  decrementLabel?: string;
  incrementLabel?: string;
  /** Renders a hidden input with this name holding the value. */
  name?: string;
  decrementIcon?: ReactNode;
  incrementIcon?: ReactNode;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  attributes?: HTMLAttributes<HTMLDivElement> & DataAttributes;
}

// Space .stepper: 42px buttons, 56px value, 44px tall, radius 9.
const stepperSizes = {
  sm: { height: "2.25rem", button: "2.25rem", input: "3rem", font: "0.875rem", buttonFont: "1rem" },
  md: { height: "2.75rem", button: "2.625rem", input: "3.5rem", font: "0.9375rem", buttonFont: "1.125rem" },
  lg: { height: "3.25rem", button: "3.125rem", input: "4rem", font: "1rem", buttonFont: "1.25rem" },
} as const;

/**
 * Compact numeric stepper: minus and plus buttons adjust the value by
 * `step`, clamped to min/max. The center value is also directly
 * editable and commits on blur or Enter.
 */
export function Stepper({
  value,
  defaultValue = 0,
  onChange,
  min = 0,
  max,
  step = 1,
  label,
  "aria-label": ariaLabel,
  disabled = false,
  size = "md",
  formatValue,
  decrementLabel = "Decrease",
  incrementLabel = "Increase",
  name,
  decrementIcon,
  incrementIcon,
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  radius,
  children,
  className = "",
  style,
  attributes,
}: StepperProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const current = value !== undefined ? value : internalValue;
  const [editing, setEditing] = useState<string | null>(null);
  const safeStep = Number.isFinite(step) && step > 0 ? step : 1;
  const stepText = String(safeStep).toLowerCase();
  const places = stepText.includes("e")
    ? Math.max(0, (stepText.split("e")[0].split(".")[1]?.length ?? 0) - Number(stepText.split("e")[1]))
    : stepText.includes(".")
      ? stepText.split(".")[1].length
      : 0;
  const dimension = stepperSizes[size] ?? stepperSizes.md;

  function clamp(next: number) {
    let result = next;
    if (min !== undefined) result = Math.max(min, result);
    if (max !== undefined) result = Math.min(max, result);
    const factor = 10 ** places;
    return Math.round(result * factor) / factor;
  }

  function emit(next: number) {
    const clamped = clamp(next);
    if (value === undefined) setInternalValue(clamped);
    onChange?.(clamped);
    return clamped;
  }

  function commit() {
    if (editing === null) return;
    const parsed = Number(editing.replace(/,/g, "").trim());
    if (!Number.isNaN(parsed) && editing.trim() !== "") emit(parsed);
    setEditing(null);
  }

  const atMin = min !== undefined && current <= min;
  const atMax = max !== undefined && current >= max;
  const display =
    editing ?? (formatValue ? formatValue(current) : String(current));

  const buttonClass =
    "inline-flex flex-none items-center justify-center [border:0] [background:var(--stackdiorama-surface-2)] [color:var(--stackdiorama-text)] font-extrabold cursor-pointer hover:[background:var(--stackdiorama-border)] disabled:opacity-40 disabled:cursor-not-allowed focus-visible:[outline:0.125rem_solid_var(--stackdiorama-orange)] focus-visible:[outline-offset:-0.125rem]";

  return (
    <div
      {...attributes}
        className={`stackdiorama-stepper inline-grid w-fit max-w-full justify-self-start gap-[0.375rem] [font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] ${attributes?.className ?? ""} ${className}`.trim()}
        style={{ width: "fit-content", maxWidth: "100%", ...attributes?.style, ...style }}
    >
      {label ? <span className="text-[0.8125rem] font-bold">{label}</span> : null}
      <div
          className="inline-flex w-fit max-w-full items-center justify-self-start [border:0.09375rem_solid_var(--stackdiorama-border-2)] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] overflow-hidden"
          style={customStyle(
            { width: "fit-content", maxWidth: "100%", height: dimension.height, borderRadius: radius ?? "0.5625rem" },
          { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius },
        )}
      >
        <button
          type="button"
          aria-label={decrementLabel}
          disabled={disabled || atMin}
          onClick={() => emit(current - safeStep)}
          className={`stackdiorama-stepper__decrement ${buttonClass}`}
          style={{ width: dimension.button, height: "100%", flex: "none", fontSize: dimension.buttonFont }}
        >
          {decrementIcon ?? "\u2212"}
        </button>
        <input
          type="text"
          inputMode="decimal"
          role="spinbutton"
          aria-label={ariaLabel ?? label ?? "Value"}
          aria-valuenow={current}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuetext={formatValue ? formatValue(current) : String(current)}
          disabled={disabled}
          value={display}
          onFocus={(event) => {
            setEditing(String(current));
            event.target.select();
          }}
          onChange={(event) => {
            if (/^-?\d*\.?\d*$/.test(event.target.value.replace(/,/g, ""))) {
              setEditing(event.target.value);
            }
          }}
          onBlur={commit}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              commit();
              event.currentTarget.blur();
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              setEditing(String(emit(current + safeStep)));
            } else if (event.key === "ArrowDown") {
              event.preventDefault();
              setEditing(String(emit(current - safeStep)));
            } else if (event.key === "PageUp") {
              event.preventDefault();
              setEditing(String(emit(current + safeStep * 10)));
            } else if (event.key === "PageDown") {
              event.preventDefault();
              setEditing(String(emit(current - safeStep * 10)));
            } else if (event.key === "Home" && min !== undefined) {
              event.preventDefault();
              setEditing(String(emit(min)));
            } else if (event.key === "End" && max !== undefined) {
              event.preventDefault();
              setEditing(String(emit(max)));
            } else if (event.key === "Escape") {
              setEditing(null);
              event.currentTarget.blur();
            }
          }}
            className="stackdiorama-stepper__value box-border min-w-0 [border:0] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [font-family:inherit] font-extrabold text-center [outline:none] disabled:opacity-50"
            style={{
              width: `max(${dimension.input}, ${String(display).length + 2}ch)`,
              height: "100%",
              minWidth: 0,
              fontSize: dimension.font,
            }}
        />
        <button
          type="button"
          aria-label={incrementLabel}
          disabled={disabled || atMax}
          onClick={() => emit(current + safeStep)}
          className={`stackdiorama-stepper__increment ${buttonClass}`}
          style={{ width: dimension.button, height: "100%", flex: "none", fontSize: dimension.buttonFont }}
        >
          {incrementIcon ?? "+"}
        </button>
      </div>
      {name ? <input type="hidden" name={name} value={current} disabled={disabled} /> : null}
      {children}
    </div>
  );
}

export default OtpInput;
