import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, KeyboardEvent, MouseEvent, PointerEvent, ReactNode } from "react";
import { ChevronDownIcon } from "./Icons/ChevronDownIcon";
import { customStyle, optionalColor, safeBackground } from "./customize";

export interface DropdownMenuItem {
  id?: string;
  label: string;
  icon?: ReactNode;
  shortcut?: string;
  description?: string;
  disabled?: boolean;
  destructive?: boolean;
  onSelect?: (item: DropdownMenuItem) => void;
}

export type DropdownMenuEntry =
  | DropdownMenuItem
  | { type: "separator"; id?: string }
  | { type: "group"; label: string; items: DropdownMenuItem[] };

export interface DropdownMenuProps {
  items: DropdownMenuEntry[];
  /** Trigger content. Defaults to a button showing `label`. */
  children?: ReactNode;
  /** Alias for trigger content; `children` wins when both are set. */
  trigger?: ReactNode;
  label?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Fires once when the menu opens. Not fired for `defaultOpen`. */
  onOpen?: () => void;
  /** Fires once when the menu closes, after `onSelect` for a picked item. */
  onClose?: () => void;
  onSelect?: (item: DropdownMenuItem) => void;
  align?: "start" | "end";
  disabled?: boolean;
  closeOnSelect?: boolean;
  ariaLabel?: string;
  /** Accessible name for the trigger, for icon-only `children`. */
  triggerAriaLabel?: string;
  /** Applied to the trigger button and the menu panel. */
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  /** Wrapper element. `style` and `attributes` also target the wrapper. */
  className?: string;
  triggerClassName?: string;
  menuClassName?: string;
  style?: CSSProperties;
  triggerStyle?: CSSProperties;
  menuStyle?: CSSProperties;
  id?: string;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
}

export interface ContextMenuProps {
  items: DropdownMenuEntry[];
  /** Area that opens the menu on right click. */
  children?: ReactNode;
  /** Alias for the right-click area; `children` wins when both are set. */
  trigger?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Fires once when the menu opens. Not fired for `defaultOpen`. */
  onOpen?: () => void;
  /** Fires once when the menu closes, after `onSelect` for a picked item. */
  onClose?: () => void;
  onSelect?: (item: DropdownMenuItem) => void;
  disabled?: boolean;
  closeOnSelect?: boolean;
  ariaLabel?: string;
  /** Applied to the right-click area and the menu panel. */
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  /** Right-click area element. `style` and `attributes` also target it. */
  className?: string;
  menuClassName?: string;
  style?: CSSProperties;
  menuStyle?: CSSProperties;
  id?: string;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
}

function flatItems(items: DropdownMenuEntry[]): DropdownMenuItem[] {
  const flat: DropdownMenuItem[] = [];
  for (const entry of items) {
    if ("type" in entry && entry.type === "group") flat.push(...entry.items);
    else if (!("type" in entry)) flat.push(entry);
  }
  return flat;
}

interface MenuListProps {
  items: DropdownMenuEntry[];
  menuId: string;
  ariaLabel?: string;
  className: string;
  style?: CSSProperties;
  menuRef: React.RefObject<HTMLDivElement | null>;
  /** Custom text color for non-destructive items. */
  color?: string;
  onPick: (item: DropdownMenuItem) => void;
  onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void;
}

