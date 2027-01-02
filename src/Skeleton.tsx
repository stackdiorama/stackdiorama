import type {
  CSSProperties,
  HTMLAttributes,
  MouseEvent,
  ReactNode,
} from "react";
import { customStyle, optionalColor, safeBackground, safeGradient } from "./customize";

export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  /** Number of stacked rows; the last row is 60% wide. 0 renders nothing. */
  rows?: number;
  width?: string | number;
  height?: string | number;
  variant?: "rect" | "text" | "circle";
  radius?: number | string;
  /** Solid fill, used while the shimmer gradient is disabled. */
  background?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLSpanElement> &
    Record<`data-${string}`, string | number | boolean | undefined>;
  color?: string;
  /** Shimmer on (default) or off. Off paints `background` with no animation. */
  gradient?: boolean;
  /** Shimmer base color; defaults to the surface-2 token. */
  gradientFrom?: string;
  /** Shimmer highlight color; defaults to the border token. */
  gradientTo?: string;
  [key: `data-${string}`]: string | number | boolean | undefined;
}

/* Space .skel: radius 8, shimmer surface-2 -> border -> surface-2
   at 100deg, background-size 200% 100%, 1.3s infinite. The shimmer is
   this component's gradient, so gradientFrom/gradientTo recolor its
   stops instead of painting a brand gradient over it, and a solid
   background (gradient={false} or `background`) does not animate.
   Top-level HTML attributes and event handlers (onClick, data-*, id,
   ...) win over the same entries in `attributes`; an explicit `style`
   wins last. */
export function Skeleton({
  rows,
  width,
  height,
  variant = "rect",
  radius,
  background,
  className = "",
  style,
  children,
  attributes,
  color,
  gradient,
  gradientFrom,
  gradientTo,
  ...props
}: SkeletonProps) {
  const rowCount =
    rows === undefined || !Number.isFinite(rows)
      ? undefined
      : Math.max(0, Math.floor(rows));
  if (rowCount === 0) return null;
  const handleClick =
    attributes?.onClick && props.onClick
      ? (event: MouseEvent<HTMLSpanElement>) => {
          attributes.onClick?.(event);
          props.onClick?.(event);
        }
      : (props.onClick ?? attributes?.onClick);
  if (rowCount !== undefined && rowCount > 1) {
    return (
      <span
        {...attributes}
        {...props}
        onClick={handleClick}
        className={`grid gap-[0.5rem] ${attributes?.className ?? ""} ${className}`.trim()}
        style={{ color: optionalColor(color), ...attributes?.style, ...style }}
        aria-hidden={
          props["aria-hidden"] ?? attributes?.["aria-hidden"] ?? true
        }
      >
        {Array.from({ length: rowCount }, (_, index) => (
          <Skeleton
            key={index}
            width={index === rowCount - 1 && variant !== "circle" ? "60%" : width}
            height={height}
            variant={variant}
            radius={radius}
            background={background}
            color={color}
            gradient={gradient}
            gradientFrom={gradientFrom}
            gradientTo={gradientTo}
          />
        ))}
        {children}
      </span>
    );
  }
  const shimmering =
    gradient !== false &&
    (gradient === true ||
      gradientFrom !== undefined ||
      gradientTo !== undefined ||
      background === undefined);
  const base = gradientFrom ?? "var(--stackdiorama-surface-2)";
  const highlight = gradientTo ?? "var(--stackdiorama-border)";
  const diameter = width ?? height ?? "1rem";
  const box: CSSProperties = {
    width: variant === "circle" ? diameter : (width ?? "100%"),
    height:
      variant === "circle"
        ? diameter
        : variant === "text"
          ? (height ?? "1em")
          : (height ?? "1rem"),
    borderRadius: radius ?? (variant === "circle" ? "50%" : "0.5rem"),
    background: safeBackground(shimmering
      ? safeGradient(`linear-gradient(100deg, ${base} 40%, ${highlight} 50%, ${base} 60%)`)
      : (background ?? "var(--stackdiorama-surface-2)")),
    ...(shimmering ? { backgroundSize: "200% 100%" } : null),
    ...attributes?.style,
  };
  if (radius !== undefined) box.borderRadius = radius;
  if (color !== undefined) box.color = optionalColor(color);
  const resolved = customStyle(box, {}, style);
  if (
    (style?.background !== undefined ||
      style?.backgroundColor !== undefined ||
      style?.backgroundImage !== undefined ||
      attributes?.style?.backgroundColor !== undefined ||
      attributes?.style?.backgroundImage !== undefined) &&
    style?.background === undefined &&
    attributes?.style?.background === undefined
  ) {
    // An explicit background longhand must not stay covered by the
    // shimmer shorthand painted above.
    delete resolved.background;
    delete resolved.backgroundSize;
  }
  if (
    (style?.background !== undefined ||
      attributes?.style?.background !== undefined) &&
    style?.backgroundSize === undefined &&
    attributes?.style?.backgroundSize === undefined
  ) {
    delete resolved.backgroundSize;
  }
  const animate =
    shimmering &&
    resolved.background !== undefined &&
    style?.background === undefined &&
    attributes?.style?.background === undefined;
  return (
    <span
      {...attributes}
      {...props}
      onClick={handleClick}
      className={`stackdiorama-skeleton block box-border overflow-hidden ${animate ? "[animation:stackdiorama-shimmer_1.3s_infinite]" : ""} stackdiorama-skeleton--${variant} ${attributes?.className ?? ""} ${className}`.trim()}
      style={resolved}
      aria-hidden={props["aria-hidden"] ?? attributes?.["aria-hidden"] ?? true}
    >
      {children}
    </span>
  );
}

export default Skeleton;
