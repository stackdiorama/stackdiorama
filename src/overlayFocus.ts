import { useEffect, useRef } from "react";
import type { RefObject } from "react";

const FOCUSABLE =
  "button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])";

// Open overlays and popups in mount order. Only the topmost one
// answers Escape, so a dialog opened over a drawer does not fight it
// and one Escape press never closes the whole stack. Tab trapping is
// tracked separately: a non-modal layer on top (a select inside a
// modal) must not switch the modal trap off.
const stack: object[] = [];
const trapStack: object[] = [];

// Body scroll locking is reference counted. Overlays nest and close
// out of order (a palette over a modal, an alert over a drawer), so
// the overflow saved by the first lock is restored only when the
// last lock is released; a per-overlay save/restore would unlock the
// page while another overlay is still open.
let scrollLocks = 0;
let overflowBeforeLock = "";

export function lockBodyScroll() {
  if (scrollLocks === 0) {
    overflowBeforeLock = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  scrollLocks += 1;
}

export function unlockBodyScroll() {
  if (scrollLocks === 0) return;
  scrollLocks -= 1;
  if (scrollLocks === 0) document.body.style.overflow = overflowBeforeLock;
}

/**
 * Consumer attributes for an overlay panel, minus the keys that must
 * never reach the panel element: dangerouslySetInnerHTML would
 * replace (or crash against) the rendered children, a stray children
 * or ref would hijack the panel, and aria-labelledby/describedby
 * would point the accessible name at an element the overlay does not
 * own (every panel labels itself from its title, description or
 * label prop). Spread the result before the panel's own role, aria
 * and tabIndex props so those always win.
 */
export function overlayAttributes<T extends object>(attributes: T | undefined): T {
  if (!attributes) return {} as T;
  const rest = { ...attributes } as Record<string, unknown>;
  delete rest.dangerouslySetInnerHTML;
  delete rest.children;
  delete rest.ref;
  delete rest["aria-labelledby"];
  delete rest["aria-describedby"];
  return rest as T;
}

export interface OverlayFocusOptions {
  /** Called on Escape while this overlay is the topmost open one. */
  onEscape?: (event: KeyboardEvent) => void;
  /** Selector for the control focused on open; defaults to the first
   * focusable. Pass false when the overlay focuses its own control. */
  initialFocus?: string | false;
  /** Trap Tab inside the panel. Defaults to true for modal overlays. */
  trap?: boolean;
  /** Lock body scroll while open. Reference counted across overlays. */
  lockScroll?: boolean;
}

/**
 * Modal focus behavior shared by AlertDialog, BottomSheet, Drawer, Modal
 * and CommandPalette: focus moves into the panel on open, Tab cycles
 * inside it, Escape reaches only the topmost overlay, and focus returns
 * to the element that had it before opening.
 */
export function useOverlayFocus(
  open: boolean,
  panelRef: RefObject<HTMLElement | null>,
  options: OverlayFocusOptions = {},
) {
  const token = useRef<object>({});
  const optionsRef = useRef(options);
  optionsRef.current = options;

  useEffect(() => {
    if (!open) return;
    const entry = token.current;
    // Capture the flags for this open cycle: cleanup must release
    // exactly what this effect acquired, even if the caller toggles
    // an option while the overlay stays open.
    const trap = optionsRef.current.trap !== false;
    const lockScroll = Boolean(optionsRef.current.lockScroll);
    stack.push(entry);
    if (trap) trapStack.push(entry);
    const previousFocus =
      document.activeElement instanceof HTMLElement &&
      document.activeElement !== document.body
        ? document.activeElement
        : null;

    if (lockScroll) lockBodyScroll();
    const panel = panelRef.current;
    if (panel && optionsRef.current.initialFocus !== false && !panel.contains(document.activeElement)) {
      const initial = optionsRef.current.initialFocus
        ? panel.querySelector<HTMLElement>(optionsRef.current.initialFocus)
        : null;
      const first = initial ?? panel.querySelector<HTMLElement>(FOCUSABLE);
      (first ?? panel).focus({ preventScroll: true });
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented) return;
      if (event.key === "Escape") {
        if (stack[stack.length - 1] !== entry) return;
        if (optionsRef.current.onEscape) event.preventDefault();
        optionsRef.current.onEscape?.(event);
        return;
      }
      if (event.key !== "Tab" || !trap) return;
      if (trapStack[trapStack.length - 1] !== entry) return;
      const root = panelRef.current;
      if (!root) return;
      const focusable = Array.from(
        root.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter((element) => element.offsetParent !== null || element === document.activeElement);
      event.preventDefault();
      if (focusable.length === 0) {
        root.focus({ preventScroll: true });
        return;
      }
      const index = focusable.indexOf(document.activeElement as HTMLElement);
      const next =
        index < 0
          ? event.shiftKey
            ? focusable[focusable.length - 1]
            : focusable[0]
          : focusable[
              (index + (event.shiftKey ? -1 : 1) + focusable.length) %
                focusable.length
            ];
      next.focus({ preventScroll: true });
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (lockScroll) unlockBodyScroll();
      const at = stack.indexOf(entry);
      if (at >= 0) stack.splice(at, 1);
      const trapAt = trapStack.indexOf(entry);
      if (trapAt >= 0) trapStack.splice(trapAt, 1);
      const active = document.activeElement;
      if (
        previousFocus?.isConnected &&
        (!active || active === document.body || panelRef.current?.contains(active))
      ) {
        previousFocus.focus({ preventScroll: true });
      }
    };
    // panelRef is stable; options are read through the ref.
  }, [open, panelRef]);
}

/**
 * Escape handling for non-modal popups such as Select and Popover.
 * They join the same stack as modal overlays, so one Escape press
 * closes only the topmost layer: a select opened inside a modal
 * closes first and the modal stays open until the next press.
 */
export function useEscapeLayer(
  open: boolean,
  onEscape: (event: KeyboardEvent) => void,
) {
  const token = useRef<object>({});
  const handlerRef = useRef(onEscape);
  handlerRef.current = onEscape;

  useEffect(() => {
    if (!open) return;
    const entry = token.current;
    stack.push(entry);
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      if (stack[stack.length - 1] !== entry) return;
      event.preventDefault();
      handlerRef.current(event);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      const at = stack.indexOf(entry);
      if (at >= 0) stack.splice(at, 1);
    };
  }, [open]);
}
