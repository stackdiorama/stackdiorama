import {
  useEffect,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { customStyle, optionalColor, safeBackground, safeGradient, safePaint } from "./customize";

export type PreloaderVariant = "original" | "mono";

export interface PreloaderProps extends HTMLAttributes<HTMLDivElement> {
  /** Show the preloader. Turning it off fades the overlay out, then removes it. */
  loading?: boolean;
  /** Accessible name and, when `showLabel` is set, the visible caption. */
  label?: string;
  /** Show the label under the mark. */
  showLabel?: boolean;
  /** Mark size, in px when a number. Defaults to 72. */
  size?: number | string;
  /** Seconds for one stacking direction. Defaults to 1.6. */
  duration?: number;
  /** Freeze the stacking animation on the settled mark. */
  paused?: boolean;
  /** "original" paints the brand colors; "mono" uses the text color. */
  variant?: PreloaderVariant;
  /** Layer colors, bottom layer first: gold, orange, coral, inner orange. */
  layerColors?: [string?, string?, string?, string?];
  /** Cover the viewport. Turn off to fill the nearest positioned parent. */
  fullscreen?: boolean;
  /** Custom node in place of the Stackdio mark. */
  icon?: ReactNode;
  /** Caption and mono mark color. */
  color?: string;
  /** Overlay background. Defaults to the page background token. */
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  gradientVia?: string;
  gradientAngle?: number;
  radius?: number | string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  attributes?: HTMLAttributes<HTMLDivElement> &
    Record<`data-${string}`, string | number | boolean | undefined>;
}

/* The original Stackdio geometric mark, one path per layer. The layers
   stack in from alternating sides, bottom layer first, hold as the
   finished logo, then reverse. Geometry is the approved
   brandmark artwork and is never redrawn. */
const LAYERS = [
  {
    fill: "#ffc145",
    opacity: 0.45,
    offset: "110px",
    d: "m711 565-86-49-87 49 36 25-219 126-218-124 33-23-88-50-80 42-2 66 355 200 355-201Z",
  },
  {
    fill: "#ff8a47",
    opacity: 0.7,
    offset: "-110px",
    d: "m711 386-89-50-89 51 46 28-226 128-222-127 44-28-88-50-86 48-1 63 78 50 276 154 356-204Z",
  },
  {
    fill: "#ff5a5f",
    opacity: 1,
    offset: "-150px",
    d: "M360 0 162 110l-1 57 52 29 146-82 207 122-211 123L49 180 0 208l2 60 351 201 358-205v-60Z",
  },
  {
    fill: "#ff8a47",
    opacity: 0.7,
    offset: "-70px",
    d: "m214 256 88 52 54-29 54 29 90-51-142-82Z",
  },
] as const;

export function Preloader({
  loading = true,
  label = "Loading",
  showLabel = false,
  size: sizeProp = 72,
  duration = 1.6,
  paused = false,
  variant = "original",
  layerColors,
  fullscreen = true,
  icon,
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  gradientVia,
  gradientAngle,
  radius,
  children,
  className = "",
  style,
  attributes,
  ...props
}: PreloaderProps) {
  const [mounted, setMounted] = useState(loading);
  useEffect(() => {
    if (loading) {
      setMounted(true);
      return;
    }
    const timer = setTimeout(() => setMounted(false), 320);
    return () => clearTimeout(timer);
  }, [loading]);
  if (!mounted && !loading) return null;

  const size =
    typeof sizeProp === "number"
      ? Number.isFinite(sizeProp) && sizeProp > 0
        ? `${sizeProp / 16}rem`
        : "4.5rem"
      : sizeProp?.trim()
        ? sizeProp
        : "4.5rem";
  const cycle =
    Number.isFinite(duration) && duration > 0 ? duration : 1.6;
  const mono = variant === "mono";

  const base: CSSProperties = {
    position: fullscreen ? "fixed" : "absolute",
    inset: 0,
    zIndex: 9999,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "1rem",
    background: safeBackground(background ?? "var(--stackdiorama-bg)"),
    color: optionalColor(color ?? "var(--stackdiorama-text)"),
    opacity: loading ? 1 : 0,
    pointerEvents: loading ? "auto" : "none",
    transition: "opacity 0.3s ease",
  };
  const resolved = customStyle(
    { ...base, ...attributes?.style },
    {
      color: optionalColor(color),
      background: safeBackground(background),
      gradient,
      gradientFrom,
      gradientTo,
      radius: typeof radius === "number" ? `${radius / 16}rem` : radius,
    },
    style,
  );
  if (gradient && style?.background === undefined) {
    const angle =
      gradientAngle !== undefined && Number.isFinite(gradientAngle)
        ? gradientAngle
        : 135;
    const stops = [
      gradientFrom || "var(--stackdiorama-coral, #ff5a5f)",
      gradientVia,
      gradientTo || "var(--stackdiorama-orange, #ff8a47)",
    ].filter(Boolean);
    resolved.background = safeGradient(`linear-gradient(${angle}deg, ${stops.join(", ")})`);
  }
  /* customStyle paints the gradient only when asked; the overlay keeps
     its solid page background otherwise so first paint never flashes. */
  if (!gradient && background === undefined && style?.background === undefined) {
    resolved.background = "var(--stackdiorama-bg)";
  }
  resolved.opacity = style?.opacity ?? (loading ? 1 : 0);
  resolved.pointerEvents = loading ? "auto" : "none";

  return (
    <div
      {...attributes}
      {...props}
      className={`stackdiorama-preloader ${attributes?.className ?? ""} ${className}`.trim()}
      style={resolved}
      role={props.role ?? attributes?.role ?? "status"}
      aria-label={props["aria-label"] ?? attributes?.["aria-label"] ?? label}
      aria-hidden={loading ? undefined : true}
      data-loading={loading || undefined}
    >
      {icon ?? (
        <svg
          className="stackdiorama-preloader__mark"
          viewBox="-58 0 828 828"
          width={size}
          height={size}
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          focusable="false"
        >
          {LAYERS.map((layer, index) => (
            <path
              key={layer.d}
              className="stackdiorama-preloader__layer"
              fill={safePaint(layerColors?.[index] ?? (mono ? "currentColor" : layer.fill))}
              fillOpacity={mono ? layer.opacity : undefined}
              d={layer.d}
              style={
                {
                  "--stackdiorama-preloader-offset": layer.offset,
                  animationDuration: `${cycle}s`,
                  animationDelay: `${Math.round(index * cycle * 0.14 * 1000) / 1000}s`,
                  animationPlayState: paused ? "paused" : undefined,
                } as CSSProperties
              }
            />
          ))}
        </svg>
      )}
      {showLabel && label ? (
        <span className="stackdiorama-preloader__label">{label}</span>
      ) : null}
      {children}
    </div>
  );
}

export default Preloader;
