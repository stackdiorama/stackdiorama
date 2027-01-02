import { useEffect, useRef, useState } from "react";
import type {
  CSSProperties, HTMLAttributes, KeyboardEvent, MouseEvent, PointerEvent, ReactNode,
} from "react";
import { TrashIcon } from "./Icons/TrashIcon";

import { customStyle, optionalColor, safeBackground, safeStyleValue } from "./customize";

export type CartListVariant = "card" | "plain" | "divided";
export type CartListSize = "sm" | "md" | "lg";

type DataAttributes = Record<`data-${string}`, string | number | boolean | undefined>;

export interface CartItem {
  id: string;
  title?: string;
  subtitle?: string;
  /** Pre-formatted price. Wins over `priceAmount` when both are set. */
  price?: ReactNode;
  /** Numeric unit price, formatted with the list `currency`/`locale`. */
  priceAmount?: number;
  /** ISO currency code for this item. Overrides the list `currency`. */
  currency?: string;
  quantity?: number;
  /** Per-item quantity bounds/step. Override the list-level props. */
  minQuantity?: number;
  maxQuantity?: number;
  quantityStep?: number;
  artwork?: string;
  artworkAlt?: string;
  /** Disabled rows cannot be swiped, deleted, or quantity-stepped. */
  disabled?: boolean;
  /** Row class name, merged with the list `rowClassName`. */
  className?: string;
  /** Row style, merged over the list `rowStyle`. */
  style?: CSSProperties;
  /** Extra attributes for this row element. */
  attributes?: HTMLAttributes<HTMLDivElement> & DataAttributes;
  /** Custom row content. Overrides the title/subtitle/price layout. */
  content?: ReactNode;
}

export interface CartListFooterContext {
  items: CartItem[];
  /** Sum of `priceAmount * quantity` over items that carry a numeric price. */
  total: number;
  formattedTotal: ReactNode;
}

