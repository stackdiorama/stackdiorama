import {
  cloneElement,
  isValidElement,
  type CSSProperties,
  type HTMLAttributes,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from "react";
import { customStyle, optionalColor, safeBackground, safeGradient, safeStyleValue } from "./customize";
import { BufferingIcon } from "./Icons/BufferingIcon";
import { DotsBounceIcon } from "./Icons/DotsBounceIcon";
import { DualRingIcon } from "./Icons/DualRingIcon";
import { ProgressSpinnerIcon } from "./Icons/ProgressSpinnerIcon";
import { SkeletonIcon } from "./Icons/SkeletonIcon";
import { WaveIcon } from "./Icons/WaveIcon";

/**
 * Generic icon wrapper plus the animated loading icon set.
 *
 * This module is subpath-only (`@stackdio/stackdiorama/Icon`); it is not
 * re-exported from the main entry, so importing it never pulls the whole
 * icon set into a bundle. `Icon` sizes and colors any icon node (for
 * example a per-file icon from `@stackdio/stackdiorama/Icons/PlayIcon`)
 * on a square 1:1 box. `LoadingIcon` renders the animated loading
 * variants used for progress, buffering, and other waiting states; every
 * variant is drawn in `currentColor` on a square box.
 *
 * Both components accept the shared customization props (`color`,
 * `background`, `gradient` with `gradientFrom`/`gradientVia`/
 * `gradientTo`/`gradientAngle`, and `radius`), `className`, `style`
 * (which always wins), every standard span attribute and event handler
 * (`onClick`, `onMouseEnter`, `title`, `id`, `tabIndex`, and so on) as
 * top-level props, plus an `attributes` object for `data-*` and other
 * custom attributes. Top-level props win over `attributes`.
 */

/** Brand artwork mode forwarded to a child icon that supports it. */
export type IconVariant = "mono" | "original";

type CustomAttributes = HTMLAttributes<HTMLElement> &
  Record<`data-${string}`, string | number | boolean | undefined>;

interface GradientOptions {
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  gradientAngle?: number;
  radius?: number | string;
}

/**
 * Resolve the shared customization props through `customStyle`, adding
 * the optional middle gradient stop and angle that `customStyle` does
 * not cover. An explicit `style` prop still wins over everything.
 */
/** Compose same-name handlers from `attributes` and top-level props. */
function mergeSpanProps(
  attributes: CustomAttributes | undefined,
  props: HTMLAttributes<HTMLSpanElement>,
): HTMLAttributes<HTMLSpanElement> {
  const merged: Record<string, unknown> = { ...attributes, ...props };
  for (const key of Object.keys(attributes ?? {})) {
    const fromAttributes = (attributes as Record<string, unknown>)[key];
    const fromProps = (props as Record<string, unknown>)[key];
    if (typeof fromAttributes === "function" && typeof fromProps === "function") {
      merged[key] = (event: unknown) => {
        (fromAttributes as (e: unknown) => void)(event);
        (fromProps as (e: unknown) => void)(event);
      };
    }
  }
  delete merged.className;
  delete merged.style;
  return merged as HTMLAttributes<HTMLSpanElement>;
}

function resolveStyle(
  existing: CSSProperties | undefined,
  options: GradientOptions,
  style?: CSSProperties,
): CSSProperties {
  const solidBackground =
    options.gradient === false &&
    typeof options.background === "string" &&
    options.background.includes("linear-gradient")
      ? undefined
      : options.background;
  const baseExisting: CSSProperties = { ...existing };
  if (options.gradient === false && solidBackground === undefined) {
    if (
      typeof baseExisting.background === "string" &&
      baseExisting.background.includes("linear-gradient")
    ) {
      delete baseExisting.background;
    }
    if (
      typeof baseExisting.backgroundImage === "string" &&
      baseExisting.backgroundImage.includes("linear-gradient")
    ) {
      delete baseExisting.backgroundImage;
    }
  }
  const base = customStyle(baseExisting, {
    color: optionalColor(options.color),
    background: safeBackground(solidBackground),
    gradient: options.gradient,
    gradientFrom: options.gradientFrom,
    gradientTo: options.gradientTo,
    radius: options.radius,
  });
  if (
    options.gradient &&
    (options.gradientVia !== undefined || options.gradientAngle !== undefined) &&
    style?.background === undefined &&
    style?.backgroundColor === undefined &&
    style?.backgroundImage === undefined
  ) {
    const angle =
      options.gradientAngle !== undefined &&
      Number.isFinite(options.gradientAngle)
        ? options.gradientAngle
        : 135;
    const via = options.gradientVia ? `, ${options.gradientVia} 55%` : "";
    base.background =
      safeGradient(`linear-gradient(${angle}deg, ` +
      `${options.gradientFrom ?? "var(--stackdiorama-coral, #ff5a5f)"}${via}, ` +
      `${options.gradientTo ?? "var(--stackdiorama-orange, #ff8a47)"})`);
  }
  const explicit = Object.fromEntries(
    Object.entries(style ?? {}).filter(([, value]) => value !== undefined),
  ) as CSSProperties;
  const merged: CSSProperties = { ...base, ...explicit };
  if (
    explicit.background === undefined &&
    (explicit.backgroundColor !== undefined ||
      explicit.backgroundImage !== undefined) &&
    typeof merged.background === "string" &&
    merged.background.includes("linear-gradient")
  ) {
    // The gradient shorthand would cover the explicit longhand.
    delete merged.background;
  }
  return merged;
}

/**
 * Resolve a square box: `size` sets both sides, a lone `width` or
 * `height` mirrors to the other side, and only an explicit pair of
 * differing `width` and `height` produces a non-square box.
 */
function squareBox(
  size: number | string | undefined,
  width: number | string | undefined,
  height: number | string | undefined,
  fallback: number,
): { width: number | string; height: number | string } {
  const valid = (value: number | string | undefined) =>
    typeof value === "number" && (!Number.isFinite(value) || value <= 0)
      ? undefined
      : value;
  const safeSize = valid(size);
  const safeWidth = valid(width);
  const safeHeight = valid(height);
  return {
    width: safeWidth ?? safeHeight ?? safeSize ?? fallback,
    height: safeHeight ?? safeWidth ?? safeSize ?? fallback,
  };
}

export interface IconProps extends HTMLAttributes<HTMLSpanElement> {
  /** Icon node to render, for example `<PlayIcon />` or a custom SVG. */
  children?: ReactNode;
  /** Width and height of the square icon box, in pixels or CSS units. */
  size?: number | string;
  /** Box width; mirrors to the height unless `height` is also set. */
  width?: number | string;
  /** Box height; mirrors to the width unless `width` is also set. */
  height?: number | string;
  /**
   * Accessible label. Without a label, `aria-label`, or `title`, the
   * icon is decorative and hidden from assistive technology.
   */
  label?: string;
  /**
   * Brand artwork mode forwarded to a single-element child icon that
   * accepts a `variant` prop (the per-file brand icons). Only pass it
   * when the child supports it.
   */
  variant?: IconVariant;
  /**
   * Stroke width forwarded to a single-element child icon or SVG.
   * Only pass it when the child accepts a `strokeWidth` prop.
   */
  strokeWidth?: number | string;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  gradientAngle?: number;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  /** Custom attributes, including `data-*`; top-level props win. */
  attributes?: CustomAttributes;
  ref?: Ref<HTMLSpanElement>;
}

export function Icon({
  children,
  size,
  width,
  height,
  label,
  variant,
  strokeWidth,
  color,
  background,
  gradient,
  gradientFrom,
  gradientVia,
  gradientTo,
  gradientAngle,
  radius,
  className = "",
  style,
  attributes,
  ref,
  title,
  role,
  onClick,
  "aria-label": ariaLabel,
  "aria-hidden": ariaHidden,
  ...props
}: IconProps) {
  const box = squareBox(size, width, height, 20);
  const accessibleLabel = label ?? ariaLabel ?? attributes?.["aria-label"];
  const accessibleTitle = title ?? attributes?.title;
  const decorative =
    !accessibleLabel && !accessibleTitle && ariaHidden === undefined &&
    attributes?.["aria-hidden"] === undefined;
  // Forward variant/strokeWidth only when explicitly requested, so a
  // plain child never receives props it does not understand.
  const content =
    (variant !== undefined || strokeWidth !== undefined) &&
    isValidElement(children)
      ? cloneElement(children as ReactElement<Record<string, unknown>>, {
          ...(variant !== undefined ? { variant } : {}),
          ...(strokeWidth !== undefined ? { strokeWidth } : {}),
        })
      : children;
  return (
    <span
      {...mergeSpanProps(attributes, props)}
      ref={ref}
      title={accessibleTitle}
      role={role ?? attributes?.role ?? (accessibleLabel || accessibleTitle ? "img" : undefined)}
      aria-label={accessibleLabel}
      aria-hidden={ariaHidden ?? attributes?.["aria-hidden"] ?? (decorative || undefined)}
      onClick={onClick || attributes?.onClick ? (event) => { attributes?.onClick?.(event); onClick?.(event); } : undefined}
      className={`stackdiorama-icon inline-flex flex-none items-center justify-center [&>svg]:block [&>svg]:h-full [&>svg]:w-full [&>img]:h-full [&>img]:w-full [&>img]:object-contain ${radius !== undefined ? "overflow-hidden" : ""} ${onClick || attributes?.onClick ? "cursor-pointer" : ""} ${attributes?.className ?? ""} ${className}`.trim()}
      style={resolveStyle(
        {
          width: box.width,
          height: box.height,
          aspectRatio: "1 / 1",
          color: optionalColor(color),
          ...attributes?.style,
        },
        {
          color: optionalColor(color),
          background: safeBackground(background),
          gradient,
          gradientFrom,
          gradientVia,
          gradientTo,
          gradientAngle,
          radius,
        },
        style,
      )}
    >
      {content}
    </span>
  );
}

/** The twelve animated loading icons from the Space set. */
export type LoadingIconVariant =
  | "spinner"
  | "ring"
  | "progress-spinner"
  | "dual-ring"
  | "dots"
  | "dots-bounce"
  | "bars"
  | "wave"
  | "pulse"
  | "orbit"
  | "skeleton"
  | "buffering";

export const loadingIconVariants: LoadingIconVariant[] = [
  "spinner",
  "ring",
  "progress-spinner",
  "dual-ring",
  "dots",
  "dots-bounce",
  "bars",
  "wave",
  "pulse",
  "orbit",
  "skeleton",
  "buffering",
];

export interface LoadingIconProps extends HTMLAttributes<HTMLSpanElement> {
  /** Animated variant to render. */
  variant?: LoadingIconVariant;
  /** Render every variant as a labeled set instead of a single icon. */
  set?: boolean;
  /** Width and height of the square icon box in pixels. */
  size?: number;
  /** Box width; mirrors to the height unless `height` is also set. */
  width?: number | string;
  /** Box height; mirrors to the width unless `width` is also set. */
  height?: number | string;
  /** Animation speed multiplier; 1 is the default pace. */
  speed?: number;
  /**
   * Stroke width of the `ring` arc and the `spinner` border, in
   * pixels. The filled variants (`dots`, `bars`, `pulse`, `orbit`)
   * have no stroke and ignore it.
   */
  strokeWidth?: number;
  /**
   * Accessible label for the loading state. Pass an empty string (with
   * no `aria-label` or `title`) for a purely decorative indicator.
   */
  label?: string;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  gradientAngle?: number;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  /** Screen-reader-only supplementary text rendered beside the glyph. */
  children?: ReactNode;
  /** Custom attributes, including `data-*`; top-level props win. */
  attributes?: CustomAttributes;
  ref?: Ref<HTMLSpanElement>;
}

function LoadingGlyph({
  variant,
  size,
  speed,
  strokeWidth,
}: {
  variant: LoadingIconVariant;
  size: number;
  speed: number;
  strokeWidth?: number;
}) {
  const pace = Number.isFinite(speed) && speed > 0 ? speed : 1;
  if (variant === "progress-spinner" || variant === "dual-ring" || variant === "buffering") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor"
        strokeWidth={strokeWidth ?? 2} strokeLinecap="round" aria-hidden="true">
        {variant === "progress-spinner" ? <circle cx="12" cy="12" r="8.5" opacity="0.18" /> : null}
        <circle cx="12" cy="12" r={variant === "buffering" ? 9 : 8.5}
          strokeDasharray={variant === "dual-ring" ? "20 34" : variant === "buffering" ? "42 15" : "38 16"}>
          <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12"
            dur={`${(variant === "buffering" ? 0.85 : variant === "dual-ring" ? 0.9 : 1.1) / pace}s`} repeatCount="indefinite" />
        </circle>
        {variant === "dual-ring" ? (
          <circle cx="12" cy="12" r="4.8" strokeDasharray="11 20">
            <animateTransform attributeName="transform" type="rotate" from="360 12 12" to="0 12 12"
              dur={`${0.9 / pace}s`} repeatCount="indefinite" />
          </circle>
        ) : null}
        {variant === "progress-spinner" ? <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" /> : null}
        {variant === "buffering" ? <path d="M10 8.6v6.8l5.6-3.4Z" fill="currentColor" stroke="none" /> : null}
      </svg>
    );
  }
  if (variant === "dots-bounce" || variant === "wave") {
    const points = variant === "wave" ? [4, 8, 12, 16, 20] : [5, 12, 19];
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
        {points.map((cx, index) => (
          <circle key={cx} cx={cx} cy="13" r={variant === "wave" ? 1.9 : 2.2}>
            <animate attributeName="cy" values={variant === "wave" ? "14;10;14" : "13;8.5;13"}
              dur={`${(variant === "wave" ? 1.1 : 0.9) / pace}s`} begin={`${(index * (variant === "wave" ? 0.12 : 0.13)) / pace}s`}
              repeatCount="indefinite" />
          </circle>
        ))}
      </svg>
    );
  }
  if (variant === "skeleton") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
        {[[5, 18], [10.6, 13], [16.2, 15.5]].map(([y, width], index) => (
          <rect key={y} x="3" y={y} width={width} height="3.4" rx="1.7" opacity="0.3">
            <animate attributeName="opacity" values=".16;.4;.16" dur={`${1.4 / pace}s`}
              begin={`${(index * 0.15) / pace}s`} repeatCount="indefinite" />
          </rect>
        ))}
      </svg>
    );
  }
  if (variant === "dots") {
    const dot = Math.max(3, Math.round(size / 5));
    return (
      <span className="flex items-center justify-center" style={{ gap: dot / 2 }}>
        {[0, 1, 2].map((index) => (
          <span
            key={index}
            className="block rounded-full bg-current"
            style={{
              width: dot,
              height: dot,
              animation: `stackdiorama-eq ${0.55 / pace}s ease-in-out ${(index * 0.14) / pace}s infinite alternate`,
            }}
          />
        ))}
      </span>
    );
  }
  if (variant === "bars") {
    const bar = Math.max(2, Math.round(size / 8));
    return (
      <span
        className="flex items-center justify-center"
        style={{ gap: bar, height: size }}
      >
        {[0.55, 0.9, 0.7, 1].map((level, index) => (
          <span
            key={index}
            className="block rounded-full bg-current"
            style={{
              width: bar,
              height: `${level * 100}%`,
              animation: `stackdiorama-eq ${0.65 / pace}s ease-in-out ${(index * 0.11) / pace}s infinite alternate`,
            }}
          />
        ))}
      </span>
    );
  }
  if (variant === "pulse") {
    const dot = Math.max(6, Math.round(size / 2.4));
    return (
      <span
        className="block rounded-full bg-current"
        style={{
          width: dot,
          height: dot,
          animation: `stackdiorama-pulse ${1.4 / pace}s ease infinite`,
        }}
      />
    );
  }
  if (variant === "ring") {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth ?? 2.4}
        strokeLinecap="round"
        aria-hidden="true"
        style={{ animation: `stackdiorama-spin ${0.9 / pace}s linear infinite` }}
      >
        <circle cx="12" cy="12" r="9" opacity="0.22" />
        <path d="M21 12a9 9 0 0 0-9-9" />
      </svg>
    );
  }
  if (variant === "orbit") {
    const dot = Math.max(3, Math.round(size / 5));
    return (
      <span
        className="relative block"
        style={
          {
            width: size,
            height: size,
            "--stackdiorama-orbit-radius": `${Math.max(4, size / 2 - dot / 2)}px`,
          } as CSSProperties
        }
      >
        <span
          className="absolute left-1/2 top-1/2 block -translate-x-1/2 -translate-y-1/2 rounded-full bg-current opacity-35"
          style={{ width: dot, height: dot }}
        />
        <span
          className="absolute left-1/2 top-1/2 block rounded-full bg-current"
          style={{
            width: dot,
            height: dot,
            marginLeft: -dot / 2,
            marginTop: -dot / 2,
            animation: `stackdiorama-orbit ${1.6 / pace}s linear infinite`,
          }}
        />
      </span>
    );
  }
  // The remaining Space glyphs are the per-file animated icons, drawn
  // in currentColor on the same square box.
  const perFile = {
    "progress-spinner": ProgressSpinnerIcon,
    "dual-ring": DualRingIcon,
    "dots-bounce": DotsBounceIcon,
    wave: WaveIcon,
    skeleton: SkeletonIcon,
    buffering: BufferingIcon,
  }[variant as string];
  if (perFile) {
    const Glyph = perFile;
    return <Glyph size={size} strokeWidth={strokeWidth} />;
  }
  return (
    <span
      className="block rounded-full"
      style={{
        width: size,
        height: size,
        border: safeStyleValue(`${strokeWidth ?? Math.max(2, Math.round(size / 9))}px solid currentColor`),
        borderTopColor: "transparent",
        animation: `stackdiorama-spin ${0.7 / pace}s linear infinite`,
      }}
    />
  );
}