function MenuList({ items, menuId, ariaLabel, className, style, menuRef, color, onPick, onKeyDown }: MenuListProps) {
  const flat = flatItems(items);
  let index = -1;

  function renderItem(item: DropdownMenuItem) {
    index += 1;
    const itemIndex = index;
    return (
      <button
        key={item.id ?? `${item.label}-${itemIndex}`}
        type="button"
        role="menuitem"
        data-menu-index={itemIndex}
        disabled={item.disabled}
        aria-disabled={item.disabled || undefined}
        className={[
          "stackdiorama-dropdown-menu__item flex w-full items-center gap-[0.625rem] border-0 bg-transparent text-left [font:inherit] text-[0.875rem] font-semibold [padding:0.625rem_0.6875rem] min-h-[2.625rem] [border-radius:0.4375rem] cursor-pointer outline-none",
          "hover:[background:var(--stackdiorama-surface-2)] focus-visible:[background:var(--stackdiorama-surface-2)] disabled:cursor-not-allowed disabled:opacity-50",
          item.destructive ? "[color:var(--stackdiorama-danger)]" : "[color:var(--stackdiorama-text)]",
        ].join(" ")}
        style={color && !item.destructive ? { color: optionalColor(color) } : undefined}
        onClick={() => onPick(item)}
      >
        {item.icon ? <span className="flex-none [color:var(--stackdiorama-muted)] [&_svg]:block [&_svg]:h-[1.0625rem] [&_svg]:w-[1.0625rem]" style={item.destructive ? { color: "var(--stackdiorama-danger)" } : undefined} aria-hidden="true">{item.icon}</span> : null}
        <span className="min-w-0 flex-1">
          <span className="block truncate">{item.label}</span>
          {item.description ? (
            <span className="block truncate text-[0.8125rem] [color:var(--stackdiorama-muted)]">{item.description}</span>
          ) : null}
        </span>
        {item.shortcut ? (
          <kbd className="ml-auto flex-none [font-family:var(--stackdiorama-font-mono)] text-[0.65625rem] [background:var(--stackdiorama-surface-2)] [border:1px_solid_var(--stackdiorama-border-2)] [border-bottom-width:2px] [border-radius:0.3125rem] [padding:0.0625rem_0.3125rem] [color:var(--stackdiorama-muted)]">
            {item.shortcut}
          </kbd>
        ) : null}
      </button>
    );
  }

  return (
    <div
      ref={menuRef}
      id={menuId}
      role="menu"
      aria-label={ariaLabel}
      aria-orientation="vertical"
      className={`stackdiorama-dropdown-menu z-50 [min-width:min(14.375rem,calc(100vw-2rem))] [max-width:min(20.625rem,calc(100vw-2rem))] [max-height:min(24rem,calc(100dvh-2rem))] overflow-y-auto p-[0.375rem] [border:1px_solid_var(--stackdiorama-border)] [border-radius:0.6875rem] [background:var(--stackdiorama-surface)] [box-shadow:var(--stackdiorama-shadow-lg)] [font-family:var(--stackdiorama-font)] ${className}`.trim()}
      style={style}
      onKeyDown={onKeyDown}
      data-item-count={flat.length}
    >
      {items.map((entry, entryIndex) => {
        if ("type" in entry && entry.type === "separator") {
          return (
            <div
              key={entry.id ?? `separator-${entryIndex}`}
              role="separator"
              className="stackdiorama-dropdown-menu__separator [margin:0.375rem_0.25rem] [border-top:1px_solid_var(--stackdiorama-border)]"
            />
          );
        }
        if ("type" in entry && entry.type === "group") {
          return (
            <div key={`group-${entry.label}-${entryIndex}`} role="group" aria-label={entry.label}>
              <p className="m-0 [padding:0.5rem_0.6875rem_0.25rem] text-[0.6875rem] font-extrabold uppercase [letter-spacing:0.06em] [color:var(--stackdiorama-faint)]">
                {entry.label}
              </p>
              {entry.items.map(renderItem)}
            </div>
          );
        }
        return renderItem(entry);
      })}
    </div>
  );
}