export interface CartListProps {
  /** Controlled items. Removing calls onDelete/onRemove; the parent drops the item. */
  items?: CartItem[];
  /** Uncontrolled items. The list removes deleted items itself. */
  defaultItems?: CartItem[];
  /** Custom row content per item. Overrides item.content and the default layout. */
  renderItem?: (item: CartItem, index: number) => ReactNode;
  /** Called after the remove animation finishes. */
  onDelete?: (item: CartItem) => void;
  /** Alias of onDelete; both fire when both are provided. */
  onRemove?: (item: CartItem) => void;
  /** Called when the quantity stepper changes an item quantity. */
  onQuantityChange?: (item: CartItem, quantity: number) => void;
  /** Called after onQuantityChange when the increase control is used. */
  onIncrement?: (item: CartItem, quantity: number) => void;
  /** Called after onQuantityChange when the decrease control is used. */
  onDecrement?: (item: CartItem, quantity: number) => void;
  /** Called with the remaining items after an uncontrolled change. */
  onChange?: (items: CartItem[]) => void;
  /** Called when a row snaps open (the item) or closed (null). */
  onOpenChange?: (item: CartItem | null) => void;
  /**
   * Called when a row is clicked or activated with Enter/Space. Clicks on
   * interactive row content (buttons, inputs, links) and swipe drags do
   * not trigger it.
   */
  onItemClick?: (item: CartItem, event: MouseEvent<HTMLDivElement> | KeyboardEvent<HTMLDivElement>) => void;
  /** Called from the checkout button with the items and numeric total. */
  onCheckout?: (items: CartItem[], total: number, event: MouseEvent<HTMLButtonElement>) => void;
  /** Called from the clear button. Uncontrolled lists also empty themselves. */
  onClear?: (items: CartItem[]) => void;
  /** Called from the empty-state action button. */
  onEmptyAction?: (event: MouseEvent<HTMLButtonElement>) => void;
  /** Row surface style. Defaults to "card" (the original bordered rows). */
  variant?: CartListVariant;
  /** Row density. Defaults to "md" (the original metrics). */
  size?: CartListSize;
  /** Disables swipe, delete, quantity, clear, and checkout controls. */
  disabled?: boolean;
  /** Optional header shown above the rows (and above the empty state). */
  title?: ReactNode;
  /** Header icon. Without a title it is used as the empty-state icon. */
  icon?: ReactNode;
  /** Visible delete button label, or a function per item. Pass "" for icon-only. */
  deleteLabel?: string | ((item: CartItem) => string);
  /** Delete button icon. Pass null to hide it. Defaults to a trash icon. */
  deleteIcon?: ReactNode;
  /** Width in pixels of the revealed delete button. */
  deleteWidth?: number;
  /** Swipe distance in pixels past which the row snaps open. Defaults to half the delete width. */
  threshold?: number;
  deleteColor?: string;
  deleteTextColor?: string;
  deleteClassName?: string;
  deleteStyle?: CSSProperties;
  /** Set false to remove the delete button and every delete affordance. */
  showDelete?: boolean;
  /** Set false to disable swipe; the delete button stays keyboard reachable. */
  swipeEnabled?: boolean;
  /**
   * Quantity stepper visibility. Defaults to showing it on rows that carry
   * a `quantity`; set true to show it on every row (starting at 1), or
   * false to hide it everywhere.
   */
  quantityControls?: boolean;
  /** Lowest quantity the stepper allows. Defaults to 0. */
  minQuantity?: number;
  /** Highest quantity the stepper allows. Unbounded by default. */
  maxQuantity?: number;
  /** Stepper increment. Defaults to 1. */
  quantityStep?: number;
  /** Render an editable quantity input instead of a static count. */
  quantityEditable?: boolean;
  decreaseLabel?: string | ((item: CartItem) => string);
  increaseLabel?: string | ((item: CartItem) => string);
  quantityLabel?: string | ((item: CartItem) => string);
  decreaseIcon?: ReactNode;
  increaseIcon?: ReactNode;
  /** ISO currency code used to format `priceAmount` values. Defaults to "USD". */
  currency?: string;
  /** Locale used to format `priceAmount` values. Defaults to the runtime locale. */
  locale?: string;
  /** Custom price formatter. Receives no item for the subtotal. */
  formatPrice?: (amount: number, item?: CartItem) => ReactNode;
  /** Show unit prices (default) or quantity-multiplied line totals. */
  priceDisplay?: "unit" | "lineTotal";
  /** Show the subtotal row. Defaults to on when a checkout button is shown
   *  and at least one item carries a numeric price. */
  showSubtotal?: boolean;
  subtotalLabel?: ReactNode;
  /** Show the checkout button. Defaults to on when `onCheckout` is provided. */
  showCheckout?: boolean;
  checkoutLabel?: ReactNode;
  checkoutIcon?: ReactNode;
  checkoutDisabled?: boolean;
  /** Show a clear-cart button in the footer. */
  showClear?: boolean;
  clearLabel?: ReactNode;
  clearIcon?: ReactNode;
  /** Custom footer content. Overrides the subtotal/checkout/clear layout. */
  footer?: ReactNode;
  /** Custom footer renderer. Overrides the subtotal/checkout/clear layout. */
  renderFooter?: (context: CartListFooterContext) => ReactNode;
  footerClassName?: string;
  footerStyle?: CSSProperties;
  /** Shown when the list is empty. Overrides the empty text/icon/action. */
  emptyState?: ReactNode;
  /** Empty-state heading text. Defaults to "Your cart is empty." */
  emptyText?: string;
  /** Alias of emptyText; emptyText wins when both are set. */
  placeholder?: string;
  emptyDescription?: ReactNode;
  emptyIcon?: ReactNode;
  /** Renders an empty-state action button when set. */
  emptyActionLabel?: ReactNode;
  emptyClassName?: string;
  emptyStyle?: CSSProperties;
  background?: string;
  color?: string;
  radius?: number | string;
  gap?: number;
  rowClassName?: string;
  rowStyle?: CSSProperties;
  /** Extra attributes for every row, or a function per item. */
  rowAttributes?: (HTMLAttributes<HTMLDivElement> & DataAttributes)
    | ((item: CartItem, index: number) => HTMLAttributes<HTMLDivElement> & DataAttributes);
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & DataAttributes;
  className?: string;
  style?: CSSProperties;
  "aria-label"?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

interface DragState {
  id: string;
  pointerId: number;
  startX: number;
  startOffset: number;
  moved: boolean;
}

const SIZE_METRICS: Record<CartListSize, {
  padding: string; rowGap: string; artwork: string; artworkRadius: string;
  titleSize: string; subtitleSize: string; titleMinWidth: string;
  stepperButtonWidth: string; stepperButtonHeight: string; quantityWidth: string;
  priceMinWidth: string; priceSize: string; deleteIconSize: number;
}> = {
  sm: {
    padding: "0.5rem 0.625rem", rowGap: "0.625rem", artwork: "2.75rem", artworkRadius: "0.4375rem",
    titleSize: "0.8125rem", subtitleSize: "0.71875rem", titleMinWidth: "6.875rem",
    stepperButtonWidth: "1.875rem", stepperButtonHeight: "2rem", quantityWidth: "1.875rem",
    priceMinWidth: "4rem", priceSize: "0.8125rem", deleteIconSize: 18,
  },
  md: {
    padding: "0.6875rem 0.8125rem", rowGap: "0.8125rem", artwork: "3.625rem", artworkRadius: "0.5625rem",
    titleSize: "0.875rem", subtitleSize: "0.78125rem", titleMinWidth: "9.375rem",
    stepperButtonWidth: "2.25rem", stepperButtonHeight: "2.375rem", quantityWidth: "2.25rem",
    priceMinWidth: "5.375rem", priceSize: "0.875rem", deleteIconSize: 20,
  },
  lg: {
    padding: "0.875rem 1rem", rowGap: "1rem", artwork: "4.5rem", artworkRadius: "0.6875rem",
    titleSize: "1rem", subtitleSize: "0.84375rem", titleMinWidth: "11.25rem",
    stepperButtonWidth: "2.625rem", stepperButtonHeight: "2.75rem", quantityWidth: "2.625rem",
    priceMinWidth: "6.25rem", priceSize: "0.9375rem", deleteIconSize: 22,
  },
};

function isInteractiveTarget(event: { target: EventTarget | null }): boolean {
  return event.target instanceof Element
    && event.target.closest("button, input, select, textarea, a") !== null;
}

export function CartList({
  items, defaultItems = [], renderItem, onDelete, onRemove, onQuantityChange,
  onIncrement, onDecrement, onChange, onOpenChange, onItemClick, onCheckout,
  onClear, onEmptyAction, variant = "card", size = "md", disabled = false,
  title, icon, deleteLabel = "Delete", deleteIcon, deleteWidth = 88, threshold,
  deleteColor, deleteTextColor, deleteClassName = "", deleteStyle,
  showDelete = true, swipeEnabled = true, quantityControls, minQuantity = 0,
  maxQuantity, quantityStep = 1, quantityEditable = false,
  decreaseLabel = "Decrease quantity", increaseLabel = "Increase quantity",
  quantityLabel = "Quantity", decreaseIcon, increaseIcon,
  currency, locale, formatPrice, priceDisplay = "unit",
  showSubtotal, subtotalLabel = "Subtotal", showCheckout,
  checkoutLabel = "Checkout", checkoutIcon, checkoutDisabled = false,
  showClear = false, clearLabel = "Clear cart", clearIcon,
  footer, renderFooter, footerClassName = "", footerStyle,
  emptyState, emptyText, placeholder, emptyDescription, emptyIcon,
  emptyActionLabel, emptyClassName = "", emptyStyle,
  background, color, radius, gap, rowClassName = "", rowStyle, rowAttributes,
  children, attributes, className = "", style,
  "aria-label": ariaLabel, gradient, gradientFrom, gradientTo,
}: CartListProps) {
  const [innerItems, setInnerItems] = useState<CartItem[]>(defaultItems);
  const [openId, setOpenId] = useState<string | null>(null);
  const [drag, setDrag] = useState<{ id: string; offset: number } | null>(null);
  const [removingIds, setRemovingIds] = useState<string[]>([]);
  const dragRef = useRef<DragState | null>(null);
  const suppressClickRef = useRef(false);
  const innerItemsRef = useRef(innerItems);
  const openIdRef = useRef<string | null>(null);
  const removeTimersRef = useRef(new Map<string, number>());
  const rows = items ?? innerItems;
  const snapAt = threshold ?? deleteWidth / 2;
  const metrics = SIZE_METRICS[size];
  const resolvedGap = gap ?? (variant === "divided" ? 0 : "0.6875rem");
  const rowRadius = radius ?? (variant === "card" ? undefined : 0);

  useEffect(() => {
    const timers = removeTimersRef.current;
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    };
  }, []);

