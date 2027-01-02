import { useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { CloseIcon } from "./Icons/CloseIcon";
import { customStyle, optionalColor, safeBackground, safeGradient } from "./customize";
import { overlayAttributes, useOverlayFocus } from "./overlayFocus";

export { Drawer } from "./Drawer";
export type { DrawerProps } from "./Drawer";

export interface ModalProps {
  open: boolean;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** Footer actions, rendered right-aligned like the Space modal row. */
  actions?: ReactNode;
  onClose?: () => void;
  /** Called with false when closing is requested, alongside onClose. */
  onOpenChange?: (open: boolean) => void;
  /** Called once each time the panel opens. */
  onOpen?: () => void;
  closeIcon?: ReactNode;
  closeLabel?: string;
  /** Close on Escape. Enabled by default when onClose is given. */
  closeOnEscape?: boolean;
  /** Close when the backdrop or scrim is clicked. Enabled by default. */
  closeOnBackdrop?: boolean;
  width?: number | string;
  background?: string;
  color?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  /** Custom attributes spread on the dialog element. */
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  gradientAngle?: number;
}


/** Enter on mount, animate out before onClose fires. */
function usePanelTransition(open: boolean, onClose: (() => void) | undefined, duration: number, onOpen?: () => void) {
  const [entered, setEntered] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onOpenRef = useRef(onOpen);
  onOpenRef.current = onOpen;
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  useEffect(() => {
    // A pending exit close belongs to the previous open cycle: if the
    // parent closes (or reopens) first, the stale timer must not fire
    // onClose again or close the reopened panel.
    if (timer.current) { clearTimeout(timer.current); timer.current = null; }
    if (!open) { setEntered(false); return; }
    onOpenRef.current?.();
    const frame = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(frame);
  }, [open]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  function requestClose() {
    if (!onCloseRef.current || timer.current) return;
    setEntered(false);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => { timer.current = null; onCloseRef.current?.(); }, duration);
  }
  return { entered, requestClose };
}

function panelStyle(props: ModalProps, extra: CSSProperties): CSSProperties {
  const { width, background, color, radius, gradient, gradientFrom, gradientVia, gradientTo, gradientAngle = 135, style, attributes } = props;
  const next = customStyle(
    { width, background: safeBackground(background), color: optionalColor(color), ...extra, ...style, ...attributes?.style },
    { color: optionalColor(color), background: safeBackground(background), gradient: false, radius },
    style,
  );
  if (gradient) {
    next.background = safeGradient(`linear-gradient(${gradientAngle}deg, ${gradientFrom ?? "var(--stackdiorama-coral)"}, ${gradientVia ?? "var(--stackdiorama-orange)"} 55%, ${gradientTo ?? "var(--stackdiorama-gold)"})`);
  }
  return next;
}

function Head({ title, onClose, closeIcon, closeLabel = "Close", large, titleId }: ModalProps & { large?: boolean; titleId?: string }) {
  return (
    <div className={`flex items-start justify-between gap-[0.75rem] ${large ? "" : "[margin-bottom:0.875rem]"}`}>
      {large ? (
        <h3 id={titleId} className="m-0 [margin-bottom:0.5rem] text-[1.1875rem] [letter-spacing:-.01em]">{title}</h3>
      ) : (
        <b id={titleId}>{title}</b>
      )}
      {onClose ? (
        <button type="button" aria-label={closeLabel} onClick={onClose}
          className="inline-flex items-center justify-center w-[2.75rem] h-[2.75rem] min-w-[2.75rem] min-h-[2.75rem] [aspect-ratio:1] flex-none shrink-0 p-0 [margin-left:auto] [border:1px_solid_var(--stackdiorama-border-2)] rounded-[0.5625rem] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] cursor-pointer [font-family:var(--stackdiorama-font)] [transition:.16s] hover:[border-color:var(--stackdiorama-orange)] hover:[color:var(--stackdiorama-coral-text)] hover:-translate-y-px">
          {closeIcon ?? <CloseIcon size={20} />}
        </button>
      ) : null}
    </div>
  );
}

function Body({ description, children, actions, descriptionId }: ModalProps & { descriptionId?: string }) {
  return (
    <>
      {description ? (
        <p id={descriptionId} className="m-0 [margin-bottom:1.125rem] [color:var(--stackdiorama-muted)] text-[0.875rem] [line-height:1.65]">{description}</p>
      ) : null}
      {children}
      {actions ? (
        <div className={`flex flex-wrap items-center justify-end gap-[0.625rem] ${description || children ? "" : "[margin-top:1.125rem]"}`}>{actions}</div>
      ) : null}
    </>
  );
}

export function Modal(props: ModalProps) {
  const { open, title, description, onClose, onOpenChange, onOpen, closeOnEscape = true, closeOnBackdrop = true, className = "", attributes } = props;
  const closable = Boolean(onClose || onOpenChange);
  const { entered, requestClose } = usePanelTransition(
    open,
    closable ? () => { onClose?.(); onOpenChange?.(false); } : undefined,
    250,
    onOpen,
  );
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  useOverlayFocus(open, panelRef, {
    lockScroll: true,
    onEscape: () => { if (closeOnEscape && closable) requestClose(); },
  });
  if (!open) return null;
  return (
    <div className="fixed inset-[0] z-[100] flex items-center justify-center p-[1.125rem] [background:rgba(20,23,28,.55)] [backdrop-filter:blur(0.25rem)]"
      role="presentation" onClick={closeOnBackdrop && closable ? requestClose : undefined}>
      <div {...overlayAttributes(attributes)} ref={panelRef} tabIndex={-1} role="dialog" aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descriptionId : undefined}
        className={`stackdiorama-modal [width:min(28.75rem,100%)] rounded-[1rem] p-[1.625rem] [max-height:88dvh] overflow-auto [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [box-shadow:var(--stackdiorama-shadow-lg)] [font-family:var(--stackdiorama-font)] [transition:opacity_.25s_ease,transform_.25s_ease] outline-none ${className} ${attributes?.className ?? ""}`.trim()}
      style={panelStyle(props, {
        opacity: entered ? 1 : 0,
        transform: entered ? "none" : "translateY(-0.25rem) scale(.98)",
      })}
      onClick={(event) => { event.stopPropagation(); attributes?.onClick?.(event); }}>
      <Head {...props} large titleId={titleId} onClose={closable ? requestClose : undefined} />
      <Body {...props} descriptionId={descriptionId} />
    </div>
  </div>
  );
}

export default Modal;
