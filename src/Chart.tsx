import { useEffect, useId, useState } from "react";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";

import { customStyle, safeBackground, safePaint, safeStyleValue } from "./customize";

export type ChartType = "bar" | "line" | "area";

export interface ChartDatum {
  label: string;
  value: number;
  color?: string;
}

/**
 * Extends the standard figure attributes, so event handlers (onClick,
 * onMouseEnter, onFocus, ...), id, role, tabIndex and aria-* can be
 * passed directly. The `attributes` bag is kept for backwards
 * compatibility and data-* attributes; direct props win over it.
 * `title` is the chart caption, so the HTML title attribute is only
 * available through `attributes`.
 */
export interface ChartProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  data: ChartDatum[];
  type?: ChartType;
  title?: ReactNode;
  /** Plot height in pixels. Width is fluid. */
  height?: number;
  /**
   * Series color: line stroke, dots, solid bars and the area fill base.
   * Text color is set through `style` instead. Defaults to coral.
   */
  color?: string;
  /** Per-point colors, cycled when a datum has no color of its own. */
  colors?: string[];
  /**
   * Figure background. The gradient props style the series, never the
   * figure; pass a gradient string here (or in `style`) for a gradient
   * figure background.
   */
  background?: string;
  /** Figure corner radius. Defaults to the radius-lg token. */
  radius?: number | string;
  /** Animate bar height changes over .6s, like the Space dashboard chart. */
  animated?: boolean;
  showGrid?: boolean;
  showAxis?: boolean;
  showLabels?: boolean;
  showValues?: boolean;
  showDots?: boolean;
  /** Number of horizontal grid lines / y ticks. */
  ticks?: number;
  formatValue?: (value: number) => string;
  tooltipLabel?: (datum: ChartDatum) => ReactNode;
  /**
   * Fired on point click, tap, or Enter/Space while the point is
   * focused. Setting it (or onPointHover) makes points keyboard
   * focusable.
   */
  onPointClick?: (datum: ChartDatum, index: number) => void;
  /** Fired on point hover or focus, and with null when it clears. */
  onPointHover?: (datum: ChartDatum | null, index: number | null) => void;
  emptyLabel?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  className?: string;
  style?: CSSProperties;
  /**
   * Series gradient fill. On by default for bar and area; for line it
   * applies when set to true or when gradientFrom/gradientTo is given.
   * False renders solid `color` (translucent for the area fill).
   * Per-datum `color` and `colors` still win for bars and dots.
   */
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

const VIEW_WIDTH = 640;

