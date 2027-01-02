import { useId } from "react";
import type {
  CSSProperties,
  HTMLAttributes,
  MouseEvent,
  ReactNode,
} from "react";
import { customStyle, optionalColor, safeBackground, safePaint } from "./customize";

export interface CircularProgressProps
  extends HTMLAttributes<HTMLDivElement> {
  /** Known completion value, clamped between min and max. */
  value?: number;
  /** Lowest value on the scale. Default 0. */
  min?: number;
  /** Highest value on the scale. Default 100; below min acts as min. */
  max?: number;
  /** Outer diameter in px. */
  size?: number;
  /** Ring thickness in px, clamped to the diameter. */
  strokeWidth?: number;
  /** Caption under the percentage, or the center text when showValue is false. */
  label?: string;
  /** Accessible name. Wins over label; an empty string hides the ring from assistive tech. */
  ariaLabel?: string;
  showValue?: boolean;
  /** Formats the center text and aria-valuetext from the percent. */
  formatValue?: (percent: number) => string;
  /** Color of the unfilled ring track. */
  trackColor?: string;
  /** Ring color, and the center text color unless textColor is set. */
  color?: string;
  /** Center text color, separate from the ring color. */
  textColor?: string;
  /** Fill of the disc inside the ring. */
  background?: string;
  /** Gradient ring instead of the solid color. Default false. */
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  /** Corner radius of the background disc. Default "50%". */
  radius?: number | string;
  /** Replaces the center percentage and caption entirely. */
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  attributes?: HTMLAttributes<HTMLDivElement> &
    Record<`data-${string}`, string | number | boolean | undefined>;
}

/**
 * Circular progress ring for a known value. The arc, center label,
 * and progressbar aria values all track `value` between `min` and
 * `max`. Enable `gradient` for a gradient ring; children replace
 * the center label entirely. Top-level HTML attributes and event
 * handlers (onClick, onMouseEnter, id, ...) win over the same
 * entries in `attributes`, except onClick, which runs both;
 * role and the aria value attributes stay component-owned.
 */
export function CircularProgress({
  value = 0,
  min = 0,
  max = 100,
  size = 84,
  strokeWidth = 8,
  label,
  ariaLabel,
  showValue = true,
  formatValue,
  trackColor,
  color,
  textColor,
  background,
  gradient,
  gradientFrom = "#ff5a5f",
  gradientTo = "#ff8a47",
  radius,
  children,
  className = "",
  style,
  attributes,
  ...props
}: CircularProgressProps) {
  const gradientId = `stackdiorama-circular-progress-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const safeMin = Number.isFinite(min) ? min : 0;
  const safeMax = Number.isFinite(max)
    ? Math.max(safeMin, max)
    : Math.max(safeMin, 100);
  const range = safeMax - safeMin;
  const clamped = Number.isNaN(value)
    ? safeMin
    : Math.min(safeMax, Math.max(safeMin, value));
  const percent = range > 0 ? ((clamped - safeMin) / range) * 100 : 0;
  const safeSize = Number.isFinite(size) ? Math.max(0, size) : 84;
  const safeStroke = Number.isFinite(strokeWidth)
    ? Math.min(safeSize, Math.max(0, strokeWidth))
    : Math.min(safeSize, 8);
  const radiusPx = Math.max(0, (safeSize - safeStroke) / 2);
  const circumference = 2 * Math.PI * radiusPx;
  const dashOffset = circumference * (1 - percent / 100);
  const center = safeSize / 2;
  const valueText = formatValue
    ? formatValue(percent)
    : `${Math.round(percent)}%`;

  const labelledBy =
    props["aria-labelledby"] ?? attributes?.["aria-labelledby"];
  const resolvedLabel =
    ariaLabel ??
    props["aria-label"] ??
    attributes?.["aria-label"] ??
    (labelledBy ? undefined : label || "Progress");
  const decorative = resolvedLabel === "";
  const handleClick =
    attributes?.onClick && props.onClick
      ? (event: MouseEvent<HTMLDivElement>) => {
          attributes.onClick?.(event);
          props.onClick?.(event);
        }
      : (props.onClick ?? attributes?.onClick);

  return (
    <div
      {...attributes}
      {...props}
      onClick={handleClick}
      role={decorative ? undefined : "progressbar"}
      aria-label={decorative ? undefined : resolvedLabel}
      aria-hidden={
        props["aria-hidden"] ??
        attributes?.["aria-hidden"] ??
        (decorative ? true : undefined)
      }
      aria-valuemin={safeMin}
      aria-valuemax={safeMax}
      aria-valuenow={clamped}
      aria-valuetext={valueText}
      className={`stackdiorama-circular-progress relative inline-flex items-center justify-center [font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] ${attributes?.className ?? ""} ${className}`.trim()}
      style={customStyle(
        {
          width: `${safeSize / 16}rem`,
          height: `${safeSize / 16}rem`,
          borderRadius: radius ?? "50%",
          ...attributes?.style,
        },
        { color: optionalColor(textColor ?? color), background: safeBackground(background), radius },
        style,
      )}
    >
      <svg
        width={`${safeSize / 16}rem`}
        height={`${safeSize / 16}rem`}
        viewBox={`0 0 ${safeSize} ${safeSize}`}
        aria-hidden="true"
        className="block -rotate-90"
      >
        {gradient ? (
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={safePaint(gradientFrom)} />
              <stop offset="100%" stopColor={safePaint(gradientTo)} />
            </linearGradient>
          </defs>
        ) : null}
        <circle
          cx={center}
          cy={center}
          r={radiusPx}
          fill="none"
          stroke={safePaint(trackColor ?? "var(--stackdiorama-surface-2)")}
          strokeWidth={safeStroke}
        />
        <circle
            cx={center}
            cy={center}
            r={radiusPx}
            fill="none"
            stroke={
              gradient
                ? `url(#${gradientId})`
                : safePaint(color ?? "var(--stackdiorama-coral)")
            }
            strokeWidth={safeStroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className="[transition:stroke-dashoffset_.3s_ease] motion-reduce:[transition:none]"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-[0.125rem] text-center [padding:0_0.5rem]">
        {children ?? (
          <>
            {showValue ? (
              <span
                className="font-bold leading-none"
                style={{ fontSize: `${Math.max(13, Math.round(safeSize * (15 / 84))) / 16}rem` }}
              >
                {valueText}
              </span>
            ) : null}
            {label ? (
              <span
                className="[color:var(--stackdiorama-muted)] leading-tight"
                style={{ fontSize: `${Math.max(11, Math.round(safeSize * 0.13)) / 16}rem` }}
              >
                {label}
              </span>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}

export default CircularProgress;
