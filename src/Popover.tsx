import { isValidElement, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, KeyboardEvent, ReactElement, ReactNode } from "react";

import { customStyle, optionalColor, safeBackground, safeGradient } from "./customize";
import { useEscapeLayer } from "./overlayFocus";

export type PopoverPlacement =
  | "top" | "top-start" | "top-end"
  | "bottom" | "bottom-start" | "bottom-end"
  | "left" | "right";

export interface PopoverProps {
  /** Trigger element, ideally a button. Clicking it toggles the panel. */
  children: ReactNode;
  /** Panel content, or a render function receiving a close callback. */
  content: ReactNode | ((close: () => void) => ReactNode);
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  placement?: PopoverPlacement;
  /** Gap in pixels between trigger and panel. */
  offset?: number;
  disabled?: boolean;
  closeOnOutside?: boolean;
  closeOnEscape?: boolean;
  /** Move focus into the panel when it opens. */
  autoFocus?: boolean;
  ariaLabel?: string;
  /** Panel width. Space default is 260px, capped at 78vw. */
  width?: number | string;
  color?: string;
  background?: string;
  radius?: number | string;
  className?: string;
  contentClassName?: string;
  style?: CSSProperties;
  contentStyle?: CSSProperties;
  id?: string;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  gradientAngle?: number;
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

function panelPosition(placement: PopoverPlacement, offset: number): CSSProperties {
  // A non-finite offset would poison the calc() and drop the position.
  const gap = `calc(100% + ${Number.isFinite(offset) ? offset : 10}px)`;
  switch (placement) {
    case "top": return { bottom: gap, left: "50%", transform: "translateX(-50%)" };
    case "top-start": return { bottom: gap, left: 0 };
    case "top-end": return { bottom: gap, right: 0 };
    case "bottom": return { top: gap, left: "50%", transform: "translateX(-50%)" };
    case "bottom-start": return { top: gap, left: 0 };
    case "bottom-end": return { top: gap, right: 0 };
    case "left": return { right: gap, top: "50%", transform: "translateY(-50%)" };
    case "right": return { left: gap, top: "50%", transform: "translateY(-50%)" };
  }
}

/**
 * Anchored popover matching the Space `.popover`: above the trigger and
 * centered by default, 260px wide (max 78vw), surface background, 1px
 * border, 12px radius, large shadow, 14px padding, fading/sliding in.
 * Controlled with `open` + `onOpenChange`, or uncontrolled with
 * `defaultOpen`. Closes on outside click and Escape.
 */
export function Popover({
  children, content, open, defaultOpen = false, onOpenChange,
  placement = "top", offset = 10, disabled = false,
  closeOnOutside = true, closeOnEscape = true, autoFocus = false,
  ariaLabel, width = 260, color, background, radius,
  className = "", contentClassName = "", style, contentStyle, id, attributes, gradient, gradientFrom, gradientVia, gradientTo, gradientAngle,
}: PopoverProps) {
  const generatedId = useId();
  const panelId = id ?? `${generatedId}-panel`;
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  // A disabled popover never shows its panel, even when the caller
  // passes open or defaultOpen; re-enabling restores the open state.
  const isOpen = !disabled && (open ?? internalOpen);
  const rootRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<HTMLSpanElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  // Extra translate that keeps the panel inside the viewport. A panel
  // centered on a trigger near an edge would otherwise hang off-screen
  // with its text cut; the shift is zero whenever it already fits.
  const [clampShift, setClampShift] = useState({ x: 0, y: 0 });
  const clampShiftRef = useRef(clampShift);
  clampShiftRef.current = clampShift;
  const triggerFocusable = !disabled && !isFocusableTrigger(children);

  const setOpen = useCallback((next: boolean) => {
    if (disabled && next) return;
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  }, [disabled, open, onOpenChange]);

  const close = useCallback(() => setOpen(false), [setOpen]);

  useEffect(() => {
    if (!isOpen) return;
    function onPointerDown(event: MouseEvent | TouchEvent) {
      if (closeOnOutside && rootRef.current && !rootRef.current.contains(event.target as Node)) {
        close();
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [isOpen, close, closeOnOutside]);

  // Escape closes only this popover while it is the topmost layer, so
  // a modal around the popover survives the same press. A popover
  // with closeOnEscape off stays out of the stack and lets the press
  // reach the layer below.
  useEscapeLayer(isOpen && closeOnEscape, () => {
    const focusInside = rootRef.current?.contains(document.activeElement);
    close();
    if (!focusInside) return;
    const target = triggerRef.current?.querySelector<HTMLElement>(
      "button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])",
    ) ?? triggerRef.current;
    target?.focus();
  });

  // Measure before paint so the panel never flashes off-screen, and
  // re-measure on viewport resize or panel size change while open.
  useLayoutEffect(() => {
    if (!isOpen) {
      if (clampShiftRef.current.x !== 0 || clampShiftRef.current.y !== 0) {
        setClampShift({ x: 0, y: 0 });
      }
      return;
    }
    const panel = panelRef.current;
    if (!panel) return;
    const panelElement: HTMLDivElement = panel;
    function measure() {
      const rect = panelElement.getBoundingClientRect();
      const margin = 8;
      // Undo the shift already applied to get the unclamped position.
      const left = rect.left - clampShiftRef.current.x;
      const top = rect.top - clampShiftRef.current.y;
      const maxLeft = Math.max(margin, window.innerWidth - margin - rect.width);
      const maxTop = Math.max(margin, window.innerHeight - margin - rect.height);
      const next = {
        x: Math.min(Math.max(left, margin), maxLeft) - left,
        y: Math.min(Math.max(top, margin), maxTop) - top,
      };
      if (
        Math.abs(next.x - clampShiftRef.current.x) > 0.5 ||
        Math.abs(next.y - clampShiftRef.current.y) > 0.5
      ) {
        setClampShift(next);
      }
    }
    measure();
    window.addEventListener("resize", measure);
    const observer = typeof ResizeObserver === "undefined"
      ? null
      : new ResizeObserver(measure);
    observer?.observe(panelElement);
    return () => {
      window.removeEventListener("resize", measure);
      observer?.disconnect();
    };
  }, [isOpen, placement, width, offset]);

  useEffect(() => {
    if (!isOpen || !autoFocus) return;
    const panel = panelRef.current;
    if (!panel) return;
    const first = panel.querySelector<HTMLElement>(
      "button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex='-1'])",
    );
    (first ?? panel).focus();
  }, [isOpen, autoFocus]);

  function onTriggerKeyDown(event: KeyboardEvent<HTMLSpanElement>) {
    // Only the span itself acts as the button; Enter or Space on a
    // nested button already fires a click that toggles once.
    if (event.target !== event.currentTarget) return;
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    setOpen(!isOpen);
  }

  return (
    <span
      {...attributes}
      ref={rootRef}
      className={`relative inline-block ${isOpen ? "stackdiorama-popover--open" : ""} ${attributes?.className ?? ""} ${className}`.trim()}
      data-open={isOpen || undefined}
      style={{ position: "relative", display: "inline-block", ...attributes?.style, ...style }}
    >
      <span
        ref={triggerRef}
        className="stackdiorama-popover__trigger"
        role={triggerFocusable ? "button" : undefined}
        tabIndex={triggerFocusable ? 0 : undefined}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-disabled={disabled || undefined}
        data-disabled={disabled || undefined}
        onClick={() => setOpen(!isOpen)}
        onKeyDown={onTriggerKeyDown}
      >
        {children}
      </span>
      {isOpen ? (
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-label={ariaLabel}
          tabIndex={-1}
          className={`stackdiorama-popover__panel [padding:0.875rem] [border:1px_solid_var(--stackdiorama-border)] [border-radius:0.75rem] [background:var(--stackdiorama-surface)] [box-shadow:var(--stackdiorama-shadow-lg)] [text-align:left] stackdiorama-popover--${placement} ${contentClassName}`.trim()}
          style={customStyle(
            {
              position: "absolute",
              zIndex: 40,
              width: typeof width === "number" && !Number.isFinite(width) ? 260 : width,
              maxWidth: "78vw",
              ...panelPosition(placement, offset),
              ["--stackdiorama-popover-transform" as string]: (() => {
                const base = panelPosition(placement, offset).transform;
                if (clampShift.x === 0 && clampShift.y === 0) return base ?? "none";
                const shift = `translate(${clampShift.x}px, ${clampShift.y}px)`;
                return base ? `${base} ${shift}` : shift;
              })(),
              transform: "var(--stackdiorama-popover-transform)",
            },
            {
              color: optionalColor(color),
              radius,
              background: safeBackground(gradient
                ? safeGradient(`linear-gradient(${gradientAngle ?? 120}deg, ${gradientFrom ?? "#FF5A5F"}, ${gradientVia ?? "#FF8A47"} 55%, ${gradientTo ?? "#FFC145"})`)
                : background),
            },
            contentStyle,
          )}
        >
          {typeof content === "function" ? content(close) : content}
        </div>
      ) : null}
    </span>
  );
}

export default Popover;
