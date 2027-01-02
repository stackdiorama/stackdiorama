import { useRef, useState } from "react";
import type { CSSProperties, InputHTMLAttributes, ReactNode } from "react";

import { customStyle, optionalColor, safeBackground } from "./customize";

export interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  showValue?: boolean;
  color?: string;
  children?: ReactNode;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  onValueChange?: (value: number) => void;
  /** Fires when a drag or keyboard adjustment ends, with the final value. */
  onChangeEnd?: (value: number) => void;
  /**
   * Custom attributes spread on the range input, kept for consistency
   * with the other components. Direct props win over the same entries;
   * event handlers in both places both fire, attributes first.
   */
  attributes?: InputHTMLAttributes<HTMLInputElement> &
    Record<`data-${string}`, string | number | boolean | undefined>;
}

/**
 * Native range input: 2.5rem tall, 0.375rem track with a solid coral
 * fill up to the thumb and a solid 1.5rem thumb. The fill is a
 * gradient only when `gradient` (or gradientFrom/gradientTo) is set.
 */
export function Slider({ label, showValue = false, color, children, className = "", style, background, gradient, gradientFrom, gradientTo, radius, onValueChange, onChangeEnd, onChange, onInput, onPointerDown, onPointerUp, onPointerCancel, onKeyUp, onBlur, value, defaultValue, min = 0, max = 100, attributes, ...props }: SliderProps) {
  const safeMin = Number.isFinite(Number(min)) ? Number(min) : 0;
  const safeMax = Number.isFinite(Number(max)) ? Number(max) : 100;
  const lower = Math.min(safeMin, safeMax);
  const upper = Math.max(safeMin, safeMax);
  const finiteOr = (next: number, fallback: number) => (Number.isFinite(next) ? next : fallback);
  const [inner, setInner] = useState(() => finiteOr(Number(defaultValue ?? lower), lower));
  const [preview, setPreview] = useState<number | null>(null);
  const dirty = useRef(false);
  const rawCurrent = preview ?? (value !== undefined ? Number(value) : inner);
  const current = Math.min(upper, Math.max(lower, finiteOr(rawCurrent, lower)));
  const commit = (next: number) => { setPreview(null); if (!dirty.current) return; dirty.current = false; onChangeEnd?.(finiteOr(next, current)); };
  const span = upper - lower || 1;
  const fill = Math.min(100, Math.max(0, ((current - lower) / span) * 100));
  const gradientOn = gradient ?? (gradientFrom !== undefined || gradientTo !== undefined);
  const solid = color ?? background ?? "var(--stackdiorama-coral)";
  const from = gradientOn ? (gradientFrom ?? color ?? "var(--stackdiorama-coral)") : solid;
  const to = gradientOn ? (gradientTo ?? "var(--stackdiorama-orange)") : solid;
  const input = (
    <input {...attributes} {...props} type="range" className={`stackdiorama-slider w-full h-[2.5rem] [touch-action:none] cursor-pointer ${attributes?.className ?? ""} ${className}`.trim()} aria-label={props["aria-label"] ?? attributes?.["aria-label"] ?? label}
      min={lower} max={upper} value={current}
      style={customStyle({
        ...attributes?.style,
        ["--fill" as string]: `calc(0.75rem + (100% - 1.5rem) * ${fill / 100})`,
        ["--stackdiorama-slider-from" as string]: safeBackground(from),
        ["--stackdiorama-slider-to" as string]: safeBackground(to),
        ["--stackdiorama-slider-radius" as string]: radius === undefined ? undefined : (typeof radius === "number" ? `${radius / 16}rem` : radius),
        ["--stackdiorama-slider-thumb" as string]: safeBackground(from),
        ["--stackdiorama-slider-thumb-active" as string]: safeBackground(color ?? background ?? (gradientOn ? to : "var(--stackdiorama-orange)")),
        accentColor: optionalColor(color),
      } as CSSProperties, {}, style)}
      onChange={(event) => { dirty.current = true; setPreview(Number(event.target.value)); if (value === undefined) setInner(Number(event.target.value)); attributes?.onChange?.(event); onChange?.(event); onValueChange?.(Number(event.target.value)); }}
      onInput={(event) => { dirty.current = true; setPreview(Number(event.currentTarget.value)); if (value === undefined) setInner(Number(event.currentTarget.value)); attributes?.onInput?.(event); onInput?.(event); }}
      onPointerDown={(event) => { attributes?.onPointerDown?.(event); onPointerDown?.(event); }}
      onPointerUp={(event) => { attributes?.onPointerUp?.(event); onPointerUp?.(event); commit(event.currentTarget.valueAsNumber); }}
      onPointerCancel={(event) => { attributes?.onPointerCancel?.(event); onPointerCancel?.(event); commit(event.currentTarget.valueAsNumber); }}
      onKeyUp={(event) => { attributes?.onKeyUp?.(event); onKeyUp?.(event); if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End", "PageUp", "PageDown"].includes(event.key)) commit(event.currentTarget.valueAsNumber); }}
      onBlur={(event) => { attributes?.onBlur?.(event); onBlur?.(event); commit(event.currentTarget.valueAsNumber); }} />
  );
  if (!label) return children ? <span className="grid gap-[0.375rem] [font-family:var(--stackdiorama-font)]">{input}{children}</span> : input;
  return (
    <label className="grid gap-[0.375rem] [font-family:var(--stackdiorama-font)]">
      <span className="flex items-center justify-between gap-[0.75rem] text-[0.84375rem] font-bold [color:var(--stackdiorama-text)]">
        {label}
        {showValue ? <b className="[font-family:var(--stackdiorama-font-mono)] [font-variant-numeric:tabular-nums] min-w-[3ch] text-right">{current}</b> : null}
      </span>
      {input}
      {children}
    </label>
  );
}

export default Slider;