  const {
    className: attributesClassName, style: attributesStyle,
    "aria-label": attributesAriaLabel, ...restAttributes
  } = attributes ?? {};
  const resolvedAriaLabel = ariaLabel ?? attributesAriaLabel ?? "Cart items";
  const rootClassName = `list-none m-0 p-0 [font-family:var(--stackdiorama-font)] ${className} ${attributesClassName ?? ""}`.trim();

  function setOpen(item: CartItem | null) {
    const nextId = item?.id ?? null;
    if (openIdRef.current === nextId) return;
    openIdRef.current = nextId;
    setOpenId(nextId);
    onOpenChange?.(item);
  }

  function commitInnerItems(next: CartItem[]) {
    innerItemsRef.current = next;
    setInnerItems(next);
    onChange?.(next);
  }

  function quantityBounds(item: CartItem) {
    return {
      min: item.minQuantity ?? minQuantity,
      max: item.maxQuantity ?? maxQuantity,
      step: item.quantityStep ?? quantityStep,
    };
  }

  function changeQuantity(
    item: CartItem, quantity: number, direction?: "increment" | "decrement",
  ) {
    if (disabled || item.disabled) return;
    const { min, max } = quantityBounds(item);
    let nextQuantity = Math.max(min, quantity);
    if (max !== undefined) nextQuantity = Math.min(max, nextQuantity);
    if (nextQuantity === (item.quantity ?? 1)) return;
    if (items === undefined) {
      commitInnerItems(innerItemsRef.current.map(
        (row) => row.id === item.id ? { ...row, quantity: nextQuantity } : row,
      ));
    }
    onQuantityChange?.(item, nextQuantity);
    if (direction === "increment") onIncrement?.(item, nextQuantity);
    if (direction === "decrement") onDecrement?.(item, nextQuantity);
  }