function useMenuKeys(
  items: DropdownMenuEntry[],
  menuRef: React.RefObject<HTMLDivElement | null>,
  close: (refocus: boolean) => void,
) {
  const flat = useMemo(() => flatItems(items), [items]);

  const focusAt = useCallback((start: number, step: 1 | -1) => {
    for (let i = start; i >= 0 && i < flat.length; i += step) {
      if (!flat[i].disabled) {
        menuRef.current
          ?.querySelector<HTMLElement>(`[data-menu-index="${i}"]`)
          ?.focus();
        return;
      }
    }
  }, [flat, menuRef]);

  const focusFirst = useCallback(() => focusAt(0, 1), [focusAt]);
  const focusLast = useCallback(() => focusAt(flat.length - 1, -1), [flat.length, focusAt]);

  const onKeyDown = useCallback((event: KeyboardEvent<HTMLDivElement>) => {
    const active = document.activeElement as HTMLElement | null;
    const current = Number(active?.dataset.menuIndex ?? -1);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (current < 0 || current >= flat.length - 1) focusFirst();
      else focusAt(current + 1, 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (current <= 0) focusLast();
      else focusAt(current - 1, -1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusFirst();
    } else if (event.key === "End") {
      event.preventDefault();
      focusLast();
    } else if (event.key === "Escape") {
      event.preventDefault();
      close(true);
    } else if (event.key === "Tab") {
      close(false);
    } else if (event.key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
      const letter = event.key.toLowerCase();
      const order = flat.map((_, i) => (current + 1 + i) % flat.length);
      const match = order.find((i) => !flat[i].disabled && flat[i].label.toLowerCase().startsWith(letter));
      if (match !== undefined) focusAt(match, 1);
    }
  }, [flat, focusAt, focusFirst, focusLast, close]);

  return { focusFirst, focusLast, onKeyDown };
}

/**
 * Actions menu with group labels, separators, keyboard shortcuts and
 * destructive actions. Controlled with `open` + `onOpenChange`, or
 * uncontrolled with `defaultOpen`. Arrow keys move, Escape closes.
 */
export function DropdownMenu({
  items, children, trigger, label = "Actions", open, defaultOpen = false, onOpenChange,
  onOpen, onClose, onSelect, align = "start", disabled = false, closeOnSelect = true,
  ariaLabel, triggerAriaLabel,
  color, background, gradient, gradientFrom, gradientTo, radius,
  className = "", triggerClassName = "", menuClassName = "",
  style, triggerStyle, menuStyle, id, attributes,
}: DropdownMenuProps) {
  const generatedId = useId();
  const menuId = id ?? `${generatedId}-menu`;
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = open ?? internalOpen;
  const rootRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const focusTarget = useRef<"first" | "last" | null>(null);
  const wasOpen = useRef(false);

  const setOpen = useCallback((next: boolean) => {
    if (disabled && next) return;
    if (next === isOpen) return;
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
    if (next) onOpen?.();
    else onClose?.();
  }, [disabled, open, isOpen, onOpenChange, onOpen, onClose]);

  const close = useCallback((refocus: boolean) => {
    setOpen(false);
    if (refocus) triggerRef.current?.focus();
  }, [setOpen]);

  const { focusFirst, focusLast, onKeyDown } = useMenuKeys(items, menuRef, close);

  useEffect(() => {
    if (!isOpen) { wasOpen.current = false; return; }
    if (!wasOpen.current) {
      if (focusTarget.current === "first") focusFirst();
      else if (focusTarget.current === "last") focusLast();
    }
    wasOpen.current = true;
    focusTarget.current = null;
    function onPointerDown(event: globalThis.MouseEvent | TouchEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [isOpen, setOpen, focusFirst, focusLast]);

  function pick(item: DropdownMenuItem) {
    if (item.disabled) return;
    item.onSelect?.(item);
    onSelect?.(item);
    if (closeOnSelect) close(true);
  }

  function onTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      focusTarget.current = event.key === "ArrowDown" ? "first" : "last";
      if (isOpen) {
        if (focusTarget.current === "first") focusFirst();
        else focusLast();
        focusTarget.current = null;
      } else {
        setOpen(true);
      }
    } else if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      setOpen(false);
    }
  }

  return (
    <span
      {...attributes}
      ref={rootRef}
      className={`stackdiorama-dropdown-menu-root relative inline-block [font-family:var(--stackdiorama-font)] ${isOpen ? "stackdiorama-dropdown-menu--open" : ""} ${attributes?.className ?? ""} ${className}`.trim()}
      data-open={isOpen || undefined}
      style={{ position: "relative", display: "inline-block", ...attributes?.style, ...style }}
    >
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-label={triggerAriaLabel}
        className={`stackdiorama-dropdown-menu__trigger inline-flex items-center [gap:var(--stackdiorama-space-2)] [padding:var(--stackdiorama-space-2)_var(--stackdiorama-space-3)] [border:1px_solid_var(--stackdiorama-border)] [border-radius:var(--stackdiorama-radius)] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [font:inherit] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${triggerClassName}`.trim()}
        style={customStyle(undefined, { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius }, triggerStyle)}
        onClick={() => setOpen(!isOpen)}
        onKeyDown={onTriggerKeyDown}
      >
        {children ?? trigger ?? label}
        <ChevronDownIcon size={16} />
      </button>
      {isOpen ? (
        <MenuList
          items={items}
          menuId={menuId}
          ariaLabel={ariaLabel ?? label}
          className={`absolute top-[calc(100%+0.5rem)] ${align === "end" ? "right-0" : "left-0"} ${menuClassName}`}
          style={customStyle(undefined, { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius }, menuStyle)}
          menuRef={menuRef}
          color={color}
          onPick={pick}
          onKeyDown={onKeyDown}
        />
      ) : null}
    </span>
  );
}

/**
 * Right-click actions menu for a selected item or area. Also opens with
 * Shift+F10 or the ContextMenu key while the area is focused.
 */
