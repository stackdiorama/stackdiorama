import { useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, PointerEvent, ReactNode } from "react";
import { AlertIcon } from "./Icons/AlertIcon";
import { CloseIcon } from "./Icons/CloseIcon";
import { customStyle, optionalColor, safeBackground } from "./customize";
import { overlayAttributes, useOverlayFocus } from "./overlayFocus";

type Attributes = HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;

export interface AlertDialogProps {
  open: boolean;
  title: string;
  description?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Style the confirm action as destructive. Enabled by default. */
  destructive?: boolean;
  /** Icon shown next to the title. Pass null to hide the default icon. */
  icon?: ReactNode;
  onConfirm?: () => void;
  /** Called on cancel button, Escape, and backdrop click. */
  onCancel?: () => void;
  /** Alias for onCancel, matching the Modal convention. Both fire if given. */
  onClose?: () => void;
  /** Called with false on confirm, cancel, Escape, and backdrop click. */
  onOpenChange?: (open: boolean) => void;
  closeOnBackdrop?: boolean;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  attributes?: Attributes;
}

/**
 * Confirmation dialog for destructive actions. Cancel receives focus
 * first so an accidental Enter never confirms the destructive action.
 */
export function AlertDialog(props: AlertDialogProps) {
  const {
    open, title, description, confirmLabel = "Delete", cancelLabel = "Cancel",
    destructive = true, icon, onConfirm, onCancel, onClose, onOpenChange,
    closeOnBackdrop = true, color, background, gradient, gradientFrom,
    gradientTo, radius = 16, children, className = "", style, attributes,
  } = props;
    const panelRef = useRef<HTMLDivElement>(null);
    const titleId = useId();
  const descriptionId = useId();
  const cancel = () => {
    onCancel?.();
    onClose?.();
    onOpenChange?.(false);
  };
  const confirm = () => {
    onConfirm?.();
    onOpenChange?.(false);
  };
  // Cancel is the safe default: it receives focus first, Tab stays
  // inside the dialog, and focus returns to the opener on close.
  useOverlayFocus(open, panelRef, {
    lockScroll: true,
    onEscape: () => cancel(),
    initialFocus: ".stackdiorama-alert-dialog__cancel",
  });

  if (!open) return null;
  return (
    <div
      className="stackdiorama-alert-dialog__backdrop fixed inset-[0] z-[70] grid [place-items:center] p-[1rem] [background:rgba(16,20,26,.55)] [backdrop-filter:blur(0.375rem)]"
      role="presentation"
      onClick={closeOnBackdrop ? cancel : undefined}
    >
      <div
        {...overlayAttributes(attributes)}
        ref={panelRef}
        tabIndex={-1}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        className={`stackdiorama-alert-dialog [width:min(27.5rem,100%)] p-[1.25rem] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [box-shadow:0_1.5rem_3.75rem_rgba(0,0,0,.28)] [font-family:var(--stackdiorama-font)] ${className} ${attributes?.className ?? ""}`.trim()}
        style={customStyle(
          { background: safeBackground(background), color: optionalColor(color), borderRadius: radius, ...attributes?.style },
          { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius },
          style,
        )}
        onClick={(event) => {
          event.stopPropagation();
          attributes?.onClick?.(event);
        }}
      >
        <div className="flex items-start gap-[0.75rem]">
          {icon !== null ? (
            <span
              aria-hidden="true"
              className="grid [place-items:center] flex-none w-[2.5rem] h-[2.5rem] rounded-full [font-size:var(--stackdiorama-icon-md)]"
              style={{
                background: safeBackground(destructive ? "rgba(248, 81, 73, .14)" : "var(--stackdiorama-surface-2, var(--stackdiorama-surface2))"),
                color: optionalColor(destructive ? "var(--stackdiorama-danger, #d92d20)" : "var(--stackdiorama-muted)"),
              }}
            >
              {icon ?? <AlertIcon />}
            </span>
          ) : null}
          <div className="min-w-0">
            <strong id={titleId} className="block [font-size:var(--stackdiorama-font-size-lg)] leading-tight">{title}</strong>
            {description ? (
              <p
                id={descriptionId}
                className="m-0 [margin-top:0.375rem] [color:var(--stackdiorama-muted)] [font-size:var(--stackdiorama-font-size-sm)] leading-relaxed"
              >
                {description}
              </p>
            ) : null}
          </div>
        </div>
        {children}
        <div className="flex justify-end gap-[0.625rem] [margin-top:1.25rem]">
          <button
            type="button"
            onClick={cancel}
            className="stackdiorama-alert-dialog__cancel [font:inherit] font-semibold rounded-[0.625rem] px-[1.125rem] py-[0.625rem] cursor-pointer [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)]"
            style={{ border: "0.0625rem solid var(--stackdiorama-border)" }}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={confirm}
            className="stackdiorama-alert-dialog__confirm [font:inherit] font-semibold rounded-[0.625rem] px-[1.125rem] py-[0.625rem] cursor-pointer border-none"
            style={{
              background: safeBackground(destructive ? "var(--stackdiorama-danger, #d92d20)" : "var(--stackdiorama-coral)"),
              color: "var(--stackdiorama-on-coral, #fff)",
            }}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export interface BottomSheetChoice {
  /** Stable id reported to onSelect. Defaults to the choice index. */
  id?: string;
  label: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  destructive?: boolean;
  disabled?: boolean;
}

export interface BottomSheetProps {
  open: boolean;
  title?: string;
  /** Choices listed in the sheet. Custom content can go in children instead. */
  choices?: BottomSheetChoice[];
  onSelect?: (choice: BottomSheetChoice) => void;
  /** Called on close button, Escape, backdrop click, and drag down. */
  onClose?: () => void;
  /** Alias for onClose, matching the AlertDialog convention. Both fire if given. */
  onCancel?: () => void;
  /** Called with false on select, close button, Escape, backdrop, and drag down. */
  onOpenChange?: (open: boolean) => void;
  closeLabel?: string;
  showCloseButton?: boolean;
  /** Close after dragging the handle down past this many pixels. */
  dragCloseDistance?: number;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  attributes?: Attributes;
}

/**
 * Choices sliding up from the bottom of the screen, for mobile.
 * Drag the handle down, tap the backdrop, or press Escape to close.
 */
export function BottomSheet(props: BottomSheetProps) {
  const {
    open, title, choices = [], onSelect, onClose, onCancel, onOpenChange, closeLabel = "Close",
    showCloseButton = true, dragCloseDistance = 80, color, background,
    gradient, gradientFrom, gradientTo, radius = 14, children,
    className = "", style, attributes,
  } = props;
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const [entered, setEntered] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const dragStart = useRef<number | null>(null);
  const hasCloseHandler = Boolean(onClose || onCancel || onOpenChange);
  const close = () => {
    onClose?.();
    onCancel?.();
    onOpenChange?.(false);
  };
  const select = (choice: BottomSheetChoice) => {
    onSelect?.(choice);
    onOpenChange?.(false);
  };
  useOverlayFocus(open, panelRef, { lockScroll: true, onEscape: () => close() });

  useEffect(() => {
    if (!open) {
      setEntered(false);
      setDragOffset(0);
      return;
    }
    const frame = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(frame);
  }, [open]);

  if (!open) return null;

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    dragStart.current = event.clientY;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (dragStart.current === null) return;
    setDragOffset(Math.max(0, event.clientY - dragStart.current));
  };
  const onPointerUp = () => {
    if (dragStart.current === null) return;
    dragStart.current = null;
    // Space behavior: drag the grip down past the threshold, or tap it.
    if (dragOffset > dragCloseDistance || dragOffset === 0) close();
    setDragOffset(0);
  };

  return (
    <div
      className="stackdiorama-bottom-sheet__backdrop fixed inset-[0] z-[70] [background:rgba(16,20,26,.55)] [backdrop-filter:blur(0.375rem)]"
      role="presentation"
      onClick={close}
    >
      <div
        {...overlayAttributes(attributes)}
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-label={title ? undefined : "Choices"}
        className={`stackdiorama-bottom-sheet fixed left-[0] right-[0] bottom-[0] mx-auto [width:min(35rem,100%)] max-h-[86dvh] overflow-y-auto px-[1.25rem] pb-[calc(1.25rem+env(safe-area-inset-bottom))] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [box-shadow:0_-1.125rem_2.75rem_rgba(0,0,0,.24)] [font-family:var(--stackdiorama-font)] ${className} ${attributes?.className ?? ""}`.trim()}
        style={customStyle(
          {
            background: safeBackground(background),
            color: optionalColor(color),
            borderTopLeftRadius: radius,
            borderTopRightRadius: radius,
            transform: entered ? `translateY(${dragOffset}px)` : "translateY(100%)",
            transition: dragStart.current === null ? "transform .25s ease" : "none",
            ...attributes?.style,
          },
          { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo },
          style,
        )}
        onClick={(event) => {
          event.stopPropagation();
          attributes?.onClick?.(event);
        }}
      >
          <button
            type="button"
            className="stackdiorama-bottom-sheet__handle grid w-full [place-items:center] border-0 bg-transparent pt-[0.625rem] pb-[0.375rem] cursor-grab active:cursor-grabbing [touch-action:none]"
            aria-label="Drag down or tap to close the sheet"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onClick={(event) => {
            // Pointer tap already closed in onPointerUp; a keyboard
            // activation (detail 0) closes here.
            if (event.detail === 0) close();
          }}
        >
            <span aria-hidden="true" className="block w-[2.75rem] h-[0.3125rem] rounded-full [background:var(--stackdiorama-border-2,var(--stackdiorama-border))]" />
          </button>
        {title || (showCloseButton && hasCloseHandler) ? (
          <div className="flex items-center justify-between [margin-bottom:0.625rem]">
            {title ? <strong id={titleId} className="[font-size:var(--stackdiorama-font-size-lg)]">{title}</strong> : <span />}
            {showCloseButton && hasCloseHandler ? (
              <button
                type="button"
                aria-label={closeLabel}
                onClick={close}
                className="stackdiorama-bottom-sheet__close inline-flex items-center justify-center w-[2.375rem] h-[2.375rem] min-w-[2.375rem] min-h-[2.375rem] flex-none rounded-[0.625rem] p-0 [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] cursor-pointer [font:inherit] [font-size:var(--stackdiorama-icon-md)]"
                style={{ border: "0.0625rem solid var(--stackdiorama-border)" }}
              >
                <CloseIcon />
              </button>
            ) : null}
          </div>
        ) : null}
        {choices.length > 0 ? (
          <div className="stackdiorama-bottom-sheet__choices grid gap-[0.375rem]" role="listbox" aria-label={title ?? "Choices"}>
            {choices.map((choice, index) => (
              <button
                key={choice.id ?? index}
                type="button"
                role="option"
                aria-selected={false}
                disabled={choice.disabled}
                onClick={() => select({ ...choice, id: choice.id ?? String(index) })}
                className="stackdiorama-bottom-sheet__choice flex items-center gap-[0.75rem] w-full text-left [font:inherit] rounded-[0.75rem] px-[0.875rem] py-[0.75rem] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 [background:var(--stackdiorama-surface-2,var(--stackdiorama-surface2))]"
                style={{
                  border: "0.0625rem solid var(--stackdiorama-border)",
                  color: optionalColor(choice.destructive ? "var(--stackdiorama-danger, #d92d20)" : "var(--stackdiorama-text)"),
                }}
              >
                {choice.icon ? (
                  <span aria-hidden="true" className="inline-flex flex-none [font-size:var(--stackdiorama-icon-md)]">
                    {choice.icon}
                  </span>
                ) : null}
                <span className="min-w-0">
                  <span className="block font-semibold">{choice.label}</span>
                  {choice.description ? (
                    <span className="block [font-size:var(--stackdiorama-font-size-sm)] [color:var(--stackdiorama-muted)]">
                      {choice.description}
                    </span>
                  ) : null}
                </span>
              </button>
            ))}
          </div>
        ) : null}
        {children}
      </div>
    </div>
  );
}

export default AlertDialog;
