import { useEffect, useRef, useState } from "react";
import type { CSSProperties, FocusEvent, HTMLAttributes, KeyboardEvent, MouseEvent, PointerEvent, ReactNode } from "react";
import { AlertIcon } from "./Icons/AlertIcon";
import { CheckCircleIcon } from "./Icons/CheckCircleIcon";
import { CloseCircleIcon } from "./Icons/CloseCircleIcon";
import { CloseIcon } from "./Icons/CloseIcon";
import { InfoIcon } from "./Icons/InfoIcon";
import { customStyle, optionalColor, safeBackground } from "./customize";

export type ToastTone = "neutral" | "info" | "success" | "warning" | "danger";
export type ToastVariant = "soft" | "solid" | "outline";
export type ToastSize = "sm" | "md" | "lg";
export interface ToastProps {
  title: ReactNode;
  description?: ReactNode;
  tone?: ToastTone;
  /** soft: surface card (default). solid: tone accent fill. outline: transparent with a tone border. */
  variant?: ToastVariant;
  size?: ToastSize;
  /** Custom icon; pass null to hide the icon. Defaults to a per-tone icon. */
  icon?: ReactNode;
  /** Custom action slot; takes precedence over actionLabel. Clicks fire onAction. */
  action?: ReactNode;
  /** Label for the built-in action button, shown when no action slot is given. */
  actionLabel?: ReactNode;
  /** Fires when the action slot or built-in action button is clicked. */
  onAction?: () => void;
  onDismiss?: () => void;
  /** Alias for onDismiss; both fire when both are set. Either one shows the close button and arms auto-hide. */
  onClose?: () => void;
  /** Click on the toast body; the close and action controls do not trigger it. */
  onClick?: (event: MouseEvent<HTMLDivElement>) => void;
  dismissLabel?: string;
  /** Custom close glyph; pass null for an empty (still labelled) close button. */
  closeIcon?: ReactNode;
  /** Repeat count badge, shown as a gold pill when greater than 1 (Space single-toast counter). */
  count?: number;
  /** Auto-hide delay in ms; Space uses 4200. Set 0 to keep the toast until dismissed. */
  duration?: number;
  /** Swipe right to dismiss, Android-notification style (Space default). */
  swipeToDismiss?: boolean;
  background?: string;
  color?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

const toneIconColor: Record<ToastTone, string> = {
  neutral: "var(--stackdiorama-toast-icon, var(--stackdiorama-teal))",
  info: "var(--stackdiorama-toast-icon, #17507E)",
  success: "var(--stackdiorama-toast-icon, var(--stackdiorama-teal))",
  warning: "#b8860b",
  danger: "var(--stackdiorama-danger)",
};
const toneAccent: Record<ToastTone, string> = {
  neutral: "var(--stackdiorama-slate, #475467)",
  info: "#17507E",
  success: "var(--stackdiorama-teal)",
  warning: "#b8860b",
  danger: "var(--stackdiorama-danger)",
};
const sizeClasses: Record<ToastSize, { root: string; title: string }> = {
  sm: { root: "[padding:0.625rem_0.75rem] [max-width:min(20rem,calc(100vw_-_2rem))] [font-size:0.78125rem]", title: "[font-size:0.8125rem]" },
  md: { root: "[padding:0.8125rem_1rem] [max-width:min(22.5rem,calc(100vw_-_2rem))] [font-size:0.84375rem]", title: "[font-size:0.875rem]" },
  lg: { root: "[padding:1rem_1.25rem] [max-width:min(25rem,calc(100vw_-_2rem))] [font-size:0.90625rem]", title: "[font-size:0.9375rem]" },
};

function defaultIcon(tone: ToastTone): ReactNode {
  if (tone === "info") return <InfoIcon />;
  if (tone === "warning") return <AlertIcon />;
  if (tone === "danger") return <CloseCircleIcon />;
  return <CheckCircleIcon />;
}

export function Toast({
  title, description, tone = "neutral", variant = "soft", size = "md", icon, action,
  actionLabel, onAction, onDismiss, onClose, onClick,
  dismissLabel = "Dismiss notification", closeIcon, count = 1, duration = 4200,
  swipeToDismiss = true, background, color, radius, className = "", style, children,
  attributes, gradient, gradientFrom, gradientTo,
}: ToastProps) {
  const [dragX, setDragX] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dismissed = useRef(false);
  const suppressClick = useRef(false);
  // Latest callbacks for the auto-hide timer: inline handlers change identity
  // every render and must neither reset the timer nor fire stale closures.
  const callbacks = useRef({ onDismiss, onClose });
  callbacks.current = { onDismiss, onClose };
  const drag = useRef<{ startX: number; lastX: number; lastT: number; vel: number; active: boolean; pointerId: number | null; x: number }>(
    { startX: 0, lastX: 0, lastT: 0, vel: 0, active: false, pointerId: null, x: 0 },
  );
  const dismissible = Boolean(onDismiss || onClose);

  function clearTimer() {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }
  function dismiss() {
    if (dismissed.current) return;
    dismissed.current = true;
    clearTimer();
    setLeaving(true);
    // After the leave transition the toast leaves layout entirely, so a
    // parent that keeps it mounted gets no invisible box and no
    // translated overflow expanding the document width.
    setTimeout(() => setGone(true), 300);
    callbacks.current.onDismiss?.();
    callbacks.current.onClose?.();
  }
  function arm() {
    clearTimer();
    if (dismissible && !dismissed.current && duration > 0) timer.current = setTimeout(dismiss, duration);
  }
  // Re-arm whenever the toast content changes: a repeated call replaces the
  // single toast text and resets the one auto-hide timer (Space behavior).
  useEffect(() => {
    dismissed.current = false;
    drag.current.active = false;
    drag.current.pointerId = null;
    drag.current.x = 0;
    setDragX(0);
    setLeaving(false);
    setGone(false);
    arm();
    return clearTimer;
    // arm reads the latest dismissible/duration; content identity is the reset signal.
  }, [title, description, count, duration, dismissible]);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    attributes?.onPointerDown?.(event);
    if (!swipeToDismiss || !dismissible || drag.current.active) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if ((event.target as HTMLElement).closest("button, a, input, select, textarea, [role='button']")) return;
    drag.current = { startX: event.clientX, lastX: event.clientX, lastT: performance.now(), vel: 0, active: true, pointerId: event.pointerId, x: 0 };
    clearTimer();
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* pointer already released */ }
  }
  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    attributes?.onPointerMove?.(event);
    const state = drag.current;
    if (!state.active || state.pointerId !== event.pointerId) return;
    const now = performance.now();
    if (now > state.lastT) state.vel = (event.clientX - state.lastX) / (now - state.lastT);
    state.lastX = event.clientX;
    state.lastT = now;
    state.x = Math.max(-14, event.clientX - state.startX);
    setDragX(state.x);
  }
  function endSwipe(event: PointerEvent<HTMLDivElement>) {
    if (event.type === "pointerup") attributes?.onPointerUp?.(event);
    else attributes?.onPointerCancel?.(event);
    const state = drag.current;
    if (!state.active || state.pointerId !== event.pointerId) return;
    state.active = false;
    state.pointerId = null;
    // Read the ref, not state: move+up in one frame leaves dragX stale.
    const x = state.x;
    state.x = 0;
    // A swipe ends with a click event; it must not also fire the body click.
    if (Math.abs(x) > 8) suppressClick.current = true;
    if (event.type === "pointerup" && (x > 90 || (x > 36 && state.vel > 0.55))) { dismiss(); return; }
    setDragX(0);
    arm();
  }

  const dragStyle: CSSProperties = leaving
    ? { transform: "translateX(120%)", opacity: 0, pointerEvents: "none", transition: "transform .28s ease, opacity .28s" }
    : dragX !== 0
      ? { transform: `translateX(${dragX}px)`, opacity: Math.max(0.25, 1 - Math.max(0, dragX) / 240) }
      : { transition: "transform .28s cubic-bezier(.25,1,.3,1), opacity .28s" };

  const solid = variant === "solid";
  const variantStyle: CSSProperties = solid
    ? {
        background: safeBackground(background ?? toneAccent[tone]),
        borderColor: "transparent",
        // White text only on the tone fill or a gradient; a custom
        // background keeps the themed text color unless color is set.
        color: optionalColor(background && !gradient ? undefined : "#fff"),
      }
      : variant === "outline"
      ? { background: safeBackground(background ?? "transparent"), borderColor: optionalColor(toneAccent[tone]) }
      : {};
  // A gradient fill needs light text in every variant; an explicit color,
  // attributes.style.color, or style.color still wins over this default.
  if (gradient && !solid) variantStyle.color = "#fff";

  if (gone) return null;
  const toast = (
    <div {...attributes}
      className={`stackdiorama-toast flex items-start gap-[0.6875rem] [border:1px_solid_var(--stackdiorama-border)] rounded-[0.6875rem] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [box-shadow:var(--stackdiorama-shadow-lg)] [line-height:1.5] [touch-action:pan-y] select-none [font-family:var(--stackdiorama-font)] stackdiorama-toast--${tone} stackdiorama-toast--${variant} stackdiorama-toast--${size} ${sizeClasses[size].root} ${dismissible && swipeToDismiss ? "cursor-grab active:cursor-grabbing" : ""} ${attributes?.className ?? ""} ${className}`.trim()}
      role={attributes?.role ?? (tone === "danger" || tone === "warning" ? "alert" : "status")}
      style={{
        ...customStyle(
          { ...variantStyle, ...attributes?.style },
          { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius },
          style,
        ),
        // Swipe and leave transforms must survive a custom style transform.
        ...dragStyle,
      }}
      inert={leaving}
      onClick={(event) => {
        if (suppressClick.current) { suppressClick.current = false; return; }
        attributes?.onClick?.(event); onClick?.(event);
      }}
      onMouseEnter={(event) => { attributes?.onMouseEnter?.(event); clearTimer(); }}
      onMouseLeave={(event) => { attributes?.onMouseLeave?.(event); arm(); }}
      onFocus={(event: FocusEvent<HTMLDivElement>) => { attributes?.onFocus?.(event); clearTimer(); }}
      onBlur={(event: FocusEvent<HTMLDivElement>) => {
        attributes?.onBlur?.(event);
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) arm();
      }}
      onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
        attributes?.onKeyDown?.(event);
        if (event.key === "Escape" && dismissible && !event.defaultPrevented) dismiss();
      }}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove}
      onPointerUp={endSwipe} onPointerCancel={endSwipe}
      onLostPointerCapture={(event) => { attributes?.onLostPointerCapture?.(event); endSwipe(event); }}>
      {icon === null ? null : (
        <span className="stackdiorama-toast__icon inline-flex flex-none [margin-top:0.0625rem] [font-size:var(--stackdiorama-icon-md)]"
          style={{ color: optionalColor(solid && !color ? "inherit" : toneIconColor[tone]) }} aria-hidden="true">
          {icon ?? defaultIcon(tone)}
        </span>
      )}
      <div className="stackdiorama-toast__body flex-1 min-w-[0]">
        <strong className={`block ${sizeClasses[size].title}`}>
          {title}
          {count > 1 ? (
            <span className="inline-block [background:var(--stackdiorama-gold)] [color:#4a3200] [font-size:0.6875rem] font-extrabold rounded-full [padding:0.0625rem_0.4375rem] [margin-left:0.4375rem] [vertical-align:0.0625rem]">{"\u00d7"}{count}</span>
          ) : null}
        </strong>
        {description ? <span className="block">{description}</span> : null}
        {children}
      </div>
      {action !== undefined && action !== null ? (
        <span className="stackdiorama-toast__action inline-flex flex-none"
          onClick={(event) => { event.stopPropagation(); onAction?.(); }}>
          {action}
        </span>
      ) : actionLabel !== undefined && actionLabel !== null ? (
        <button type="button"
          className="stackdiorama-toast__action inline-flex flex-none items-center border-0 bg-transparent p-0 [font:inherit] font-bold [color:inherit] underline underline-offset-2 cursor-pointer"
          onClick={(event) => { event.stopPropagation(); onAction?.(); }}>
          {actionLabel}
        </button>
      ) : null}
      {dismissible ? (
        <button type="button"
          className={`stackdiorama-toast__close inline-flex items-center justify-center w-[2rem] h-[2rem] min-h-[2rem] flex-none shrink-0 border-0 bg-transparent rounded-[0.5rem] cursor-pointer [font:inherit] [margin:-0.25rem_-0.375rem_0_0] p-0 ${solid ? "[color:inherit] opacity-70 hover:opacity-100" : "[color:var(--stackdiorama-faint)] hover:[background:var(--stackdiorama-surface-2)] hover:[color:var(--stackdiorama-text)]"}`}
          aria-label={dismissLabel}
          onClick={(event) => { event.stopPropagation(); dismiss(); }}>
          {closeIcon === undefined ? <CloseIcon /> : closeIcon}
        </button>
      ) : null}
    </div>
  );
  // Swipe/leave translateX must never expand the document width (no
  // horizontal scrollbar during or after the swipe, any placement).
  // A clipping wrapper bounds the transformed toast to its layout box
  // while it moves; at rest it is transparent so the shadow shows.
  // Fixed placement cannot expand the document, so it stays bare.
  const placed = style?.position ?? attributes?.style?.position;
  if (placed === "fixed") return toast;
  return (
    <div className={`stackdiorama-toast-clip${dragX !== 0 || leaving ? " is-swiping" : ""}`}>
      {toast}
    </div>
  );
}