export function ContextMenu({
  items, children, trigger, open, defaultOpen = false, onOpenChange, onOpen, onClose, onSelect,
  disabled = false, closeOnSelect = true, ariaLabel = "Context actions",
  color, background, gradient, gradientFrom, gradientTo, radius,
  className = "", menuClassName = "", style, menuStyle, id, attributes,
}: ContextMenuProps) {
  const generatedId = useId();
  const menuId = id ?? `${generatedId}-menu`;
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = open ?? internalOpen;
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  const pressTimer = useRef<number | undefined>(undefined);
  const pressPoint = useRef<{ x: number; y: number } | null>(null);
  const longPressed = useRef(false);

  const setOpen = useCallback((next: boolean) => {
    if (disabled && next) return;
    if (next === isOpen) return;
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
    if (next) onOpen?.();
    else onClose?.();
  }, [disabled, open, isOpen, onOpenChange, onOpen, onClose]);

  const close = useCallback((refocus: boolean) => {
    setOpen(false);
    if (refocus) rootRef.current?.focus();
  }, [setOpen]);

  useEffect(() => () => window.clearTimeout(pressTimer.current), []);

  const { focusFirst, onKeyDown } = useMenuKeys(items, menuRef, close);

  useEffect(() => {
    if (!isOpen) { wasOpen.current = false; return; }
    if (!wasOpen.current) focusFirst();
    wasOpen.current = true;
    function onPointerDown(event: globalThis.MouseEvent | TouchEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) setOpen(false);
    }
    function onScroll() {
      setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onScroll);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
    };
  }, [isOpen, setOpen, focusFirst]);

  function openAt(x: number, y: number) {
    const menuWidth = 240;
    const menuHeight = Math.min(360, 48 + flatItems(items).length * 40);
    setPosition({
      x: Math.max(8, Math.min(x, window.innerWidth - menuWidth - 8)),
      y: Math.max(8, Math.min(y, window.innerHeight - menuHeight - 8)),
    });
    setOpen(true);
  }

  // Space behavior: right-click or long-press opens the menu. A touch
  // held still for 500ms opens it; moving, lifting, or cancelling the
  // press abandons it, and the click after a long press is swallowed.
  function cancelPress() {
    window.clearTimeout(pressTimer.current);
    pressTimer.current = undefined;
    pressPoint.current = null;
  }
  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    attributes?.onPointerDown?.(event);
    if (disabled || event.pointerType === "mouse" || isOpen) return;
    if ((event.target as HTMLElement).closest("button, a, input, select, textarea")) return;
    pressPoint.current = { x: event.clientX, y: event.clientY };
    window.clearTimeout(pressTimer.current);
    pressTimer.current = window.setTimeout(() => {
      const point = pressPoint.current;
      pressTimer.current = undefined;
      if (!point) return;
      longPressed.current = true;
      openAt(point.x, point.y);
    }, 500);
  }
  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    attributes?.onPointerMove?.(event);
    const point = pressPoint.current;
    if (point && Math.hypot(event.clientX - point.x, event.clientY - point.y) > 10) cancelPress();
  }

  function onContextMenu(event: MouseEvent<HTMLDivElement>) {
    attributes?.onContextMenu?.(event);
    if (disabled || event.defaultPrevented) return;
    event.preventDefault();
    openAt(event.clientX, event.clientY);
  }

  function onAreaKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    attributes?.onKeyDown?.(event);
    if (disabled || event.defaultPrevented) return;
    if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === "ContextMenu" || (event.shiftKey && event.key === "F10")) {
      event.preventDefault();
      const rect = rootRef.current?.getBoundingClientRect();
      openAt(rect ? rect.left + 16 : 16, rect ? rect.top + 16 : 16);
    }
  }

  function pick(item: DropdownMenuItem) {
    if (item.disabled) return;
    item.onSelect?.(item);
    onSelect?.(item);
    if (closeOnSelect) close(true);
  }

  return (
    <div
      {...attributes}
      ref={rootRef}
      tabIndex={attributes?.tabIndex ?? (disabled ? undefined : 0)}
      aria-haspopup="menu"
      aria-expanded={isOpen}
      aria-controls={menuId}
      className={`stackdiorama-context-menu [font-family:var(--stackdiorama-font)] ${isOpen ? "stackdiorama-context-menu--open" : ""} ${attributes?.className ?? ""} ${className}`.trim()}
      data-open={isOpen || undefined}
      style={customStyle({ ...attributes?.style }, { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius }, style)}
      onContextMenu={onContextMenu}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={(event) => { attributes?.onPointerUp?.(event); cancelPress(); }}
      onPointerCancel={(event) => { attributes?.onPointerCancel?.(event); cancelPress(); }}
      onClickCapture={(event) => {
        if (longPressed.current) {
          longPressed.current = false;
          event.preventDefault();
          event.stopPropagation();
        }
      }}
      onKeyDown={onAreaKeyDown}
    >
      {children ?? trigger}
      {isOpen ? (
        <MenuList
          items={items}
          menuId={menuId}
          ariaLabel={ariaLabel}
          className={`fixed ${menuClassName}`}
          style={customStyle({ left: position.x, top: position.y }, { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius }, menuStyle)}
          menuRef={menuRef}
          color={color}
          onPick={pick}
          onKeyDown={onKeyDown}
        />
      ) : null}
    </div>
  );
}

export default DropdownMenu;
