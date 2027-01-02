import { useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, MouseEvent, PointerEvent, ReactNode } from "react";
import { CloseIcon } from "./Icons/CloseIcon";
import { customStyle, optionalColor, safeBackground, safeGradient } from "./customize";
import { overlayAttributes, useOverlayFocus } from "./overlayFocus";

type Attributes = HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;

export interface DrawerProps {
  open: boolean;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** Footer actions, rendered right-aligned. */
  actions?: ReactNode;
  side?: "left" | "right";
  /** Drag the panel itself toward its edge to close. Enabled by default. */
  draggable?: boolean;
  /** Called once each time the drawer opens. */
  onOpen?: () => void;
  /** Called after the close animation, whichever way closing was requested. */
  onClose?: () => void;
  /** Called with false when closing is requested, alongside onClose. */
  onOpenChange?: (open: boolean) => void;
  /** Called on every backdrop click, even when closeOnBackdrop is off. */
  onBackdropClick?: (event: MouseEvent<HTMLDivElement>) => void;
  /** Called on every Escape press while open, even when closeOnEscape is off. */
  onEscape?: (event: KeyboardEvent) => void;
  /** Called when the close button is clicked, before the close animation. */
  onCloseClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  onDragStart?: () => void;
  /** Called with the current drag offset in pixels while dragging. */
  onDrag?: (offset: number) => void;
  /** Called with the final drag offset in pixels when dragging ends. */
  onDragEnd?: (offset: number) => void;
  closeIcon?: ReactNode;
  closeLabel?: string;
  /** Close on Escape. Enabled by default. */
  closeOnEscape?: boolean;
  /** Close when the backdrop is clicked. Enabled by default. */
  closeOnBackdrop?: boolean;
  width?: number | string;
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
  backdropClassName?: string;
  backdropStyle?: CSSProperties;
  /** Custom attributes spread on the dialog element. */
  attributes?: Attributes;
}

