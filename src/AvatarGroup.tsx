import { Children, useState } from "react";
import type { CSSProperties, HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode } from "react";
import { Avatar } from "./Avatar";
import { customStyle, remRadius, optionalColor, safeBackground } from "./customize";

export interface AvatarGroupPerson {
  name: string;
  src?: string;
  fallback?: string;
  background?: string;
  color?: string;
}

export interface AvatarGroupProps {
  people?: AvatarGroupPerson[];
  /** Alternative to people: Avatar elements, grouped with the same overlap. */
  children?: ReactNode;
  /** Maximum avatars shown before the +N overflow tile. */
  max?: number;
  size?: number;
  /** Overlap between neighbours, in pixels. */
  overlap?: number;
  radius?: number | string;
  /** Text color for avatar fallbacks and the overflow tile. A person's own color wins. */
  color?: string;
  /** Background for avatar fallbacks and the overflow tile. A person's own background wins. */
  background?: string;
  overflowTextColor?: string;
  ariaLabel?: string;
  /** Person is undefined when avatars come from children instead of people. */
  onAvatarClick?: (
    person: AvatarGroupPerson | undefined,
    index: number,
    event: MouseEvent<HTMLElement>,
  ) => void;
  onOverflowClick?: (hiddenCount: number, event: MouseEvent<HTMLButtonElement>) => void;
  renderOverflow?: (hiddenCount: number) => ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  className?: string;
  style?: CSSProperties;
  /** Gradient on the avatar fallbacks and overflow tile; false keeps the solid background. */
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

export function AvatarGroup({
  people,
  children,
  max = 5,
  size,
  overlap = 10,
  radius,
  color,
  background,
  overflowTextColor,
  ariaLabel,
  onAvatarClick,
  onOverflowClick,
  renderOverflow,
  attributes,
  className = "",
  style, gradient, gradientFrom, gradientTo,
}: AvatarGroupProps) {
  const { className: attributesClassName, style: attributesStyle, ...restAttributes } = attributes ?? {};
  const childList = Children.toArray(children);
  const total = people ? people.length : childList.length;
  const limit = Math.max(1, max);
  const [expanded, setExpanded] = useState(false);
  const visibleCount = expanded ? total : total > limit ? Math.max(1, limit - 1) : total;
  const hiddenCount = total - visibleCount;
  const names = people?.map((person) => person.name).join(", ");
  const label = ariaLabel ?? restAttributes["aria-label"] ?? (names ? `Group: ${names}` : `Group of ${total} people`);
  const hiddenNames = people ? people.slice(visibleCount).map((person) => person.name).join(", ") : undefined;
  // Avatar keeps a gradient string passed as background, so drop it when the gradient is off.
  const solidBackground =
    gradient === false && background?.includes("linear-gradient") ? undefined : background;

  function itemStyle(index: number): CSSProperties {
    return {
      marginLeft: index === 0 ? 0 : `${-Math.max(0, overlap) / 16}rem`,
      zIndex: visibleCount - index,
      borderRadius: remRadius(radius),
    };
  }

  const dimension = size ?? "2.625rem";
  const overflowStyle = customStyle(
    {
      width: dimension,
      height: dimension,
      minWidth: dimension,
      minHeight: dimension,
      marginLeft: visibleCount > 0 ? `${-Math.max(0, overlap) / 16}rem` : 0,
      zIndex: 0,
      border: "0.125rem solid var(--stackdiorama-surface, #fff)",
      boxSizing: "border-box",
      fontWeight: 800,
      fontSize: size === undefined ? "0.875rem" : `${Math.round(size / 3) / 16}rem`,
    },
    {
      color: optionalColor(overflowTextColor ?? color ?? "#fff"),
      background: safeBackground(solidBackground ?? "var(--stackdiorama-slate, #282D35)"),
      gradient,
      gradientFrom,
      gradientTo,
      radius,
    },
    undefined,
  );

  return (
    <div
      {...restAttributes}
      className={`stackdiorama-avatar-group inline-flex items-center [font-family:var(--stackdiorama-font)] ${attributesClassName ?? ""} ${className}`.trim()}
      style={customStyle({ color: optionalColor(color), borderRadius: remRadius(radius), ...attributesStyle }, {}, style)}
      role={restAttributes.role ?? "group"}
      aria-label={label}
    >
      {people
        ? people.slice(0, visibleCount).map((person, index) => (
            <span
              key={`${person.name}-${index}`}
              className="stackdiorama-avatar-group__item inline-flex flex-none"
              style={itemStyle(index)}
              title={person.name}
            >
              <Avatar
                src={person.src}
                alt={person.name}
                size={size}
                fallback={person.fallback}
                radius={radius}
                background={person.background ?? solidBackground}
                color={person.color ?? color}
                gradient={person.background ? false : gradient}
                gradientFrom={gradientFrom}
                gradientTo={gradientTo}
                onClick={onAvatarClick ? (event) => onAvatarClick(person, index, event) : undefined}
              />
            </span>
          ))
        : childList.slice(0, visibleCount).map((child, index) => (
            <span
              key={index}
              className={`stackdiorama-avatar-group__item inline-flex flex-none${onAvatarClick ? " cursor-pointer" : ""}`}
              style={itemStyle(index)}
              role={onAvatarClick ? "button" : undefined}
              tabIndex={onAvatarClick ? 0 : undefined}
              onClick={onAvatarClick ? (event) => onAvatarClick(undefined, index, event) : undefined}
              onKeyDown={onAvatarClick ? (event: KeyboardEvent<HTMLElement>) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  event.currentTarget.click();
                }
              } : undefined}
            >
              {child}
            </span>
          ))}
      {hiddenCount > 0 || expanded ? (
        <button
          type="button"
          className="stackdiorama-avatar-group__overflow inline-flex items-center justify-center rounded-full flex-none cursor-pointer"
          style={overflowStyle}
          aria-expanded={expanded}
          onClick={(event) => {
            if (!expanded) onOverflowClick?.(hiddenCount, event);
            setExpanded(!expanded);
          }}
          aria-label={expanded ? "Show fewer people" : `Show ${hiddenCount} more people`}
          title={hiddenNames}
        >
          {expanded ? "\u2212" : renderOverflow ? renderOverflow(hiddenCount) : `+${hiddenCount}`}
        </button>
      ) : null}
    </div>
  );
}

/** Space name for AvatarGroup. */
export const AvatarStack = AvatarGroup;
export type AvatarStackProps = AvatarGroupProps;

export default AvatarGroup;
