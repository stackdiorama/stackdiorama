import { useEffect, useState } from "react";
import type { CSSProperties, HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode, SyntheticEvent } from "react";
import { customStyle, optionalColor, safeBackground, safeGradient } from "./customize";

export interface AvatarProps {
  src?: string;
  alt: string;
  size?: number;
  fallback?: string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  /** Image element events; only fired when src is set. */
  onLoad?: (event: SyntheticEvent<HTMLImageElement>) => void;
  onError?: (event: SyntheticEvent<HTMLImageElement>) => void;
  /** Image loading mode; defaults to "lazy". */
  loading?: "lazy" | "eager";
  /** Corner radius. Defaults to a circle, matching the Space avatar. */
  radius?: number | string;
  background?: string;
  color?: string;
  /** Fallback content shown when no src is set. Takes precedence over initials. */
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> &
    Record<`data-${string}`, string | number | boolean | undefined>;
  className?: string;
  style?: CSSProperties;
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  gradientAngle?: number;
}

export function initialsFromName(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => {
      const segmenter = (Intl as { Segmenter?: typeof Intl.Segmenter }).Segmenter;
      const first = segmenter
        ? new segmenter(undefined, { granularity: "grapheme" }).segment(part)[Symbol.iterator]().next().value?.segment
        : Array.from(part)[0];
      return first?.toUpperCase() ?? "";
    })
    .join("");
}

export function Avatar({
  src,
  alt,
  size,
  fallback,
  onClick,
  onLoad,
  onError,
  loading = "lazy",
  radius,
  background,
  color,
  children,
  attributes,
  className = "",
  style,
  gradient,
  gradientFrom = "#ff5a5f",
  gradientVia,
  gradientTo = "#ff8a47",
  gradientAngle = 135,
}: AvatarProps) {
  // Space .avatar: 2.625rem circle, white 800 initials at size/3,
  // surface border, coral fallback background. An explicit numeric
  // size stays in px; only the internal default is rem.
  const dimension = size ?? "2.625rem";
  const box: CSSProperties = {
    width: dimension,
    height: dimension,
    minWidth: dimension,
    minHeight: dimension,
    flex: "none",
    fontSize: size === undefined ? "0.875rem" : `${Math.round(size / 3) / 16}rem`,
    fontWeight: 800,
    aspectRatio: "1 / 1",
    border: "0.125rem solid var(--stackdiorama-surface, #fff)",
    boxSizing: "border-box",
  };
  const handleClick = attributes?.onClick || onClick
    ? (event: MouseEvent<HTMLElement>) => { attributes?.onClick?.(event); onClick?.(event); }
    : undefined;
  const [imageFailed, setImageFailed] = useState(false);
  useEffect(() => { setImageFailed(false); }, [src]);
  const handleLoad = (event: SyntheticEvent<HTMLImageElement>) => {
    attributes?.onLoad?.(event); onLoad?.(event);
  };
  const handleError = (event: SyntheticEvent<HTMLImageElement>) => {
    // A broken image falls back to initials instead of alt text.
    setImageFailed(true);
    attributes?.onError?.(event); onError?.(event);
  };
  const solidBackground =
    gradient === false && background?.includes("linear-gradient")
      ? undefined
      : background;
  const resolved = customStyle(
    { ...box, ...attributes?.style },
    { color: optionalColor(color), background: safeBackground(solidBackground), radius },
    undefined,
  );
  if (
    gradient &&
    style?.background === undefined &&
    style?.backgroundColor === undefined &&
    style?.backgroundImage === undefined
  ) {
    resolved.background = safeGradient(`linear-gradient(${gradientAngle}deg, ${gradientFrom}${gradientVia ? `, ${gradientVia}` : ""}, ${gradientTo})`);
  }
  const finalStyle: CSSProperties = { ...resolved, ...style };
  const classes =
    `stackdiorama-avatar inline-flex items-center justify-center rounded-full object-cover overflow-hidden flex-none [background:var(--stackdiorama-coral,#ff5a5f)] text-white [font-family:var(--stackdiorama-font)]${handleClick ? " cursor-pointer" : ""} ${attributes?.className ?? ""} ${className}`.trim();

  if (src && !imageFailed) {
    return (
      <img
        {...attributes}
        className={classes}
        src={src}
        alt={alt}
        style={finalStyle}
        loading={loading}
        role={attributes?.role ?? (handleClick ? "button" : undefined)}
        tabIndex={attributes?.tabIndex ?? (handleClick ? 0 : undefined)}
        onClick={handleClick}
        onKeyDown={(event: KeyboardEvent<HTMLImageElement>) => {
          attributes?.onKeyDown?.(event);
          if (handleClick && !event.defaultPrevented && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            event.currentTarget.click();
          }
        }}
        onLoad={handleLoad}
        onError={handleError}
      />
    );
  }
  return (
    <span
      {...attributes}
      className={classes}
      style={finalStyle}
      role={attributes?.role ?? (handleClick ? "button" : "img")}
      aria-label={attributes?.["aria-label"] ?? alt}
      tabIndex={attributes?.tabIndex ?? (handleClick ? 0 : undefined)}
      onClick={handleClick}
      onKeyDown={(event: KeyboardEvent<HTMLElement>) => {
        attributes?.onKeyDown?.(event);
        if (handleClick && !event.defaultPrevented && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          event.currentTarget.click();
        }
      }}
    >
      {children ?? fallback ?? initialsFromName(alt)}
    </span>
  );
}

export default Avatar;
