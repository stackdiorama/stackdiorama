import { isValidElement, useEffect, useId, useRef, useState } from "react";
import type {
  CSSProperties,
  FocusEvent,
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  ReactElement,
  ReactNode,
} from "react";
import { customStyle, optionalColor, safeBackground, safeGradient } from "./customize";

/** Legacy alias for `side`, limited to the vertical sides. */
export type HoverCardPlacement = "top" | "bottom";
export type HoverCardSide = "top" | "bottom" | "left" | "right";
export type HoverCardAlign = "start" | "center" | "end";
export type HoverCardVariant = "default" | "elevated" | "outline" | "flat";
export type HoverCardSize = "sm" | "md" | "lg";

const sizeStyles: Record<
  HoverCardSize,
  { width: number; padding: number; radius: number; fontSize?: number }
> = {
  sm: { width: 240, padding: 12, radius: 10, fontSize: 13 },
  md: { width: 300, padding: 16, radius: 14 },
  lg: { width: 380, padding: 20, radius: 16, fontSize: 15 },
};

const variantClasses: Record<HoverCardVariant, string> = {
  default:
    "[background:var(--stackdiorama-surface)] [border:1px_solid_var(--stackdiorama-border)] [box-shadow:var(--stackdiorama-shadow-lg,0_18px_44px_rgba(0,0,0,.22))]",
  elevated:
    "[background:var(--stackdiorama-surface)] [border:1px_solid_transparent] [box-shadow:0_24px_60px_rgba(0,0,0,.28)]",
  outline:
    "[background:var(--stackdiorama-surface)] [border:1px_solid_var(--stackdiorama-border)] [box-shadow:none]",
  flat: "[background:var(--stackdiorama-surface-2,#eef0f3)] [border:1px_solid_transparent] [box-shadow:none]",
};

export interface HoverCardProps {
  /** Element the summary is attached to; shown on hover or focus of it. */
  trigger: ReactNode;
  /** Summary content shown in the card. Falls back to children. */
  content?: ReactNode;
  /** Side of the trigger the card opens on. Defaults to "bottom". */
  side?: HoverCardSide;
  /** Alignment along the trigger edge. Defaults to "center". */
  align?: HoverCardAlign;
  /** Legacy alias for `side` ("top" | "bottom"); `side` wins when both are set. */
  placement?: HoverCardPlacement;
  /** Gap between trigger and card. Number is pixels. Defaults to 10. */
  offset?: number | string;
  /** Open state (controlled). */
  open?: boolean;
  /** Initial open state (uncontrolled). */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Delay before opening on hover, in milliseconds. Focus opens at once. */
  openDelay?: number;
  /** Delay before closing after the pointer and focus leave, in milliseconds. */
  closeDelay?: number;
  /** Prevents opening. A card already open still closes on leave or Escape. */
  disabled?: boolean;
  /** Card look: bordered with shadow, stronger shadow, border only, or filled. */
  variant?: HoverCardVariant;
  /** Card width, padding, radius and font size preset. `width`/`padding`/`radius` override it. */
  size?: HoverCardSize;
  /** Card width. Overrides the size preset. */
  width?: number | string;
  /** Card padding. Overrides the size preset. */
  padding?: number | string;
  /** Accessible name of the card dialog. Defaults to "Summary". */
  ariaLabel?: string;
  /** Card element id. Defaults to a generated id. */
  id?: string;
  /**
   * Tab index for the trigger wrapper. By default the wrapper is focusable
   * (0) unless the trigger is a natively focusable element such as a button
   * or link. Set -1 when a component trigger renders its own focusable
   * element, to avoid a duplicate tab stop.
   */
  triggerTabIndex?: number;
  color?: string;
  background?: string;
  /** Enables the background gradient; false uses `background` instead. */
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  /** Gradient angle in degrees. Defaults to 135. */
  gradientAngle?: number;
  radius?: number | string;
  children?: ReactNode;
  /** Card class name (legacy name; `contentClassName` is merged after it). */
  className?: string;
  /** Card style (legacy name; `contentStyle` wins over it). */
  style?: CSSProperties;
  rootClassName?: string;
  rootStyle?: CSSProperties;
  triggerClassName?: string;
  triggerStyle?: CSSProperties;
  contentClassName?: string;
  contentStyle?: CSSProperties;
  /**
   * Extra attributes for the card element, including data-* attributes and
   * event handlers. Its className and style are merged; an explicit `id`
   * or `ariaLabel` prop wins over the matching attribute.
   */
  attributes?: HTMLAttributes<HTMLElement> &
    Record<`data-${string}`, string | number | boolean | undefined>;
  /** Pointer entered the trigger/card area. */
  onMouseEnter?: (event: MouseEvent<HTMLSpanElement>) => void;
  /** Pointer left the trigger/card area. */
  onMouseLeave?: (event: MouseEvent<HTMLSpanElement>) => void;
  /** Focus entered the trigger/card area from outside it. */
  onFocus?: (event: FocusEvent<HTMLSpanElement>) => void;
  /** Focus left the trigger/card area entirely. */
  onBlur?: (event: FocusEvent<HTMLSpanElement>) => void;
  /** Key pressed inside the area. Call preventDefault to stop Escape closing. */
  onKeyDown?: (event: KeyboardEvent<HTMLSpanElement>) => void;
}

