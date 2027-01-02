import { useId, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, PointerEvent as ReactPointerEvent, ReactNode } from "react";

import { customStyle, optionalColor, safeBackground, safeGradient, safeStyleValue } from "./customize";

export type RangeValue = [number, number];

export interface RangeSliderProps {
  value?: RangeValue;
  defaultValue?: RangeValue;
  onChange?: (value: RangeValue) => void;
  /** Fires when a drag or keyboard adjustment ends. */
  onChangeEnd?: (value: RangeValue) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Smallest allowed distance between the two thumbs. */
  minDistance?: number;
  label?: string;
  hint?: string;
  error?: string;
  disabled?: boolean;
  id?: string;
  color?: string;
  trackColor?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  showValues?: boolean;
  formatValue?: (value: number) => string;
  minLabel?: string;
  maxLabel?: string;
  /** Hidden form field names for the low and high values. */
  names?: [string, string];
  prefix?: ReactNode;
  suffix?: ReactNode;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

/**
 * Dual-thumb range slider built on two native range inputs, so
 * keyboard support (arrows, Home, End, PageUp, PageDown) is built in.
 */
export function RangeSlider({
  value, defaultValue, onChange, onChangeEnd,
  min = 0, max = 100, step = 1, minDistance = 0,
  label, hint, error, disabled = false, id, color, trackColor, radius,
  className = "", style, showValues = true, formatValue,
  minLabel = "Minimum", maxLabel = "Maximum", names, prefix, suffix, children, attributes, background, gradient, gradientFrom, gradientTo,
}: RangeSliderProps) {
  const generatedId = useId();
  const baseId = id ?? generatedId;
  const hintId = hint ? `${baseId}-hint` : undefined;
  const errorId = error ? `${baseId}-error` : undefined;
  const labelId = label ? `${baseId}-label` : undefined;

  // Guard against inverted or non-finite bounds and a zero/negative step,
  // which would otherwise produce NaN thumbs and a broken fill.
  const safeMin = Number.isFinite(min) ? min : 0;
  const safeMax = Number.isFinite(max) ? max : 100;
  const lowerBound = Math.min(safeMin, safeMax);
  const upperBound = Math.max(safeMin, safeMax);
  const safeStep = Number.isFinite(step) && step > 0 ? step : 1;
  const safeMinDistance = Number.isFinite(minDistance)
    ? Math.min(Math.max(0, minDistance), upperBound - lowerBound)
    : 0;

  const [internalValue, setInternalValue] = useState<RangeValue>(
    () => defaultValue ?? [lowerBound, upperBound],
  );
  const [preview, setPreview] = useState<RangeValue | null>(null);
  const current = preview ?? value ?? internalValue;
  // Latest value from an in-progress adjustment, so onChangeEnd fires
  // exactly once with the final value (not again on the following blur,
  // and not at all when the user merely tabs through the control).
  const pendingRef = useRef<RangeValue | null>(null);
  const draggingRef = useRef<0 | 1 | null>(null);
  const dragPointerRef = useRef<number | null>(null);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([null, null]);

  function snap(next: number) {
    if (!Number.isFinite(next)) return lowerBound;
    const snapped = Math.round((next - lowerBound) / safeStep) * safeStep + lowerBound;
    const stepText = String(safeStep);
    let places = 0;
    if (stepText.includes("e")) {
      const [mantissa, exponent] = stepText.split("e");
      places = Math.max(0, (mantissa.split(".")[1]?.length ?? 0) - Number(exponent));
    } else if (stepText.includes(".")) {
      places = stepText.split(".")[1].length;
    }
    return Number(snapped.toFixed(Math.min(places, 15)));
  }

  function normalize(pair: RangeValue): RangeValue {
    let low = Math.min(upperBound, Math.max(lowerBound, snap(pair[0])));
    let high = Math.min(upperBound, Math.max(lowerBound, snap(Number.isFinite(pair[1]) ? pair[1] : upperBound)));
    if (high - low < safeMinDistance) {
      high = Math.min(upperBound, low + safeMinDistance);
      low = Math.max(lowerBound, high - safeMinDistance);
    }
    return [low, high];
  }

  const [low, high] = normalize(current);
  const span = upperBound - lowerBound || 1;
  const lowPercent = ((low - lowerBound) / span) * 100;
  const highPercent = ((high - lowerBound) / span) * 100;

  function update(index: 0 | 1, raw: number) {
    if (!Number.isFinite(raw)) return;
    const next: RangeValue = index === 0
      ? [Math.min(raw, high - safeMinDistance), high]
      : [low, Math.max(raw, low + safeMinDistance)];
    const normalized = normalize(next);
    if (normalized[0] === low && normalized[1] === high) return;
    pendingRef.current = normalized;
    setPreview(normalized);
    if (value === undefined) setInternalValue(normalized);
    onChange?.(normalized);
  }

  function endChange() {
    setPreview(null);
    const pending = pendingRef.current;
    if (!pending) return;
    pendingRef.current = null;
    onChangeEnd?.(pending);
  }

  // The native inputs only receive pointer events on their thumbs, so a
  // press on the track itself must move (and then drag) the nearest thumb,
  // matching single Slider behaviour.
  function trackValue(event: ReactPointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width) return null;
    // Thumb centres travel inset by half the 1.5rem thumb on each side.
    const inset = 0.75 * (Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left - inset) / Math.max(1, rect.width - inset * 2)));
    return lowerBound + ratio * (upperBound - lowerBound);
  }

  function handleControlPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (disabled || draggingRef.current !== null || (event.pointerType === "mouse" && event.button !== 0)) return;
    if ((event.target as HTMLElement).tagName === "INPUT") return;
    const raw = trackValue(event);
    if (raw === null) return;
    const index: 0 | 1 = low === high
      ? (raw >= low ? 1 : 0)
      : (Math.abs(raw - low) <= Math.abs(raw - high) ? 0 : 1);
    draggingRef.current = index;
    dragPointerRef.current = event.pointerId;
    try { event.currentTarget.setPointerCapture?.(event.pointerId); } catch { /* capture is best effort */ }
    update(index, raw);
    inputRefs.current[index]?.focus({ preventScroll: true });
  }

  function handleControlPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (draggingRef.current === null || event.pointerId !== dragPointerRef.current) return;
    const raw = trackValue(event);
    if (raw !== null) update(draggingRef.current, raw);
  }

  function handleControlPointerEnd(event: ReactPointerEvent<HTMLDivElement>) {
    // Only the pointer that started the track drag ends it. A thumb
    // drag ends through the input's own handlers, so its pointerup
    // bubbling here must not end (or re-end) a track adjustment.
    if (draggingRef.current === null || event.pointerId !== dragPointerRef.current) return;
    draggingRef.current = null;
    dragPointerRef.current = null;
    endChange();
  }

  function format(next: number) {
    return formatValue ? formatValue(next) : String(next);
  }

  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  // Keep the thumb nearest the middle reachable when thumbs overlap.
  const lowOnTop = lowPercent > 50;

  function renderInput(index: 0 | 1) {
    const isLow = index === 0;
    return (
      <input
        ref={(node) => { inputRefs.current[index] = node; }}
        id={`${baseId}-${isLow ? "min" : "max"}`}
        type="range"
        className={`stackdiorama-range-slider__input stackdiorama-range-slider__input--${isLow ? "min" : "max"}`}
        min={lowerBound}
        max={upperBound}
        step={safeStep}
        value={isLow ? low : high}
        disabled={disabled}
        aria-label={label ? `${label} ${isLow ? minLabel : maxLabel}` : (isLow ? minLabel : maxLabel)}
        aria-valuetext={format(isLow ? low : high)}
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
        style={{ accentColor: optionalColor(color), touchAction: "none", zIndex: isLow === lowOnTop ? 3 : 2 }}
        onChange={(event) => update(index, event.target.valueAsNumber)}
        onPointerUp={endChange}
        onPointerCancel={endChange}
        onKeyUp={(event) => {
          if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End", "PageUp", "PageDown"]
            .includes(event.key)) endChange();
        }}
        onBlur={endChange}
      />
    );
  }

  return (
    <div
      {...attributes}
      className={`grid gap-[0.375rem] [font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] ${disabled ? "stackdiorama-range-slider--disabled" : ""} ${attributes?.className ?? ""} ${className}`.trim()}
      style={customStyle(
        {
          ["--stackdiorama-accent" as string]: safeBackground(color),
          ["--stackdiorama-slider-from" as string]: safeBackground((gradient ?? (gradientFrom !== undefined || gradientTo !== undefined)) ? (gradientFrom ?? color ?? "var(--stackdiorama-coral)") : (color ?? background ?? "var(--stackdiorama-coral)")),
          ["--stackdiorama-slider-to" as string]: safeBackground((gradient ?? (gradientFrom !== undefined || gradientTo !== undefined)) ? (gradientTo ?? "var(--stackdiorama-orange)") : (color ?? background ?? "var(--stackdiorama-coral)")),
          ["--stackdiorama-slider-thumb" as string]: safeBackground(color ?? background ?? gradientFrom ?? "var(--stackdiorama-coral)"),
          ["--stackdiorama-slider-thumb-active" as string]: safeBackground(color ?? background ?? "var(--stackdiorama-orange)"),
          ...attributes?.style,
        },
        { background: safeBackground(background), gradient, gradientFrom, gradientTo, radius },
        style,
      )}
    >
      {label || showValues ? (
        <div className="flex items-center justify-between [gap:var(--stackdiorama-space-3)] ">
          {label ? <span className="text-[0.84375rem] font-bold [color:var(--stackdiorama-text)]" id={labelId}>{label}</span> : null}
          {showValues ? (
            <span className="flex justify-between [gap:var(--stackdiorama-space-3)]" aria-hidden="true">
              {prefix}
              <output className="stackdiorama-range-slider__value stackdiorama-range-slider__value--min" htmlFor={`${baseId}-min`}>
                {format(low)}
              </output>
              <span className="stackdiorama-range-slider__separator">-</span>
              <output className="stackdiorama-range-slider__value stackdiorama-range-slider__value--max" htmlFor={`${baseId}-max`}>
                {format(high)}
              </output>
              {suffix}
            </span>
          ) : null}
        </div>
      ) : null}
      <div
        className="stackdiorama-range-slider__control"
        role="group"
        aria-labelledby={labelId}
        style={{ position: "relative", touchAction: "none", cursor: safeStyleValue(disabled ? "not-allowed" : "pointer") }}
        onPointerDown={handleControlPointerDown}
        onPointerMove={handleControlPointerMove}
        onPointerUp={handleControlPointerEnd}
        onPointerCancel={handleControlPointerEnd}
      >
        <div
          className="stackdiorama-range-slider__track"
          aria-hidden="true"
          style={{ background: safeBackground(trackColor), borderRadius: typeof radius === "number" ? `${radius / 16}rem` : radius }}
        >
          <div
            className="stackdiorama-range-slider__fill"
            style={{
              left: `calc(0.75rem + (100% - 1.5rem) * ${lowPercent / 100})`,
              width: `calc((100% - 1.5rem) * ${Math.max(0, highPercent - lowPercent) / 100})`,
              background: safeBackground((gradient ?? (gradientFrom !== undefined || gradientTo !== undefined))
                ? safeGradient(`linear-gradient(90deg, ${gradientFrom ?? color ?? "var(--stackdiorama-coral)"}, ${gradientTo ?? "var(--stackdiorama-orange)"})`)
                : (color ?? background ?? "var(--stackdiorama-coral)")),
              borderRadius: typeof radius === "number" ? `${radius / 16}rem` : radius,
            }}
          />
        </div>
        {renderInput(0)}
        {renderInput(1)}
      </div>
      {names ? (
        <>
          <input type="hidden" name={names[0]} value={low} disabled={disabled} />
          <input type="hidden" name={names[1]} value={high} disabled={disabled} />
        </>
      ) : null}
      {hint && !error ? <p className="m-0 [color:var(--stackdiorama-muted)] text-[0.8125rem]" id={hintId}>{hint}</p> : null}
      {error ? <p className="m-0 [color:var(--stackdiorama-danger)] text-[0.8125rem]" id={errorId} role="alert">{error}</p> : null}
      {children}
    </div>
  );
}

export default RangeSlider;
