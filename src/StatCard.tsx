import type {
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
  Ref,
} from "react";
import { customStyle, optionalColor, safeBackground } from "./customize";

const trendColors: Record<string, string> = {
  down: "var(--stackdiorama-danger)",
  up: "var(--stackdiorama-teal)",
  neutral: "var(--stackdiorama-muted)",
};

export type StatCardSize = "sm" | "md" | "lg";

// Padding and type scale per size. The defaults reproduce the previous
// rendering exactly: compact variant is "sm", default variant is "md".
const sizeClasses: Record<
  StatCardSize,
  { padding: string; value: string; label: string }
> = {
  sm: {
    padding: "px-[0.8125rem] py-[0.625rem]",
    value: "text-[15px]",
    label: "text-[11px]",
  },
  md: {
    padding: "px-[1rem] py-[0.75rem]",
    value: "text-[20px]",
    label: "text-[11.5px]",
  },
  lg: {
    padding: "px-[1.25rem] py-[1rem]",
    value: "text-[26px]",
    label: "text-[12.5px]",
  },
};

/**
 * Extends the standard article attributes, so event handlers (onClick,
 * onMouseEnter, onFocus, ...), id, title, role, tabIndex, aria-* and
 * data-* can be passed directly. The `attributes` bag is kept for
 * backwards compatibility; direct props win over it.
 */
export interface StatCardProps extends HTMLAttributes<HTMLElement> {
  label: ReactNode;
  value: ReactNode;
  trend?: ReactNode;
  trendTone?: "up" | "down" | "neutral";
  trendColor?: string;
  icon?: ReactNode;
  /** default matches the Space .stat card; compact matches .ai-stat. */
  variant?: "default" | "compact";
  /** Overrides the padding and type scale implied by `variant`. */
  size?: StatCardSize;
  background?: string;
  color?: string;
  radius?: number | string;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> &
    Record<`data-${string}`, string | number | boolean | undefined>;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  iconClassName?: string;
  valueClassName?: string;
  labelClassName?: string;
  trendClassName?: string;
  ref?: Ref<HTMLElement>;
}

export function StatCard({
  label,
  value,
  trend,
  trendTone = "neutral",
  trendColor,
  icon,
  variant = "default",
  size,
  background,
  color,
  radius,
  className = "",
  style,
  children,
  attributes,
  gradient,
  gradientFrom,
  gradientTo,
  iconClassName = "",
  valueClassName = "",
  labelClassName = "",
  trendClassName = "",
  ref,
  ...rest
}: StatCardProps) {
  const compact = variant === "compact";
  const scale = sizeClasses[size ?? (compact ? "sm" : "md")];
  // An explicit undefined direct prop must not erase the attributes bag.
  const direct = Object.fromEntries(
    Object.entries(rest).filter(([, entry]) => entry !== undefined),
  ) as typeof rest;
  const onClick = direct.onClick ?? attributes?.onClick;
  const clickable = Boolean(onClick);
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    (direct.onKeyDown ?? attributes?.onKeyDown)?.(event);
    if (event.defaultPrevented || !onClick) return;
    if (event.key === "Enter" || event.key === " ") {
      // Space would scroll the page; both keys activate like a button.
      event.preventDefault();
      onClick(event as unknown as MouseEvent<HTMLElement>);
    }
  };
  return (
    <article
      {...attributes}
      {...direct}
      ref={ref}
      role={direct.role ?? attributes?.role ?? (clickable ? "button" : undefined)}
      tabIndex={
        direct.tabIndex ?? attributes?.tabIndex ?? (clickable ? 0 : undefined)
      }
      onKeyDown={clickable ? onKeyDown : (direct.onKeyDown ?? attributes?.onKeyDown)}
      className={`stackdiorama-stat-card block [border:1px_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [font-family:var(--stackdiorama-font)] ${
        compact
          ? "min-w-[104px] rounded-[11px]"
          : "rounded-[12px] [box-shadow:var(--stackdiorama-shadow)]"
      } ${scale.padding} ${
        clickable
          ? "cursor-pointer focus-visible:[outline:2px_solid_var(--stackdiorama-coral,#ff5a5f)] focus-visible:outline-offset-2"
          : ""
      } ${
        attributes?.className ?? ""
      } ${className}`.trim()}
      style={customStyle(
        {
          ...attributes?.style,
          // Direct customization props win over attributes.style.
          ...(background !== undefined ? { background: safeBackground(background) } : {}),
          ...(color !== undefined ? { color: optionalColor(color) } : {}),
          ...(radius !== undefined ? { borderRadius: radius } : {}),
        },
        {
          gradient,
          gradientFrom,
          gradientTo,
          // While the gradient is disabled the explicit background is
          // used as-is, even if it is itself a gradient string.
          background: safeBackground(gradient === false ? background : undefined),
        },
        style,
      )}
    >
      {icon != null ? (
        <span
          className={`mb-[0.25rem] inline-flex flex-none [font-size:var(--stackdiorama-icon-md)] ${iconClassName}`.trim()}
        >
          {icon}
        </span>
      ) : null}
      <strong
        className={`block font-[800] ${scale.value} ${
          compact ? "" : "[letter-spacing:-0.02em]"
        } ${valueClassName}`.trim()}
      >
        {value}
      </strong>
      <small
        className={`block font-[700] [color:var(--stackdiorama-muted)] ${scale.label} ${
          compact ? "" : "uppercase [letter-spacing:0.05em]"
        } ${labelClassName}`.trim()}
        style={
          color !== undefined
            ? { color: optionalColor(`color-mix(in srgb, ${color} 72%, transparent)`) }
            : undefined
        }
      >
        {label}
      </small>
      {trend != null ? (
        <span
          className={`stackdiorama-stat-card__trend mt-[0.125rem] block text-[11.5px] font-[700] ${trendClassName}`.trim()}
          style={{ color: optionalColor(trendColor ?? trendColors[trendTone]) }}
        >
          {trend}
        </span>
      ) : null}
      {children}
    </article>
  );
}

export default StatCard;