function cardPosition(
  side: HoverCardSide,
  align: HoverCardAlign,
  offset: number | string,
): CSSProperties {
  const gap = `calc(100% + ${typeof offset === "number" ? `${offset}px` : offset})`;
  if (side === "top" || side === "bottom") {
    const vertical: CSSProperties =
      side === "top" ? { bottom: gap } : { top: gap };
    if (align === "start") return { ...vertical, left: 0 };
    if (align === "end") return { ...vertical, right: 0 };
    return { ...vertical, left: "50%", transform: "translateX(-50%)" };
  }
  const horizontal: CSSProperties =
    side === "left" ? { right: gap } : { left: gap };
  if (align === "start") return { ...horizontal, top: 0 };
  if (align === "end") return { ...horizontal, bottom: 0 };
  return { ...horizontal, top: "50%", transform: "translateY(-50%)" };
}

function isFocusableTrigger(trigger: ReactNode): boolean {
  if (!isValidElement(trigger)) return false;
  const element = trigger as ReactElement<Record<string, unknown>>;
  if (typeof element.type !== "string") return false;
  if (
    ["button", "a", "input", "select", "textarea", "summary"].includes(
      element.type,
    )
  ) {
    return true;
  }
  const tabIndex = element.props.tabIndex;
  return typeof tabIndex === "number" && tabIndex >= 0;
}

/**
 * Summary card shown while the trigger is hovered or focused.
 * The card stays open while the pointer or focus is inside it, closes
 * only once both have left, and Escape closes it and returns focus to
 * the trigger. Controlled with `open` + `onOpenChange`, or uncontrolled
 * with `defaultOpen`.
 */
