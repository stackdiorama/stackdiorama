import type {
  CSSProperties,
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  MouseEventHandler,
  ReactNode,
  Ref,
} from "react";
import { customStyle, optionalColor, safeBackground, safeGradient, safeStyleValue } from "./customize";

const variantClasses: Record<string, string> = {
  filled:
    "[background:color-mix(in_srgb,var(--stackdiorama-coral)_8%,var(--stackdiorama-surface))] [border-color:transparent]",
  flat: "[border-color:transparent] [box-shadow:none]",
};

const sizeClasses: Record<string, string> = {
  sm: "p-[0.875rem]",
  md: "p-[1.25rem]",
  lg: "p-[1.75rem]",
};

const titleSizeClasses: Record<string, string> = {
  sm: "text-[0.875rem]",
  md: "text-[1rem]",
  lg: "text-[1.125rem]",
};

const elevationShadows: Record<string, string> = {
  none: "none",
  sm: "var(--stackdiorama-shadow)",
  md: "var(--stackdiorama-shadow-raised, 0 12px 32px -12px rgba(40, 45, 53, 0.28))",
  lg: "var(--stackdiorama-shadow-lg, 0 24px 48px -16px rgba(40, 45, 53, 0.28))",
};

export type CardVariant = "outlined" | "filled" | "flat";
export type CardSize = "sm" | "md" | "lg";
export type CardElevation = "none" | "sm" | "md" | "lg";

export interface CardProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: CardVariant;
  size?: CardSize;
  elevation?: CardElevation;
  /** Custom box-shadow; wins over `elevation`. */
  shadow?: string;
  padding?: number | string;
  radius?: number | string;
  background?: string;
  color?: string;
  borderColor?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  gradientAngle?: number;
  /** Custom icon node, shown before the title. */
  icon?: ReactNode;
  /** Title slot, shown in the header next to `icon`. */
  title?: ReactNode;
  /** Secondary line under the title. */
  subtitle?: ReactNode;
  /** Media slot rendered full-bleed at the top of the card. */
  media?: ReactNode;
  /** Footer slot rendered below the children. */
  footer?: ReactNode;
  children?: ReactNode;
  mediaClassName?: string;
  headerClassName?: string;
  iconClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  bodyClassName?: string;
  footerClassName?: string;
  /**
   * Makes the card focusable and keyboard-activatable with a visible
   * focus ring. Defaults to true when `onClick` is provided. A
   * non-interactive card is never focusable and shows no focus highlight.
   */
  interactive?: boolean;
  /** Blocks click, keyboard activation and hover callbacks. */
  disabled?: boolean;
  /** Visual lift on hover. Off unless enabled. */
  hoverable?: boolean;
  /** Fired when the pointer enters the card. */
  onHover?: MouseEventHandler<HTMLDivElement>;
  /** Fired with true on pointer enter and false on pointer leave. */
  onHoverChange?: (hovered: boolean) => void;
  ref?: Ref<HTMLDivElement>;
}