export function Chart({
  data, type = "bar", title, height = 260, color, colors,
  background, radius, showGrid = true, showAxis = true, showLabels = true,
  showValues = false, showDots = true, ticks = 4, formatValue,
  tooltipLabel, onPointClick, onPointHover, emptyLabel = "No data", footer,
  animated = true, children, attributes, className = "", style, gradient, gradientFrom, gradientTo,
  ...rest
}: ChartProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const gradientId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const format = formatValue ?? ((value: number) =>
    Number.isInteger(value) ? String(value) : value.toFixed(1));
  const seriesColor = color ?? "#FF5A5F";
  const chartHeight = Number.isFinite(height) && height > 0 ? height : 260;
  const tickCount = Number.isFinite(ticks)
    ? Math.min(20, Math.max(2, Math.floor(ticks))) : 4;
  // An explicit color renders solid bars unless a gradient is asked for
  // through gradient or gradientFrom/gradientTo.
  const gradientFill = gradient !== false && (color === undefined ||
    gradient === true || gradientFrom !== undefined || gradientTo !== undefined);
  const lineGradient = gradient !== false && (gradient === true ||
    gradientFrom !== undefined || gradientTo !== undefined);
  const datumValue = (datum: ChartDatum) =>
    Number.isFinite(datum.value) ? datum.value : 0;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(query.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const padLeft = showAxis ? 44 : 12;
  const padRight = 12;
  const padTop = showValues ? 24 : 12;
  const padBottom = showLabels ? 30 : 12;
  const plotWidth = VIEW_WIDTH - padLeft - padRight;
  const plotHeight = Math.max(1, chartHeight - padTop - padBottom);

  const values = data.map(datumValue);
  const rawMax = values.length ? Math.max(...values, 0) : 0;
  const rawMin = values.length ? Math.min(...values, 0) : 0;
  const span = rawMax - rawMin || 1;
  const max = rawMax + span * 0.08;
  const min = rawMin - (rawMin < 0 ? span * 0.08 : 0);
  const y = (value: number) => padTop + plotHeight - ((value - min) / (max - min)) * plotHeight;
  const step = data.length ? plotWidth / data.length : plotWidth;
  const xCenter = (index: number) =>
    type === "bar" ? padLeft + step * index + step / 2
      : padLeft + (data.length === 1 ? plotWidth / 2 : (plotWidth / (data.length - 1)) * index);
  const pointColor = (datum: ChartDatum, index: number) =>
    datum.color ?? (colors?.length ? colors[index % colors.length] : seriesColor);

  const linePoints = data.map((datum, index) => `${xCenter(index)},${y(datumValue(datum))}`).join(" ");
  const areaPath = data.length
    ? `M ${xCenter(0)},${y(0)} ${data.map((datum, index) => `L ${xCenter(index)},${y(datumValue(datum))}`).join(" ")} L ${xCenter(data.length - 1)},${y(0)} Z`
    : "";
  const tickValues = Array.from({ length: tickCount + 1 }, (_, index) =>
    min + ((max - min) / tickCount) * index);

  const hover = (index: number | null) => {
    if (index === hovered) return;
    setHovered(index);
    onPointHover?.(index === null ? null : data[index], index);
  };
  const activeIndex = hovered !== null && hovered < data.length ? hovered : null;
  const active = activeIndex === null ? null : data[activeIndex];
  // Keep the tooltip inside the figure at the first and last points.
  const tooltipRatio = activeIndex === null ? 0.5 : xCenter(activeIndex) / VIEW_WIDTH;
  const tooltipShift = tooltipRatio < 0.15 ? "0" : tooltipRatio > 0.85 ? "-100%" : "-50%";
  // Direct props win over the attributes bag, except event handlers,
  // which chain so neither side is silently dropped.
  const figureProps: Record<string, unknown> = { ...attributes, ...rest };
  for (const key of Object.keys(rest)) {
    const fromAttributes = (attributes as Record<string, unknown> | undefined)?.[key];
    const fromRest = (rest as Record<string, unknown>)[key];
    if (key.startsWith("on") && typeof fromAttributes === "function" && typeof fromRest === "function") {
      figureProps[key] = (event: unknown) => {
        (fromAttributes as (e: unknown) => void)(event);
        (fromRest as (e: unknown) => void)(event);
      };
    }
  }

  return (
    <figure {...figureProps}
      className={`stackdiorama-chart stackdiorama-chart--${type} [font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] [padding:var(--stackdiorama-space-4)] [border:1px_solid_var(--stackdiorama-border)] [border-radius:var(--stackdiorama-radius-lg)] [background:var(--stackdiorama-surface)] ${rest.onClick ?? attributes?.onClick ? "cursor-pointer" : ""} ${attributes?.className ?? ""} ${className}`.trim()}
      style={customStyle(
        { margin: 0, ...attributes?.style },
        { background: safeBackground(background), radius },
        style,
      )}>
      {title ? (
        <figcaption className="flex items-center justify-between [gap:var(--stackdiorama-space-3)] [margin:0_0_var(--stackdiorama-space-3)]" style={{ fontWeight: 700, marginBottom: "0.75rem" }}>{title}</figcaption>
      ) : null}
      {data.length === 0 ? (
        <p
          style={{ margin: 0, minHeight: chartHeight / 2, display: "grid", placeItems: "center", color: "var(--stackdiorama-muted, #667085)" }}>
          {emptyLabel}
        </p>
      ) : (
        <div style={{ position: "relative" }}
          onMouseLeave={() => hover(null)}>
          <svg className="block w-full [height:auto]" viewBox={`0 0 ${VIEW_WIDTH} ${chartHeight}`} width="100%" height={chartHeight}
            role={onPointClick || onPointHover ? "group" : "img"}
            aria-label={typeof title === "string" ? title : `${type} chart`}
            style={{ display: "block", overflow: "visible" }}>
            <defs>
              <linearGradient id={`stackdiorama-chart-${gradientId}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={safePaint(gradientFrom ?? seriesColor)} stopOpacity="0.35" />
                <stop offset="100%" stopColor={safePaint(gradientTo ?? seriesColor)} stopOpacity="0.02" />
              </linearGradient>
              <linearGradient id={`stackdiorama-chart-line-${gradientId}`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={safePaint(gradientFrom ?? seriesColor)} />
                <stop offset="100%" stopColor={safePaint(gradientTo ?? seriesColor)} />
              </linearGradient>
              <linearGradient id={`stackdiorama-chart-bar-${gradientId}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={safePaint(gradientFrom ?? color ?? "var(--stackdiorama-orange, #FF8A47)")} />
                <stop offset="100%" stopColor={safePaint(gradientTo ?? color ?? "var(--stackdiorama-coral, #FF5A5F)")} />
              </linearGradient>
              <linearGradient id={`stackdiorama-chart-bar-even-${gradientId}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={safePaint(gradientFrom ?? color ?? "var(--stackdiorama-gold, #FFC145)")} />
                <stop offset="100%" stopColor={safePaint(gradientTo ?? color ?? "var(--stackdiorama-orange, #FF8A47)")} />
              </linearGradient>
            </defs>
            {tickValues.map((tick, index) => (
              <g key={index}>
                {showGrid ? (
                  <line x1={padLeft} x2={VIEW_WIDTH - padRight} y1={y(tick)} y2={y(tick)}
                    stroke="var(--stackdiorama-border, #e4e7ec)" strokeWidth="1"
                    strokeDasharray={index === 0 ? undefined : "3 4"} />
                ) : null}
                {showAxis ? (
                  <text x={padLeft - 8} y={y(tick)} textAnchor="end" dominantBaseline="middle"
                    fontSize="11" fill="var(--stackdiorama-muted, #667085)">{format(tick)}</text>
                ) : null}
              </g>
            ))}
            {rawMin < 0 ? (
              <line x1={padLeft} x2={VIEW_WIDTH - padRight} y1={y(0)} y2={y(0)}
                stroke="var(--stackdiorama-muted, #667085)" strokeWidth="1" />
            ) : null}

            {type === "area" ? (
              <path d={areaPath}
                fill={gradient === false ? safePaint(seriesColor) : `url(#stackdiorama-chart-${gradientId})`}
                fillOpacity={gradient === false ? 0.18 : undefined} />
            ) : null}
            {type !== "bar" && data.length > 1 ? (
              <polyline points={linePoints} fill="none"
                stroke={lineGradient ? `url(#stackdiorama-chart-line-${gradientId})` : safePaint(seriesColor)}
                strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
            ) : null}

            {data.map((datum, index) => {
              const value = datumValue(datum);
              const cx = xCenter(index);
              const cy = y(value);
              const fill = pointColor(datum, index);
              const isHovered = activeIndex === index;
              const focusable = Boolean(onPointClick || onPointHover);
              const barWidth = Math.max(2, step - 6);
              // Anchor at the zero line; zero draws no bar and tiny
              // values keep a 2px mark on the correct side of it.
              const barHeight = value === 0 ? 0 : Math.max(2, Math.abs(y(0) - cy));
              const barTop = value < 0 ? y(0) : y(0) - barHeight;
              return (
                <g key={`${datum.label}-${index}`} className="stackdiorama-chart__point"
                  style={{ cursor: safeStyleValue(onPointClick ? "pointer" : "default") }}
                  tabIndex={focusable ? 0 : undefined}
                  role={onPointClick ? "button" : undefined}
                  aria-label={focusable ? `${datum.label}: ${format(value)}` : undefined}
                  onMouseEnter={() => hover(index)}
                  onFocus={() => hover(index)}
                  onBlur={() => hover(null)}
                  onClick={() => { hover(index); onPointClick?.(datum, index); }}
                  onKeyDown={onPointClick ? (event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onPointClick(datum, index);
                    }
                  } : undefined}>
                  <title>{`${datum.label}: ${format(value)}`}</title>
                  {/* Wide invisible hit area so hover works between marks. */}
                  <rect x={type === "bar" ? padLeft + step * index : cx - step / 2}
                    y={padTop} width={step} height={plotHeight} fill="transparent" />
                  {type === "bar" ? (
                    <path
                      d={(() => {
                        const x0 = cx - barWidth / 2;
                        const x1 = cx + barWidth / 2;
                        const y0 = barTop;
                        const y1 = barTop + barHeight;
                        const rt = Math.min(6, barWidth / 2, barHeight);
                        const rb = Math.min(2, barWidth / 2, barHeight);
                        return `M ${x0 + rb},${y1} L ${x0},${y1 - rb} L ${x0},${y0 + rt} Q ${x0},${y0} ${x0 + rt},${y0} L ${x1 - rt},${y0} Q ${x1},${y0} ${x1},${y0 + rt} L ${x1},${y1 - rb} L ${x1 - rb},${y1} Z`;
                      })()}
                      fill={datum.color || colors?.length || !gradientFill ? safePaint(fill) : `url(#stackdiorama-chart-bar${index % 2 ? "-even" : ""}-${gradientId})`}
                      opacity={activeIndex === null || isHovered ? 1 : 0.45}
                      style={animated && !reducedMotion ? { transition: "d .6s ease, opacity .2s ease" } : undefined} />
                  ) : showDots ? (
                    <circle cx={cx} cy={cy} r={isHovered ? 6 : 4} fill={safePaint(fill)}
                      stroke="var(--stackdiorama-surface, #fff)" strokeWidth="2" />
                  ) : null}
                  {showValues ? (
                    <text x={cx} y={(value < 0 ? barTop + barHeight + 14 : Math.min(cy, barTop) - 6)}
                      textAnchor="middle" fontSize="11" fontWeight="600"
                      fill="var(--stackdiorama-text, #282D35)">{format(value)}</text>
                  ) : null}
                  {showLabels ? (
                    <text x={cx} y={chartHeight - 8} textAnchor="middle" fontSize="11"
                      fill={isHovered ? "var(--stackdiorama-text, #282D35)" : "var(--stackdiorama-muted, #667085)"}
                      fontWeight={isHovered ? 700 : 400}>{datum.label}</text>
                  ) : null}
                </g>
              );
            })}
          </svg>
          {active && activeIndex !== null ? (
            <div role="status"
              style={{
                position: "absolute", pointerEvents: "none", zIndex: 2,
                left: `${tooltipRatio * 100}%`,
                top: `${(y(datumValue(active)) / chartHeight) * 100}%`,
                transform: `translate(${tooltipShift}, calc(-100% - 0.625rem))`,
                background: "var(--stackdiorama-slate, #282D35)", color: "#fff", fontSize: "0.8125rem",
                borderRadius: "0.5rem", padding: "0.5rem 0.75rem", whiteSpace: "nowrap",
                boxShadow: "0 8px 24px rgba(0,0,0,.22)",
              }}>
              {tooltipLabel ? tooltipLabel(active) : (
                <><strong>{active.label}</strong>{": "}{format(datumValue(active))}</>
              )}
            </div>
          ) : null}
        </div>
      )}
      {footer ? <div style={{ marginTop: "0.75rem" }}>{footer}</div> : null}
      {children}
    </figure>
  );
}

export default Chart;
