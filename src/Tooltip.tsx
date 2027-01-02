import { safeColor, optionalColor, safeBackground, safeGradient } from "./customize";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, FocusEvent, HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode } from "react";

export type TooltipPlacement = "top" | "bottom" | "left" | "right";

export interface TooltipProps {
  /** Text shown in the bubble. Wins over the `content` alias. */
  label?: string;
  /** Alias for `label`, matching the docs preview prop name. */
  content?: string;
  /** Trigger element the bubble is attached to. */
  children: ReactNode;
  /** Side the bubble opens on. Wins over the legacy `position` alias. */
  placement?: TooltipPlacement;
  /** Legacy alias for `placement`. */
  position?: TooltipPlacement;
  /** Gap in pixels between trigger and bubble. Space default is 9. */
  offset?: number;
  /**
   * Milliseconds the pointer must rest on the trigger before the bubble
   * shows. Focus always shows it at once. Default is 0 (immediate).
   */
  delay?: number;
  /** Fired when the bubble opens or closes on hover or focus. */
  onOpenChange?: (open: boolean) => void;
  /** Fired when the bubble becomes visible, after any `delay`. */
  onShow?: () => void;
  /** Fired when the bubble hides, including on Escape. */
  onHide?: () => void;
  background?: string;
  color?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
}

/**
 * One-line tooltip matching the Space `.tip`: slate bubble, 12px semibold
 * text, 7px/11px padding, 9px radius, shown on hover and focus-within.
 * `background`/`gradient` style the bubble itself, never the wrapper.
 * The bubble is the stylesheet pseudo-element, so a show `delay` and
 * Escape dismissal hold it back by clearing its background and text
 * color until it is due; with no delay the stylesheet alone drives it.
 */
export function Tooltip({
  label, content, children, placement, position, offset = 9, delay = 0,
  onOpenChange, onShow, onHide, background, color, radius,
  className = "", style, attributes, gradient, gradientFrom, gradientVia, gradientTo,
}: TooltipProps) {
  const side = placement ?? position ?? "top";
  const text = label ?? content ?? "";
  // A non-finite delay would show the CSS bubble at once while onShow
  // fired a tick later; a non-finite offset would poison the calc().
  const showDelay = Number.isFinite(delay) ? Math.max(0, delay) : 0;
  const gap = Number.isFinite(offset) ? offset : 9;
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const hovered = useRef(false);
  const focused = useRef(false);
  const open = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  const events = useRef({ onOpenChange, onShow, onHide });
  events.current = { onOpenChange, onShow, onHide };

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const show = () => {
    if (open.current) return;
    open.current = true;
    setVisible(true);
    events.current.onShow?.();
    events.current.onOpenChange?.(true);
  };
  const hide = () => {
    window.clearTimeout(timer.current);
    timer.current = undefined;
    if (!open.current) return;
    open.current = false;
    setVisible(false);
    events.current.onHide?.();
    events.current.onOpenChange?.(false);
  };
  const scheduleShow = (wait: number) => {
    if (!text || open.current || dismissed) return;
    window.clearTimeout(timer.current);
    if (wait <= 0) show();
    else timer.current = window.setTimeout(show, wait);
  };
  const release = () => {
    if (!hovered.current && !focused.current) {
      setDismissed(false);
      hide();
    }
  };

  const bubble = gradient
    ? safeGradient(`linear-gradient(120deg, ${safeColor(gradientFrom, "#FF5A5F")}, ${safeColor(gradientVia, "#FF8A47")} 55%, ${safeColor(gradientTo, "#FFC145")})`)
    : background;
  const held = !text || dismissed || (showDelay > 0 && !visible);
  const custom = {
    ...attributes?.style,
    "--stackdiorama-tooltip-bg": safeBackground(bubble),
    "--stackdiorama-tooltip-color": optionalColor(color),
    "--stackdiorama-tooltip-radius": radius !== undefined ? (typeof radius === "number" ? `${Number.isFinite(radius) ? radius : 9}px` : radius) : "9px",
    "--stackdiorama-tooltip-offset": `${gap}px`,
    ...style,
    ...(held
      ? { "--stackdiorama-tooltip-bg": "transparent", "--stackdiorama-tooltip-color": "transparent" }
      : null),
  } as CSSProperties;

  return (
    <span
      {...attributes}
      className={`stackdiorama-tooltip relative inline-block stackdiorama-tooltip--${side} ${attributes?.className ?? ""} ${className}`.trim()}
      data-tooltip={text}
      data-placement={side}
      style={custom}
      onMouseEnter={(event: MouseEvent<HTMLSpanElement>) => {
        attributes?.onMouseEnter?.(event);
        hovered.current = true;
        scheduleShow(showDelay);
      }}
      onMouseLeave={(event: MouseEvent<HTMLSpanElement>) => {
        attributes?.onMouseLeave?.(event);
        hovered.current = false;
        release();
      }}
      onFocus={(event: FocusEvent<HTMLSpanElement>) => {
        attributes?.onFocus?.(event);
        focused.current = true;
        scheduleShow(0);
      }}
      onBlur={(event: FocusEvent<HTMLSpanElement>) => {
        attributes?.onBlur?.(event);
        if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
        focused.current = false;
        release();
      }}
      onKeyDown={(event: KeyboardEvent<HTMLSpanElement>) => {
        attributes?.onKeyDown?.(event);
        if (event.key !== "Escape" || (!open.current && timer.current === undefined)) return;
        setDismissed(true);
        hide();
      }}
    >
      {children}
    </span>
  );
}

export default Tooltip;
