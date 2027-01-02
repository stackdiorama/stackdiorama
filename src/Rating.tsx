import { useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, KeyboardEvent, ReactNode } from "react";
import { StarIcon } from "./Icons/StarIcon";
import { customStyle, optionalColor, safeBackground, safeStyleValue } from "./customize";

export interface RatingProps {
  /** Selected value, an integer from 0 (no rating) to `max`. Out-of-range and fractional values are clamped and rounded. */
  value?: number;
  defaultValue?: number;
  max?: number;
  onChange?: (value: number) => void;
  /** Alias of onChange; both fire when both are set. */
  onValueChange?: (value: number) => void;
  /** Hover preview value, or 0 when the pointer leaves the group. */
  onHoverChange?: (value: number) => void;
  label?: string;
  readOnly?: boolean;
  disabled?: boolean;
  /** Icon size in pixels: 16, 20, or 24 are the standard sizes. */
  size?: number;
  color?: string;
  emptyColor?: string;
  icon?: ReactNode;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
}
export function Rating({
  value, defaultValue = 0, max = 5, onChange, onValueChange, onHoverChange, label = "Rating",
  readOnly = false, disabled = false, size = 28, color, emptyColor, icon, className = "", style, children, attributes, background, gradient, gradientFrom, gradientTo, radius,
}: RatingProps) {
  const stars = Number.isFinite(max) ? Math.max(1, Math.floor(max)) : 5;
  const normalize = (input: number) =>
    Number.isNaN(input) ? 0 : Math.min(stars, Math.max(0, Math.round(input)));
  const [inner, setInner] = useState(() => normalize(defaultValue));
  const [hover, setHover] = useState(0);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const current = normalize(value ?? inner);
  const interactive = !disabled && !readOnly;
  const iconSize = Number.isFinite(size) && size > 0 ? size : 28;
  const box = iconSize + 12;
  const display = interactive && hover ? hover : current;
  const {
    onMouseLeave: attributesMouseLeave,
    className: attributesClassName,
    style: attributesStyle,
    "aria-label": attributesLabel,
    ...restAttributes
  } = attributes ?? {};

  const preview = (next: number) => {
    if (next === hover) return;
    setHover(next);
    onHoverChange?.(next);
  };
  const select = (star: number) => {
    if (!interactive) return;
    if (value === undefined) setInner(star);
    onChange?.(star);
    onValueChange?.(star);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, star: number) => {
    if (!interactive) return;
    let next: number;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = star === stars ? 1 : star + 1;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        next = star === 1 ? stars : star - 1;
        break;
      case "Home":
        next = 1;
        break;
      case "End":
        next = stars;
        break;
      default:
        return;
    }
    event.preventDefault();
    preview(0);
    select(next);
    buttons.current[next - 1]?.focus();
  };

  return (
    <div {...restAttributes} className={`stackdiorama-rating inline-flex gap-[0.125rem] [font-family:var(--stackdiorama-font)] ${attributesClassName ?? ""} ${className}`.trim()} role="radiogroup"
      aria-label={attributesLabel ?? label}
      aria-readonly={readOnly || undefined}
      aria-disabled={disabled || undefined}
      onMouseLeave={(event) => { preview(0); attributesMouseLeave?.(event); }}
      style={customStyle({ color: optionalColor(color), fontSize: `${iconSize / 16}rem`, ...attributesStyle, ...style }, { background: safeBackground(background), gradient, gradientFrom, gradientTo, radius }, style)}>
      {Array.from({ length: stars }, (_, index) => index + 1).map((star) => (
        <button key={star} ref={(node) => { buttons.current[star - 1] = node; }} type="button" role="radio" aria-checked={star === current}
          aria-label={`${star} of ${stars}`} disabled={disabled}
          tabIndex={interactive && star === (current || 1) ? 0 : -1}
          className={`stackdiorama-rating__star border-none bg-transparent focus-visible:[outline:0.1875rem_solid_rgba(255,138,71,0.55)] focus-visible:[outline-offset:0.125rem]${star <= display ? " is-filled" : ""}`}
          style={{
            width: `${box / 16}rem`, height: `${box / 16}rem`,
            minWidth: `${box / 16}rem`, minHeight: `${box / 16}rem`,
            flex: "none", padding: "0.375rem",
            // The stylesheet sizes the icon at 1em, so the button font size
            // is what makes the size prop take effect.
            fontSize: `${iconSize / 16}rem`, lineHeight: 1,
            cursor: safeStyleValue(readOnly ? "default" : undefined),
            color: optionalColor(star <= display
              ? color ?? "var(--stackdiorama-gold, #ffc145)"
              : emptyColor ?? "var(--stackdiorama-border-2, #d3d8e0)"),
          }}
          onMouseEnter={() => { if (interactive) preview(star); }}
          onFocus={() => { if (interactive) preview(star); }}
          onBlur={() => preview(0)}
          onKeyDown={(event) => onKeyDown(event, star)}
          onClick={() => select(star)}>
          {icon ?? <StarIcon size={`${iconSize / 16}rem`} fill="currentColor" stroke="none" />}
        </button>
      ))}
      {children}
    </div>
  );
}

/** Space name for Rating. */
export const RatingStars = Rating;
export type RatingStarsProps = RatingProps;

export default Rating;
