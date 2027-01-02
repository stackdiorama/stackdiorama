import type {
  CSSProperties,
  HTMLAttributes,
  MouseEvent,
  ReactNode,
} from "react";
import { customStyle, optionalColor } from "./customize";

export type SpinnerVariant = "ring" | "arc";

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  /** Accessible name. Defaults to "Loading" unless children name it. */
  label?: string;
  /** Outer diameter, in px when a number. */
  size?: number | string;
  /** Ring thickness in px. Defaults from `size`. */
  thickness?: number;
  /** Seconds per revolution. Defaults to 0.8. */
  duration?: number;
  /** Freeze the spin animation. */
  paused?: boolean;
  /** "ring" shows the track; "arc" hides it unless a track color is set. */
  variant?: SpinnerVariant;
  /** Custom node spun in place of the ring, for example an icon. */
  icon?: ReactNode;
  /** Arc color, and the color inherited by a custom `icon`. */
  color?: string;
  /** Track color. Kept for compatibility; `trackColor` is the clear name. */
  background?: string;
  /** Track color; wins over `background` when both are set. */
  trackColor?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  attributes?: HTMLAttributes<HTMLSpanElement> &
    Record<`data-${string}`, string | number | boolean | undefined>;
}

/* Space .spinner: 2.375rem square, 0.25rem surface-2 ring, coral top arc,
   spin .8s linear infinite, flex none. `color` recolors the arc,
   `background`/`trackColor` recolor the ring track, and `gradient`
   fills the disc inside the ring. Top-level HTML attributes and
   event handlers (onClick, onMouseEnter, data-*, id, ...) win over
   the same entries in `attributes`; an explicit `style` wins last. */
export function Spinner({
  label,
  size: sizeProp,
  thickness,
  duration,
  paused,
  variant = "ring",
  icon,
  color,
  background,
  trackColor,
  gradient,
  gradientFrom,
  gradientTo,
  radius,
  children,
  className = "",
  style,
  attributes,
  ...props
}: SpinnerProps) {
  /* Invalid numeric props fall back instead of emitting invalid CSS
     (NaNpx, -1s) that would collapse the fixed box and shift layout. */
  const size =
    typeof sizeProp === "number"
      ? Number.isFinite(sizeProp) && sizeProp > 0
        ? sizeProp
        : "2.375rem"
      : sizeProp?.trim()
        ? sizeProp
        : "2.375rem";
  const ringThickness =
    thickness !== undefined && Number.isFinite(thickness) && thickness >= 0
      ? thickness
      : typeof size === "number"
        ? Math.max(2, Math.round(size / 9.5))
        : "0.25rem";
  const track =
    trackColor ??
    background ??
    (variant === "arc" ? "transparent" : "var(--stackdiorama-surface-2)");
  const arc = color ?? "var(--stackdiorama-coral)";
  const animation: CSSProperties = {};
  if (duration !== undefined && Number.isFinite(duration) && duration >= 0) {
    animation.animationDuration = `${duration}s`;
  }
  if (paused !== undefined) {
    animation.animationPlayState = paused ? "paused" : "running";
  }

  const rem = (value: number | string) =>
    typeof value === "number" ? `${value / 16}rem` : value;
  const base: CSSProperties = icon
    ? {
        width: rem(size),
        height: rem(size),
        minWidth: rem(size),
        minHeight: rem(size),
        flex: "none",
      }
    : {
        width: rem(size),
        height: rem(size),
        minWidth: rem(size),
        minHeight: rem(size),
        flex: "none",
        borderWidth: rem(ringThickness),
        borderStyle: "solid",
        borderColor: optionalColor(track),
        borderTopColor: optionalColor(arc),
        ...animation,
      };
  /* attributes.style is an escape hatch, but explicit customization
     props still win over it; `style` wins over everything. */
  const merged: CSSProperties = { ...base, ...attributes?.style };
  if (sizeProp !== undefined) {
    merged.width = rem(size);
    merged.height = rem(size);
    merged.minWidth = rem(size);
    merged.minHeight = rem(size);
  }
  if (!icon) {
    if (thickness !== undefined) merged.borderWidth = rem(ringThickness);
    if (trackColor !== undefined || background !== undefined) {
      merged.borderColor = optionalColor(track);
    }
    if (color !== undefined) merged.borderTopColor = optionalColor(arc);
    Object.assign(merged, animation);
  }
  if (
    gradient === false &&
    typeof merged.background === "string" &&
    merged.background.includes("linear-gradient")
  ) {
    delete merged.background;
  }
  const resolved = customStyle(
    merged,
    { color: optionalColor(color), gradient, gradientFrom, gradientTo, radius },
    style,
  );

  const rawLabel =
    props["aria-label"] ??
    attributes?.["aria-label"] ??
    label ??
    (children ? undefined : "Loading");
  /* An empty label must not override the accessible name from children. */
  const ariaLabel = rawLabel === "" && children ? undefined : rawLabel;
  const decorative = ariaLabel === "" && !children;
  const ariaHidden =
    props["aria-hidden"] ??
    attributes?.["aria-hidden"] ??
    (decorative ? true : undefined);
  const hidden = ariaHidden === true || ariaHidden === "true";
  const handleClick =
    attributes?.onClick && props.onClick
      ? (event: MouseEvent<HTMLSpanElement>) => {
          attributes.onClick?.(event);
          props.onClick?.(event);
        }
      : (props.onClick ?? attributes?.onClick);

  return (
    <span
      {...attributes}
      {...props}
      onClick={handleClick}
      className={`stackdiorama-spinner stackdiorama-spinner--${icon ? "icon" : variant} ${icon ? "inline-flex items-center justify-center" : "inline-block [animation:stackdiorama-spin_.8s_linear_infinite]"} box-border rounded-full ${attributes?.className ?? ""} ${className}`.trim()}
      style={resolved}
      role={hidden ? undefined : (props.role ?? attributes?.role ?? "status")}
      aria-label={decorative || hidden ? undefined : ariaLabel}
      aria-hidden={ariaHidden}
    >
      {icon ? (
        <span
          aria-hidden="true"
          className="stackdiorama-spinner__icon inline-flex max-w-full max-h-full [animation:stackdiorama-spin_.8s_linear_infinite]"
          style={animation}
        >
          {icon}
        </span>
      ) : null}
      {children ? <span className="sr-only">{children}</span> : null}
    </span>
  );
}

export default Spinner;
