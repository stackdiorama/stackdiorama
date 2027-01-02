import { useEffect, useRef } from "react";
import type { RefObject } from "react";

const FOCUSABLE =
  "button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])";

// Open overlays in mount order. Only the topmost overlay answers Escape,
// so one press never closes a stacked Modal and Drawer together.
const overlayStack: symbol[] = [];

export function useOverlayEscape(
  open: boolean,
  onEscape: ((event: KeyboardEvent) => void) | undefined,
  enabled = true,
) {
  const handler = useRef(onEscape);
  handler.current = onEscape;
  useEffect(() => {
    if (!open || !enabled || !handler.current) return;
    const id = Symbol("stackdiorama-overlay");
    overlayStack.push(id);
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (overlayStack[overlayStack.length - 1] !== id) return;
      event.preventDefault();
      handler.current?.(event);
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      const index = overlayStack.indexOf(id);
      if (index >= 0) overlayStack.splice(index, 1);
    };
  }, [open, enabled]);
}

/**
 * Keep Tab focus inside an open overlay, move focus in on open, and
 * restore focus to the element that opened it on close.
 */
export function useFocusTrap(
  ref: RefObject<HTMLElement | null>,
  open: boolean,
  initialFocusRef?: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    if (!open) return;
    const container = ref.current;
    if (!container) return;
    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusables = () =>
      Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (element) => element.offsetParent !== null || element === document.activeElement,
      );
    const initial = initialFocusRef?.current ?? focusables()[0] ?? container;
    initial.focus({ preventScroll: true });

    function onKey(event: KeyboardEvent) {
      if (event.key !== "Tab") return;
      const items = focusables();
      if (!items.length) {
        event.preventDefault();
        container?.focus({ preventScroll: true });
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus({ preventScroll: true });
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus({ preventScroll: true });
      }
    }
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("keydown", onKey, true);
      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
    // The container identity is stable for one open cycle.
  }, [open]);
}