export function Drawer(props: DrawerProps) {
  const {
    open, title, description, children, actions, side = "left", draggable = true,
    onOpen, onClose, onOpenChange, onBackdropClick, onEscape, onCloseClick,
    onDragStart, onDrag, onDragEnd, closeIcon, closeLabel = "Close",
    closeOnEscape = true, closeOnBackdrop = true, width, color, background,
    gradient, gradientFrom, gradientVia, gradientTo, gradientAngle = 135,
    radius, className = "", style, backdropClassName = "", backdropStyle, attributes,
  } = props;
  const [entered, setEntered] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef<number | null>(null);
  const dragPointer = useRef<number | null>(null);
  const dragOffsetRef = useRef(0);
  const [closing, setClosing] = useState(false);
  const closingRef = useRef(false);
  const wasOpen = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const descriptionId = useId();
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closable = Boolean(onClose || onOpenChange);

  const callbacks = useRef({ onOpen, onClose, onOpenChange, onEscape });
  callbacks.current = { onOpen, onClose, onOpenChange, onEscape };

  function requestClose() {
    if (closingRef.current || (!callbacks.current.onClose && !callbacks.current.onOpenChange)) return;
    closingRef.current = true;
    setClosing(true);
    setEntered(false);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      timer.current = null;
      callbacks.current.onClose?.();
      callbacks.current.onOpenChange?.(false);
    }, 350);
  }

  useEffect(() => {
    // A pending close must never fire after the drawer is closed or
    // reopened by the parent before the animation timer elapses.
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    closingRef.current = false;
    setClosing(false);
    setDragOffset(0);
    dragOffsetRef.current = 0;
    dragStart.current = null;
    dragPointer.current = null;
    setDragging(false);
    if (!open) {
      wasOpen.current = false;
      setEntered(false);
      return;
    }
    if (!wasOpen.current) callbacks.current.onOpen?.();
    wasOpen.current = true;
    const frame = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  // Focus moves into the panel, Tab cycles inside it, Escape reaches
  // only the topmost overlay, and focus returns to the opener.
  useOverlayFocus(open, panelRef, {
    lockScroll: true,
    onEscape: (event) => {
      callbacks.current.onEscape?.(event);
      if (closeOnEscape) requestClose();
    },
  });

  if (!open) return null;

  const closedTransform = side === "left" ? "translateX(-105%)" : "translateX(105%)";
  const transform = dragging || dragOffset !== 0
    ? `translateX(${dragOffset}px)`
    : entered ? "none" : closedTransform;
  const scrimOpacity = entered ? Math.max(0, 1 - Math.abs(dragOffset) / 262) : 0;

  const attributeStyle = { ...attributes?.style };
  if (
    gradient === false &&
    background === undefined &&
    typeof attributeStyle.background === "string" &&
    attributeStyle.background.includes("linear-gradient")
  ) {
    delete attributeStyle.background;
  }
  const panelStyle = customStyle(
    { width: typeof width === "number" ? `${width / 16}rem` : width, background: safeBackground(background), color: optionalColor(color), ...attributeStyle },
    { color: optionalColor(color), background: safeBackground(background), gradient: gradient === false ? false : undefined, radius },
    undefined,
  );
  if (gradient) {
    panelStyle.background = safeGradient(`linear-gradient(${gradientAngle}deg, ${gradientFrom ?? "var(--stackdiorama-coral, #ff5a5f)"}, ${gradientVia ?? "var(--stackdiorama-orange, #ff8a47)"} 55%, ${gradientTo ?? "var(--stackdiorama-gold, #ffc145)"})`);
    if (
      style?.background === undefined &&
      (style?.backgroundColor !== undefined || style?.backgroundImage !== undefined)
    ) {
      // The gradient shorthand would cover the explicit longhand.
      delete panelStyle.background;
    }
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    attributes?.onPointerDown?.(event);
    if (!draggable || !entered || dragPointer.current !== null) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if ((event.target as HTMLElement).closest("button,a,input,select,textarea,[data-no-drag]")) return;
    dragStart.current = event.clientX;
    dragPointer.current = event.pointerId;
    setDragging(true);
    onDragStart?.();
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* capture is best effort */ }
  }
  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    attributes?.onPointerMove?.(event);
    if (dragStart.current === null || dragPointer.current !== event.pointerId) return;
    const delta = event.clientX - dragStart.current;
    const offset = side === "left" ? Math.min(0, delta) : Math.max(0, delta);
    dragOffsetRef.current = offset;
    setDragOffset(offset);
    onDrag?.(offset);
  }
  function endDrag(cancelled = false) {
    if (dragStart.current === null) return;
    dragStart.current = null;
    dragPointer.current = null;
    setDragging(false);
    const offset = dragOffsetRef.current;
    dragOffsetRef.current = 0;
    onDragEnd?.(offset);
    if (!cancelled && Math.abs(offset) > 56) requestClose();
    setDragOffset(0);
  }

  return (
    <div className={`stackdiorama-drawer fixed inset-[0] z-[100] ${closing ? "pointer-events-none" : ""}`.trim()} role="presentation">
      <div aria-hidden="true"
        onClick={(event) => {
          onBackdropClick?.(event);
          if (closeOnBackdrop) requestClose();
        }}
        className={`stackdiorama-drawer__backdrop absolute inset-[0] [background:rgba(20,23,28,.45)] ${backdropClassName}`.trim()}
        style={{ opacity: scrimOpacity, transition: dragging ? "none" : "opacity .3s", ...backdropStyle }} />
      <div {...overlayAttributes(attributes)} ref={panelRef} tabIndex={-1} role="dialog" aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        className={`stackdiorama-drawer__panel fixed top-[0] bottom-[0] ${side === "left" ? "left-[0]" : "right-[0]"} [width:min(16.375rem,92vw)] p-[1.125rem] overflow-y-auto [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [box-shadow:var(--stackdiorama-shadow-lg)] [font-family:var(--stackdiorama-font)] [touch-action:pan-y] ${dragging ? "cursor-grabbing [transition:none]" : "cursor-grab [transition:transform_.35s_cubic-bezier(.2,.9,.3,1)]"} outline-none [&_button]:cursor-pointer ${className} ${attributes?.className ?? ""}`.trim()}
        style={{ ...panelStyle, ...style, transform }}
        onClick={(event) => attributes?.onClick?.(event)}
        onPointerDown={onPointerDown} onPointerMove={onPointerMove}
        onPointerUp={(event) => { attributes?.onPointerUp?.(event); if (dragPointer.current === event.pointerId) endDrag(); }}
        onPointerCancel={(event) => { attributes?.onPointerCancel?.(event); if (dragPointer.current === event.pointerId) endDrag(true); }}
        onLostPointerCapture={(event) => { attributes?.onLostPointerCapture?.(event); if (dragPointer.current === event.pointerId) endDrag(true); }}>
        <div className="stackdiorama-drawer__header flex items-start justify-between gap-[0.75rem] [margin-bottom:0.875rem]">
          <b id={titleId} className="stackdiorama-drawer__title">{title}</b>
          {closable ? (
            <button type="button" aria-label={closeLabel}
              onClick={(event) => { onCloseClick?.(event); requestClose(); }}
              className="stackdiorama-drawer__close inline-flex items-center justify-center w-[2.75rem] h-[2.75rem] min-w-[2.75rem] min-h-[2.75rem] [aspect-ratio:1] flex-none shrink-0 p-0 [margin-left:auto] [border:1px_solid_var(--stackdiorama-border-2)] rounded-[0.5625rem] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] cursor-pointer [font-family:var(--stackdiorama-font)] [transition:.16s] hover:[border-color:var(--stackdiorama-orange)] hover:[color:var(--stackdiorama-coral-text)] hover:-translate-y-[0.0625rem]">
              {closeIcon ?? <CloseIcon size={20} />}
            </button>
          ) : null}
        </div>
        {description ? (
          <p id={descriptionId} className="stackdiorama-drawer__description m-0 [margin-bottom:1.125rem] [color:var(--stackdiorama-muted)] text-[0.875rem] [line-height:1.65]">{description}</p>
        ) : null}
        {children}
        {actions ? (
          <div className="stackdiorama-drawer__actions flex flex-wrap items-center justify-end gap-[0.625rem] [margin-top:1.125rem]">{actions}</div>
        ) : null}
      </div>
    </div>
  );
}

export default Drawer;