export function Card({
  variant = "outlined",
  size = "md",
  elevation,
  shadow,
  padding,
  radius,
  background,
  color,
  borderColor,
  gradient,
  gradientFrom,
  gradientVia,
  gradientTo,
  gradientAngle = 135,
  icon,
  title,
  subtitle,
  media,
  footer,
  children,
  mediaClassName = "",
  headerClassName = "",
  iconClassName = "",
  titleClassName = "",
  subtitleClassName = "",
  bodyClassName = "",
  footerClassName = "",
  interactive,
  disabled = false,
  hoverable,
  onHover,
  onHoverChange,
  onClick,
  onMouseEnter,
  onMouseLeave,
  onKeyDown,
  role,
  tabIndex,
  "aria-disabled": ariaDisabled,
  className = "",
  style,
  ref,
  ...props
}: CardProps) {
  const isInteractive = !disabled && (interactive ?? Boolean(onClick));
  const liftsOnHover = hoverable ?? false;
  const resolvedElevation =
    elevation ?? (variant === "flat" ? "none" : "sm");

  const hasSlot = (value: ReactNode) =>
    value !== undefined && value !== null && value !== false;
  const hasMedia = hasSlot(media);

  const baseStyle: CSSProperties = {};
  if (padding !== undefined && !hasMedia) baseStyle.padding = padding;
  if (shadow !== undefined) baseStyle.boxShadow = safeStyleValue(shadow);
  else if (elevation !== undefined || variant === "flat") {
    baseStyle.boxShadow = safeStyleValue(elevationShadows[resolvedElevation]);
  }
  if (borderColor !== undefined) baseStyle.borderColor = optionalColor(borderColor);

  // Pass `style` through customStyle so explicit style wins, undefined
  // style values do not wipe customization props, and an explicit
  // backgroundColor/backgroundImage is not covered by the gradient.
  const finalStyle = customStyle(
    baseStyle,
    { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius },
    style,
  );
  const angle = Number.isFinite(gradientAngle) ? gradientAngle : 135;
  if (
    gradient &&
    (gradientVia || angle !== 135) &&
    style?.background === undefined &&
    style?.backgroundColor === undefined &&
    style?.backgroundImage === undefined
  ) {
    finalStyle.background =
      safeGradient(`linear-gradient(${angle}deg, ${gradientFrom || "var(--stackdiorama-coral, #ff5a5f)"}` +
      `${gradientVia ? `, ${gradientVia}` : ""}, ${gradientTo || "var(--stackdiorama-orange, #ff8a47)"})`);
  }

  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    if (disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    onClick?.(event);
  };

  const handleMouseEnter = (event: MouseEvent<HTMLDivElement>) => {
    onMouseEnter?.(event);
    if (!disabled) {
      onHover?.(event);
      onHoverChange?.(true);
    }
  };

  const handleMouseLeave = (event: MouseEvent<HTMLDivElement>) => {
    onMouseLeave?.(event);
    // Disabled blocks hover callbacks: no unmatched hover:false for a
    // pointer that entered while disabled and never reported hover:true.
    if (!disabled) onHoverChange?.(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (
      isInteractive &&
      !event.defaultPrevented &&
      event.target === event.currentTarget &&
      (event.key === "Enter" || event.key === " ")
    ) {
      event.preventDefault();
      // Space activates once per press, like a native button; holding it
      // down must not fire repeated clicks.
      if (event.key === " " && event.repeat) return;
      event.currentTarget.click();
    }
  };

  const hasHeader = hasSlot(icon) || hasSlot(title) || hasSlot(subtitle);
  const content = (
    <>
      {hasHeader && (
        <div className={`flex items-start gap-[0.75rem] ${headerClassName}`.trim()}>
          {hasSlot(icon) && (
            <span
              aria-hidden="true"
              className={`inline-flex shrink-0 items-center justify-center ${iconClassName}`.trim()}
            >
              {icon}
            </span>
          )}
          {(hasSlot(title) || hasSlot(subtitle)) && (
            <div className="min-w-0">
              {hasSlot(title) && (
                <div
                  className={`${titleSizeClasses[size]} font-bold leading-[1.3] ${titleClassName}`.trim()}
                >
                  {title}
                </div>
              )}
              {hasSlot(subtitle) && (
                <div
                  className={`text-[0.8125rem] leading-[1.45] [color:var(--stackdiorama-muted,#68707d)] ${subtitleClassName}`.trim()}
                >
                  {subtitle}
                </div>
              )}
            </div>
          )}
        </div>
      )}
      {hasSlot(children) &&
        (hasHeader || hasSlot(footer) || bodyClassName ? (
          <div className={`${hasHeader ? "mt-[0.75rem] " : ""}${bodyClassName}`.trim()}>
            {children}
          </div>
        ) : (
          children
        ))}
      {hasSlot(footer) && (
        <div className={`mt-[1rem] ${footerClassName}`.trim()}>{footer}</div>
      )}
    </>
  );

  return (
    <div
      {...props}
      ref={ref}
      role={role ?? (isInteractive ? "button" : undefined)}
      tabIndex={
        disabled
          ? tabIndex === -1
            ? -1
            : undefined
          : (tabIndex ?? (isInteractive ? 0 : undefined))
      }
      aria-disabled={disabled ? true : ariaDisabled}
      onClick={onClick || disabled ? handleClick : undefined}
      onMouseEnter={onMouseEnter || onHover || onHoverChange ? handleMouseEnter : undefined}
      onMouseLeave={onMouseLeave || onHoverChange ? handleMouseLeave : undefined}
      onKeyDown={onKeyDown || isInteractive ? handleKeyDown : undefined}
      className={`[background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [border:1px_solid_var(--stackdiorama-border)] [box-shadow:var(--stackdiorama-shadow)] rounded-[0.875rem] [font-family:var(--stackdiorama-font)] ${!hasMedia ? sizeClasses[size] : ""} ${variantClasses[variant] ?? ""} ${liftsOnHover && !disabled ? "transition-[box-shadow,transform] duration-200 hover:-translate-y-[0.125rem] hover:[box-shadow:var(--stackdiorama-shadow-raised,0_12px_32px_-12px_rgba(40,45,53,0.28))] motion-reduce:transition-none motion-reduce:hover:translate-y-0" : ""} ${isInteractive ? "cursor-pointer focus-visible:[outline:2px_solid_var(--stackdiorama-coral,#ff5a5f)] focus-visible:outline-offset-2" : ""} ${disabled ? "cursor-not-allowed opacity-60" : ""} ${className}`.trim()}
      style={finalStyle}
    >
      {hasMedia ? (
        <>
          <div
            className={`[border-top-left-radius:inherit] [border-top-right-radius:inherit] ${mediaClassName}`.trim()}
          >
            {media}
          </div>
          <div
            className={sizeClasses[size]}
            style={padding !== undefined ? { padding } : undefined}
          >
            {content}
          </div>
        </>
      ) : (
        content
      )}
    </div>
  );
}

export default Card;