export interface ToastViewportProps {
  children?: ReactNode;
  /** Corner the stack is anchored to. Space default is bottom-right. */
  position?: "bottom-right" | "bottom-left" | "top-right" | "top-left";
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  attributes?: HTMLAttributes<HTMLDivElement> & Record<`data-${string}`, string | number | boolean | undefined>;
}

/**
 * Fixed toast stack matching the Space `.toast-wrap`: anchored to a
 * corner, capped at min(22.5rem, 100vw - 2rem). Rendering toasts here
 * keeps the swipe and leave transforms from widening the page, so
 * dismissing a toast never creates horizontal page overflow.
 */
export function ToastViewport({
  children, position = "bottom-right", color, background, gradient,
  gradientFrom, gradientTo, radius, className = "", style, attributes,
}: ToastViewportProps) {
  const corner: CSSProperties = {
    ...(position.includes("bottom")
      ? { bottom: "calc(max(env(safe-area-inset-bottom, 0px), 0px) + 1rem)" }
      : { top: "1rem" }),
    ...(position.includes("right") ? { right: "1rem" } : { left: "1rem" }),
  };
  return (
    <div {...attributes}
      className={`stackdiorama-toast-viewport fixed z-[95] flex flex-col gap-[0.625rem] [max-width:min(22.5rem,calc(100vw_-_2rem))] pointer-events-none [&>*]:pointer-events-auto ${attributes?.className ?? ""} ${className}`.trim()}
      style={{
        ...customStyle(attributes?.style, { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius }, style),
        ...corner,
      }}>
      {children}
    </div>
  );
}

export default Toast;