export function LoadingIcon({
  variant = "spinner",
  set = false,
  size,
  width,
  height,
  speed = 1,
  strokeWidth,
  label = "Loading",
  color,
  background,
  gradient,
  gradientFrom,
  gradientVia,
  gradientTo,
  gradientAngle,
  radius,
  className = "",
  style,
  children,
  attributes,
  ref,
  title,
  role,
  onClick,
  "aria-label": ariaLabel,
  "aria-hidden": ariaHidden,
  ...props
}: LoadingIconProps) {
  const box = squareBox(size, width, height, 20);
  // The glyph is drawn in pixels: an explicit size wins, then the
  // smaller numeric box side, then the 20px default.
  const numericSides = [width, height].filter(
    (side): side is number =>
      typeof side === "number" && Number.isFinite(side) && side > 0,
  );
  const glyphSize =
    size !== undefined && Number.isFinite(size) && size > 0
      ? size
      : numericSides.length > 0
        ? Math.min(...numericSides)
        : 20;
  const accessibleLabel = ariaLabel ?? attributes?.["aria-label"] ?? label;
  const accessibleTitle = title ?? attributes?.title;
  const decorative =
    !accessibleLabel && !accessibleTitle && ariaHidden === undefined &&
    attributes?.["aria-hidden"] === undefined;
  const rootStyle = resolveStyle(
    { color: optionalColor(color), ...attributes?.style },
    {
      color: optionalColor(color),
      background: safeBackground(background),
      gradient,
      gradientFrom,
      gradientVia,
      gradientTo,
      gradientAngle,
      radius,
    },
    style,
  );
  const shared = {
    ...mergeSpanProps(attributes, props),
    ref,
    title: accessibleTitle,
    role: role ?? attributes?.role ?? (accessibleLabel || accessibleTitle ? "status" : undefined),
    "aria-label": accessibleLabel || undefined,
    "aria-hidden":
      ariaHidden ?? attributes?.["aria-hidden"] ?? (decorative || undefined),
    onClick: onClick || attributes?.onClick
      ? (event: MouseEvent<HTMLSpanElement>) => { attributes?.onClick?.(event); onClick?.(event); }
      : undefined,
  };
  if (set) {
    return (
      <span
        {...shared}
        className={`stackdiorama-loading-icon-set inline-flex flex-wrap items-start gap-[1rem] [color:var(--stackdiorama-coral)] motion-reduce:[&_*]:[animation:none] ${radius !== undefined ? "overflow-hidden" : ""} ${onClick || attributes?.onClick ? "cursor-pointer" : ""} ${attributes?.className ?? ""} ${className}`.trim()}
        style={rootStyle}
      >
        {loadingIconVariants.map((name) => (
          <span
            key={name}
            className="flex flex-col items-center gap-[0.375rem]"
            data-variant={name}
          >
            <span
              className="flex items-center justify-center"
              style={{ width: box.width, height: box.height }}
            >
              <LoadingGlyph
                variant={name}
                size={glyphSize}
                speed={speed}
                strokeWidth={strokeWidth}
              />
            </span>
            <span className="text-[11px] capitalize [color:var(--stackdiorama-muted)] [font-family:var(--stackdiorama-font-mono)]">
              {name}
            </span>
          </span>
        ))}
        {children}
      </span>
    );
  }
  return (
    <span
      {...shared}
      data-variant={variant}
      className={`stackdiorama-loading-icon inline-flex flex-none items-center justify-center [color:var(--stackdiorama-coral)] motion-reduce:[&_*]:[animation:none] ${radius !== undefined ? "overflow-hidden" : ""} ${onClick || attributes?.onClick ? "cursor-pointer" : ""} ${attributes?.className ?? ""} ${className}`.trim()}
      style={{
        width: box.width,
        height: box.height,
        aspectRatio: "1 / 1",
        ...rootStyle,
      }}
    >
      <LoadingGlyph
        variant={variant}
        size={glyphSize}
        speed={speed}
        strokeWidth={strokeWidth}
      />
      {children ? <span className="sr-only">{children}</span> : null}
    </span>
  );
}

export default Icon;