export function HoverCard(props: HoverCardProps) {
  const {
    trigger,
    content,
    side,
    align = "center",
    placement,
    offset = 10,
    open,
    defaultOpen = false,
    onOpenChange,
    openDelay = 200,
    closeDelay = 150,
    disabled = false,
    variant = "default",
    size = "md",
    width,
    padding,
    ariaLabel,
    id,
    triggerTabIndex,
    color,
    background,
    gradient,
    gradientFrom = "#ff5a5f",
    gradientVia,
    gradientTo = "#ff8a47",
    gradientAngle = 135,
    radius,
    children,
    className = "",
    style,
    rootClassName = "",
    rootStyle,
    triggerClassName = "",
    triggerStyle,
    contentClassName = "",
    contentStyle,
    attributes,
    onMouseEnter,
    onMouseLeave,
    onFocus,
    onBlur,
    onKeyDown,
  } = props;

  const resolvedSide = side ?? placement ?? "bottom";
  const sizeStyle = sizeStyles[size];
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const isOpen = open !== undefined ? open : innerOpen;
  const generatedId = useId();
  const cardId = id ?? attributes?.id ?? `${generatedId}-card`;

  const timer = useRef<number | undefined>(undefined);
  const hovered = useRef(false);
  const focused = useRef(false);
  const triggerRef = useRef<HTMLSpanElement>(null);
  const openRef = useRef(isOpen);
  const controlledRef = useRef(open !== undefined);
  const disabledRef = useRef(disabled);
  const onOpenChangeRef = useRef(onOpenChange);

  useEffect(() => {
    openRef.current = isOpen;
    controlledRef.current = open !== undefined;
    disabledRef.current = disabled;
    onOpenChangeRef.current = onOpenChange;
  });

  const cancelPending = () => {
    window.clearTimeout(timer.current);
    timer.current = undefined;
  };

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (disabled) {
      window.clearTimeout(timer.current);
      timer.current = undefined;
    }
  }, [disabled]);

  const setOpen = (next: boolean) => {
    if (next && disabledRef.current) return;
    if (openRef.current === next) return;
    if (!controlledRef.current) {
      openRef.current = next;
      setInnerOpen(next);
    }
    onOpenChangeRef.current?.(next);
  };

  const schedule = (next: boolean, delay: number) => {
    cancelPending();
    if (next && disabled) return;
    const wait = Number.isFinite(delay) ? Math.max(0, delay) : 0;
    if (wait <= 0) setOpen(next);
    else {
      timer.current = window.setTimeout(() => {
        timer.current = undefined;
        setOpen(next);
      }, wait);
    }
  };

  const handleMouseEnter = (event: MouseEvent<HTMLSpanElement>) => {
    hovered.current = true;
    onMouseEnter?.(event);
    schedule(true, openDelay);
  };

  const handleMouseLeave = (event: MouseEvent<HTMLSpanElement>) => {
    hovered.current = false;
    onMouseLeave?.(event);
    if (!focused.current) schedule(false, closeDelay);
  };

  const handleFocus = (event: FocusEvent<HTMLSpanElement>) => {
    const entering = !event.currentTarget.contains(
      event.relatedTarget as Node | null,
    );
    focused.current = true;
    if (entering) {
      onFocus?.(event);
      schedule(true, 0);
    }
  };

  const handleBlur = (event: FocusEvent<HTMLSpanElement>) => {
    if (event.currentTarget.contains(event.relatedTarget as Node | null)) {
      return;
    }
    focused.current = false;
    onBlur?.(event);
    if (!hovered.current) schedule(false, closeDelay);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.key !== "Escape") return;
    const wasPending = timer.current !== undefined;
    cancelPending();
    if (!isOpen) {
      if (wasPending) event.preventDefault();
      return;
    }
    event.preventDefault();
    setOpen(false);
    const active = document.activeElement;
    if (
      active instanceof HTMLElement &&
      event.currentTarget.contains(active) &&
      !triggerRef.current?.contains(active)
    ) {
      const target =
        triggerRef.current?.querySelector<HTMLElement>(
          "button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])",
        ) ?? triggerRef.current;
      target?.focus();
    }
  };

  const resolvedTabIndex = disabled
    ? -1
    : (triggerTabIndex ?? (isFocusableTrigger(trigger) ? undefined : 0));

  const gradientBackground = gradient
    ? safeGradient(`linear-gradient(${gradientAngle}deg, ${gradientFrom}${
        gradientVia ? `, ${gradientVia}` : ""
      }, ${gradientTo})`)
    : background;

  return (
    <span
      className={`stackdiorama-hover-card relative inline-block [font-family:var(--stackdiorama-font)] ${rootClassName}`.trim()}
      style={rootStyle}
      data-open={isOpen || undefined}
      data-side={resolvedSide}
      data-align={align}
      data-variant={variant}
      data-size={size}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <span
        ref={triggerRef}
        className={`stackdiorama-hover-card__trigger inline-block rounded-[6px] outline-none focus-visible:[outline:2px_solid_var(--stackdiorama-coral,#ff5a5f)] focus-visible:[outline-offset:2px] ${triggerClassName}`.trim()}
        style={triggerStyle}
        tabIndex={resolvedTabIndex}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={cardId}
        aria-disabled={disabled || undefined}
        data-disabled={disabled || undefined}
      >
        {trigger}
      </span>
      {isOpen ? (
        <span
          data-side={resolvedSide}
          data-align={align}
          data-variant={variant}
          data-size={size}
          {...attributes}
          id={cardId}
          role={attributes?.role ?? "dialog"}
          aria-label={ariaLabel ?? attributes?.["aria-label"] ?? "Summary"}
          className={`stackdiorama-hover-card__card absolute z-[50] block [color:var(--stackdiorama-text)] ${variantClasses[variant]} ${className} ${contentClassName} ${attributes?.className ?? ""}`.trim()}
          style={customStyle(
            {
              width: sizeStyle.width,
              maxWidth: "calc(100vw - 32px)",
              padding: sizeStyle.padding,
              fontSize: sizeStyle.fontSize,
              background: safeBackground(gradientBackground),
              color: optionalColor(color),
              borderRadius: sizeStyle.radius,
              ...cardPosition(resolvedSide, align, offset),
              ...attributes?.style,
              ...(width !== undefined ? { width } : null),
              ...(padding !== undefined ? { padding } : null),
            },
            { color: optionalColor(color), radius },
            { ...style, ...contentStyle },
          )}
        >
          {content ?? children}
        </span>
      ) : null}
    </span>
  );
}

export default HoverCard;