  function remove(item: CartItem) {
    if (disabled || item.disabled || removingIds.includes(item.id)) return;
    // Row slides out over .26s, then the removal is committed.
    setRemovingIds((current) => [...current, item.id]);
    const timer = window.setTimeout(() => finishRemove(item), 260);
    removeTimersRef.current.set(item.id, timer);
  }

  function finishRemove(item: CartItem) {
    removeTimersRef.current.delete(item.id);
    setRemovingIds((current) => current.filter((id) => id !== item.id));
    if (items === undefined) {
      commitInnerItems(innerItemsRef.current.filter((row) => row.id !== item.id));
    }
    if (openIdRef.current === item.id) setOpen(null);
    onDelete?.(item);
    onRemove?.(item);
  }

  function clear() {
    if (disabled) return;
    if (items === undefined) commitInnerItems([]);
    setOpen(null);
    onClear?.(rows);
  }

  function offsetFor(item: CartItem) {
    if (!showDelete) return 0;
    if (drag?.id === item.id) return drag.offset;
    return openId === item.id ? -deleteWidth : 0;
  }

  function onPointerDown(item: CartItem, event: PointerEvent<HTMLDivElement>) {
    if (!swipeEnabled || !showDelete || disabled || item.disabled || event.button > 0) return;
    if (isInteractiveTarget(event)) return;
    dragRef.current = {
      id: item.id, pointerId: event.pointerId, startX: event.clientX,
      startOffset: offsetFor(item), moved: false,
    };
  }

  function onPointerMove(item: CartItem, event: PointerEvent<HTMLDivElement>) {
    const active = dragRef.current;
    if (!active || active.id !== item.id || active.pointerId !== event.pointerId) return;
    const delta = event.clientX - active.startX;
    if (Math.abs(delta) > 4 && !active.moved) {
      active.moved = true;
      // Capture only once a swipe is real, so plain clicks on interactive
      // row content keep working untouched.
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (!active.moved) return;
    // The row follows the finger, clamped between closed and fully open.
    const offset = Math.max(-deleteWidth, Math.min(0, active.startOffset + delta));
    setDrag({ id: item.id, offset });
  }

  function endDrag(item: CartItem, event: PointerEvent<HTMLDivElement>) {
    const active = dragRef.current;
    if (!active || active.id !== item.id || active.pointerId !== event.pointerId) return;
    dragRef.current = null;
    if (!active.moved) { setDrag(null); return; }
    suppressClickRef.current = true;
    const offset = drag?.id === item.id ? drag.offset : active.startOffset;
    setDrag(null);
    setOpen(offset <= -snapAt ? item : null);
  }

  function onRowClickCapture(event: MouseEvent<HTMLDivElement>) {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      event.preventDefault();
      event.stopPropagation();
    }
  }

  function onRowClick(item: CartItem, event: MouseEvent<HTMLDivElement>) {
    if (disabled || item.disabled || isInteractiveTarget(event)) return;
    onItemClick?.(item, event);
  }

  function onRowKeyDown(item: CartItem, event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      if (showDelete && !disabled && !item.disabled) { event.preventDefault(); setOpen(item); }
    } else if (event.key === "ArrowRight" || event.key === "Escape") {
      event.preventDefault(); setOpen(null);
    } else if (event.key === "Delete" || event.key === "Backspace") {
      if (showDelete && !disabled && !item.disabled) { event.preventDefault(); remove(item); }
    } else if ((event.key === "Enter" || event.key === " ")
      && event.target === event.currentTarget && onItemClick && !disabled && !item.disabled) {
      event.preventDefault();
      onItemClick(item, event);
    }
  }

  function formatAmount(amount: number, item?: CartItem): ReactNode {
    if (formatPrice) return formatPrice(amount, item);
    const code = item?.currency ?? currency
      ?? rows.find((row) => row.currency)?.currency ?? "USD";
    try {
      return new Intl.NumberFormat(locale, { style: "currency", currency: code }).format(amount);
    } catch {
      return `${code} ${amount.toFixed(2)}`;
    }
  }

  const total = rows.reduce(
    (sum, item) => sum + (item.priceAmount ?? 0) * (item.quantity ?? 1), 0,
  );
  const resolvedShowCheckout = showCheckout ?? Boolean(onCheckout);
  const resolvedShowSubtotal = showSubtotal
    ?? (resolvedShowCheckout && rows.some((item) => item.priceAmount !== undefined));
  const hasFooter = footer !== undefined || renderFooter !== undefined
    || resolvedShowSubtotal || resolvedShowCheckout || showClear;

  function headerContent() {
    if (title === undefined && icon === undefined) return null;
    return (
      <span className="flex items-center gap-[0.5rem] font-bold">
        {icon}
        {title !== undefined ? <span>{title}</span> : null}
      </span>
    );
  }

  function footerContent() {
    if (renderFooter) {
      return renderFooter({ items: rows, total, formattedTotal: formatAmount(total) });
    }
    if (footer !== undefined) return footer;
    return (
      <div className="grid gap-[0.625rem]">
        {resolvedShowSubtotal ? (
          <div className="flex items-center justify-between font-bold">
            <span>{subtotalLabel}</span>
            <span className="[font-family:var(--stackdiorama-font-mono,monospace)]">
              {formatAmount(total)}
            </span>
          </div>
        ) : null}
        {showClear || resolvedShowCheckout ? (
          <div className="flex items-center justify-end gap-[0.625rem] flex-wrap">
            {showClear ? (
              <button
                type="button" disabled={disabled} onClick={clear}
                className="inline-flex items-center gap-[0.375rem] border-none bg-transparent [font:inherit] font-bold cursor-pointer [color:var(--stackdiorama-muted)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {clearIcon}
                <span>{clearLabel}</span>
              </button>
            ) : null}
            {resolvedShowCheckout ? (
              <button
                type="button" disabled={disabled || checkoutDisabled}
                onClick={(event) => onCheckout?.(rows, total, event)}
                className="inline-flex items-center gap-[0.4375rem] border-none rounded-[0.625rem] [padding:0.6875rem_1.125rem] [background:var(--stackdiorama-coral,#ff5a5f)] text-white [font:inherit] font-bold cursor-pointer active:[filter:brightness(.94)] disabled:opacity-50 disabled:cursor-not-allowed focus-visible:[outline:2px_solid_var(--stackdiorama-orange)] focus-visible:outline-offset-2"
              >
                {checkoutIcon}
                <span>{checkoutLabel}</span>
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    );
  }

  if (!rows.length) {
    const resolvedEmptyIcon = emptyIcon ?? (title === undefined ? icon : undefined);
    const emptyContent = emptyState ?? (
      <div
        className={`p-[1.125rem] text-center [color:var(--stackdiorama-muted)] ${emptyClassName}`.trim()}
        style={emptyStyle}
      >
        {resolvedEmptyIcon ? (
          <span className="flex justify-center mb-[0.5rem]">{resolvedEmptyIcon}</span>
        ) : null}
        <p className="m-0">{emptyText ?? placeholder ?? "Your cart is empty."}</p>
        {emptyDescription ? <p className="m-0 mt-[0.375rem] text-[0.8125rem]">{emptyDescription}</p> : null}
        {emptyActionLabel !== undefined ? (
          <button
            type="button" disabled={disabled} onClick={(event) => onEmptyAction?.(event)}
            className="mt-[0.75rem] border-none rounded-[0.625rem] [padding:0.5625rem_1rem] [background:var(--stackdiorama-coral,#ff5a5f)] text-white [font:inherit] font-bold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {emptyActionLabel}
          </button>
        ) : null}
      </div>
    );
    const header = headerContent();
    return (
      <div
        {...restAttributes}
        className={rootClassName}
        aria-label={resolvedAriaLabel}
        data-variant={variant}
        data-size={size}
        style={customStyle(
          { ...attributesStyle },
          { gradient, gradientFrom, gradientTo, background: safeBackground(background), color: optionalColor(color), radius },
          style,
        )}
      >
        {header ? <div className="p-[0.25rem_0.125rem_0.625rem]">{header}</div> : null}
        {emptyState !== undefined && (emptyClassName || emptyStyle) ? (
          <div className={emptyClassName} style={emptyStyle}>{emptyContent}</div>
        ) : emptyContent}
        {children}
      </div>
    );
  }

  const header = headerContent();
  return (
    <ul
      {...restAttributes}
      className={rootClassName}
      aria-label={resolvedAriaLabel}
      data-variant={variant}
      data-size={size}
      style={customStyle(
        {
          ...attributesStyle,
          display: attributesStyle?.display ?? "grid",
          gap: attributesStyle?.gap ?? resolvedGap,
        },
        { gradient, gradientFrom, gradientTo, background: safeBackground(background), color: optionalColor(color), radius },
        style,
      )}
    >
      {header ? <li className="list-none p-[0.25rem_0.125rem_0.125rem]">{header}</li> : null}
      {rows.map((item, index) => {
        const open = openId === item.id;
        const dragging = drag?.id === item.id;
        const removing = removingIds.includes(item.id);
        const rowDisabled = disabled || Boolean(item.disabled);
        const label = typeof deleteLabel === "function" ? deleteLabel(item) : deleteLabel;
        const quantity = item.quantity ?? 1;
        const { min, max, step } = quantityBounds(item);
        const showQuantity = quantityControls ?? item.quantity !== undefined;
        const decreaseText = typeof decreaseLabel === "function" ? decreaseLabel(item) : decreaseLabel;
        const increaseText = typeof increaseLabel === "function" ? increaseLabel(item) : increaseLabel;
        const quantityText = typeof quantityLabel === "function" ? quantityLabel(item) : quantityLabel;
        const priceContent = item.price !== undefined ? item.price
          : item.priceAmount !== undefined
            ? formatAmount(
              priceDisplay === "lineTotal" ? item.priceAmount * quantity : item.priceAmount,
              item,
            )
            : undefined;
        const content = renderItem?.(item, index) ?? item.content ?? (
          <>
            {item.artwork ? (
              <img
                className="object-cover flex-none [-webkit-user-drag:none]"
                style={{
                  width: metrics.artwork, height: metrics.artwork,
                  borderRadius: metrics.artworkRadius,
                }}
                draggable={false} src={item.artwork} alt={item.artworkAlt ?? ""}
              />
            ) : null}
            <span
              className="grid gap-[0.125rem] flex-1"
              style={{ minWidth: metrics.titleMinWidth }}
            >
              {item.title ? (
                <strong className="block" style={{ fontSize: metrics.titleSize }}>
                  {item.title}
                </strong>
              ) : null}
              {item.subtitle ? (
                <small
                  className="[color:var(--stackdiorama-muted)]"
                  style={{ fontSize: metrics.subtitleSize }}
                >
                  {item.subtitle}
                </small>
              ) : null}
            </span>
            {showQuantity ? (
              <span className="inline-flex items-center [border:1.5px_solid_var(--stackdiorama-border-2)] rounded-[0.5625rem] overflow-hidden">
                <button
                  type="button" aria-label={decreaseText}
                  disabled={rowDisabled || quantity <= min}
                  className="border-none [background:var(--stackdiorama-surface-2)] text-[1rem] font-extrabold cursor-pointer [color:inherit] disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ width: metrics.stepperButtonWidth, height: metrics.stepperButtonHeight }}
                  onClick={() => changeQuantity(item, quantity - step, "decrement")}
                >
                  {decreaseIcon ?? "-"}
                </button>
                {quantityEditable ? (
                  <input
                    key={quantity}
                    type="number" inputMode="numeric" aria-label={quantityText}
                    defaultValue={quantity} min={min} max={max} step={step}
                    disabled={rowDisabled}
                    className="border-none bg-transparent text-center font-extrabold [font:inherit] [color:inherit] disabled:opacity-40"
                    style={{ width: metrics.quantityWidth, fontSize: metrics.titleSize }}
                    onBlur={(event) => {
                      const parsed = Number(event.currentTarget.value);
                      if (event.currentTarget.value.trim() !== "" && Number.isFinite(parsed)) {
                        changeQuantity(item, parsed);
                      } else {
                        event.currentTarget.value = String(quantity);
                      }
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") event.currentTarget.blur();
                      event.stopPropagation();
                    }}
                  />
                ) : (
                  <span
                    className="text-center font-extrabold"
                    style={{ width: metrics.quantityWidth, fontSize: metrics.titleSize }}
                    aria-label={`${quantityText}: ${quantity}`}
                  >
                    {quantity}
                  </span>
                )}
                <button
                  type="button" aria-label={increaseText}
                  disabled={rowDisabled || (max !== undefined && quantity >= max)}
                  className="border-none [background:var(--stackdiorama-surface-2)] text-[1rem] font-extrabold cursor-pointer [color:inherit] disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ width: metrics.stepperButtonWidth, height: metrics.stepperButtonHeight }}
                  onClick={() => changeQuantity(item, quantity + step, "increment")}
                >
                  {increaseIcon ?? "+"}
                </button>
              </span>
            ) : null}
            {priceContent !== undefined ? (
              <span
                className="font-bold whitespace-nowrap text-right [font-family:var(--stackdiorama-font-mono,monospace)]"
                style={{ minWidth: metrics.priceMinWidth, fontSize: metrics.priceSize }}
              >
                {priceContent}
              </span>
            ) : null}
          </>
        );
        const resolvedRowAttributes = typeof rowAttributes === "function"
          ? rowAttributes(item, index) : rowAttributes;
        // Handlers the row implements itself are chained, not dropped:
        // rowAttributes first, then the item attributes, then internal.
        const {
          className: rowAttributesClassName, style: rowAttributesStyle,
          onPointerDown: rowOnPointerDown, onPointerMove: rowOnPointerMove,
          onPointerUp: rowOnPointerUp, onPointerCancel: rowOnPointerCancel,
          onClickCapture: rowOnClickCapture, onClick: rowOnClick,
          onKeyDown: rowOnKeyDown,
          ...restRowAttributes
        } = resolvedRowAttributes ?? {};
        const {
          className: itemAttributesClassName, style: itemAttributesStyle,
          onPointerDown: itemOnPointerDown, onPointerMove: itemOnPointerMove,
          onPointerUp: itemOnPointerUp, onPointerCancel: itemOnPointerCancel,
          onClickCapture: itemOnClickCapture, onClick: itemOnClick,
          onKeyDown: itemOnKeyDown,
          ...restItemAttributes
        } = item.attributes ?? {};
        const deleteRadius = radius === undefined && variant === "card" ? undefined
          : `0 ${typeof rowRadius === "number" ? `${rowRadius}px` : rowRadius} ${typeof rowRadius === "number" ? `${rowRadius}px` : rowRadius} 0`;
        return (
          <li
            key={item.id}
            className={`group relative overflow-hidden rounded-[0.75rem] [background:var(--stackdiorama-surface)] ${removing ? "opacity-0 [transition:opacity_.26s_ease]" : ""}`}
            style={{ borderRadius: rowRadius }}
          >
            {showDelete ? (
              <button
                type="button"
                disabled={rowDisabled}
                className={`${open || dragging ? "opacity-100" : "opacity-0"} group-focus-within:opacity-100 focus-visible:opacity-100 focus-visible:[outline:2px_solid_var(--stackdiorama-orange)] focus-visible:[outline-offset:-2px] [transition:opacity_.15s_ease] absolute top-[1px] right-[1px] bottom-[1px] border-0 [background:var(--stackdiorama-danger)] text-white [font:inherit] font-bold cursor-pointer flex flex-col items-center justify-center gap-[0.3125rem] text-[0.8125rem] active:[filter:brightness(.92)] [border-radius:0_0.6875rem_0.6875rem_0] disabled:cursor-not-allowed ${deleteClassName}`.trim()}
                style={{
                  width: deleteWidth - 1, background: safeBackground(deleteColor), color: optionalColor(deleteTextColor),
                  borderRadius: deleteRadius, ...deleteStyle,
                }}
                aria-label={typeof deleteLabel === "function" || !item.title ? label : `${label} ${item.title}`}
                tabIndex={rowDisabled ? -1 : 0}
                onFocus={() => { if (!rowDisabled) setOpen(item); }}
                onClick={() => remove(item)}
              >
                {deleteIcon === undefined ? <TrashIcon size={metrics.deleteIconSize} /> : deleteIcon}
                {label ? <span>{label}</span> : null}
              </button>
            ) : null}
            <div
              {...restRowAttributes}
              {...restItemAttributes}
              data-cart-item={item.id}
              aria-disabled={rowDisabled || undefined}
              className={`relative active:cursor-grabbing focus-visible:[outline:2px_solid_var(--stackdiorama-orange)] focus-visible:outline-offset-2 motion-reduce:[transition:none] [box-sizing:border-box] w-full flex items-center flex-wrap [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [border:1px_solid_var(--stackdiorama-border)] rounded-[0.75rem] [touch-action:pan-y] [transition:transform_.26s_cubic-bezier(.25,1,.3,1)] cursor-grab select-none [-webkit-user-select:none] ${rowClassName} ${rowAttributesClassName ?? ""} ${item.className ?? ""} ${itemAttributesClassName ?? ""}`.trim()}
              style={customStyle(
                {
                  ...rowAttributesStyle,
                  ...itemAttributesStyle,
                  padding: metrics.padding,
                  gap: metrics.rowGap,
                  border: safeStyleValue(variant === "card" ? undefined : "none"),
                  borderBottom: safeStyleValue(variant === "divided" && index < rows.length - 1
                    ? "1px solid var(--stackdiorama-border)" : undefined),
                  opacity: rowDisabled ? 0.55 : undefined,
                  cursor: safeStyleValue(!swipeEnabled || !showDelete || rowDisabled
                    ? (onItemClick && !rowDisabled ? "pointer" : "default") : undefined),
                  transform: removing ? "translateX(-100%)" : `translateX(${offsetFor(item)}px)`,
                  transition: dragging ? "none" : undefined,
                },
                {
                  gradient, gradientFrom, gradientTo, background: safeBackground(background), color: optionalColor(color),
                  radius: rowRadius,
                },
                { ...rowStyle, ...item.style },
              )}
              tabIndex={rowDisabled ? -1 : 0}
              aria-label={item.title
                ? `${item.title}. Swipe left, or press ArrowLeft, to reveal delete.`
                : "Cart item. Swipe left, or press ArrowLeft, to reveal delete."}
              onPointerDown={(event) => { rowOnPointerDown?.(event); itemOnPointerDown?.(event); onPointerDown(item, event); }}
              onPointerMove={(event) => { rowOnPointerMove?.(event); itemOnPointerMove?.(event); onPointerMove(item, event); }}
              onPointerUp={(event) => { rowOnPointerUp?.(event); itemOnPointerUp?.(event); endDrag(item, event); }}
              onPointerCancel={(event) => { rowOnPointerCancel?.(event); itemOnPointerCancel?.(event); endDrag(item, event); }}
              onClickCapture={(event) => { rowOnClickCapture?.(event); itemOnClickCapture?.(event); onRowClickCapture(event); }}
              onClick={(event) => { rowOnClick?.(event); itemOnClick?.(event); onRowClick(item, event); }}
              onKeyDown={(event) => { rowOnKeyDown?.(event); itemOnKeyDown?.(event); onRowKeyDown(item, event); }}
            >
              {content}
            </div>
          </li>
        );
      })}
      {children}
      {hasFooter ? (
        <li
          className={`list-none ${footerClassName}`.trim()}
          style={{ color: optionalColor(color), ...footerStyle }}
        >
          {footerContent()}
        </li>
      ) : null}
    </ul>
  );
}

export default CartList;
