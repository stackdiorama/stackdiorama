import { useEffect, useRef, useState } from "react";
import type { CSSProperties, DragEvent, HTMLAttributes, KeyboardEvent, MouseEvent, PointerEvent, ReactNode } from "react";
import { ArrowLeftIcon } from "./Icons/ArrowLeftIcon";
import { ArrowRightIcon } from "./Icons/ArrowRightIcon";
import { KeyArrowDownIcon } from "./Icons/KeyArrowDownIcon";
import { KeyArrowUpIcon } from "./Icons/KeyArrowUpIcon";
import { MenuIcon } from "./Icons/MenuIcon";

import { customStyle, optionalColor, safeBackground, safeStyleValue } from "./customize";

export interface SortableItem {
  id: string;
  label?: ReactNode;
  /** Alias of label, for track-shaped items. Used when label is absent. */
  title?: ReactNode;
  /** Secondary line under the label, for example the artist. */
  description?: ReactNode;
  content?: ReactNode;
  /** Leading icon or other custom node, shown before the content. */
  icon?: ReactNode;
  disabled?: boolean;
}

export type SortableListVariant = "card" | "plain" | "divided";
export type SortableListSize = "sm" | "md" | "lg";

export interface SortableListProps<T extends SortableItem = SortableItem> {
  items?: T[];
  defaultItems?: T[];
  onChange?: (items: T[]) => void;
  onReorder?: (items: T[], fromIndex: number, toIndex: number) => void;
  renderItem?: (item: T, index: number) => ReactNode;
  /** Fires when a row is clicked outside its buttons and links. */
  onItemClick?: (item: T, index: number, event: MouseEvent<HTMLLIElement>) => void;
  onItemDragStart?: (item: T, index: number, event: DragEvent<HTMLLIElement>) => void;
  onItemDragEnd?: (item: T, index: number, event: DragEvent<HTMLLIElement>) => void;
  /** Alias of onItemDragStart. */
  onDragStart?: (item: T, index: number, event: DragEvent<HTMLLIElement>) => void;
  /** Alias of onItemDragEnd. */
  onDragEnd?: (item: T, index: number, event: DragEvent<HTMLLIElement>) => void;
  /** Fires when the dragged item is dropped on the given target item. */
  onDrop?: (item: T, index: number, event: DragEvent<HTMLLIElement>) => void;
  /** Fires on the root element, alongside attributes.onClick. */
  onClick?: (event: MouseEvent<HTMLDivElement>) => void;
  handleIcon?: ReactNode;
  /** Custom drag handle node, used when handleIcon is not supplied. */
  icon?: ReactNode;
  previousIcon?: ReactNode;
  nextIcon?: ReactNode;
  /** Touch friendly move buttons. Defaults to true. */
  showMoveButtons?: boolean;
  orientation?: "vertical" | "horizontal";
  variant?: SortableListVariant;
  size?: SortableListSize;
  disabled?: boolean;
  ariaLabel?: string;
  moveUpLabel?: string;
  moveDownLabel?: string;
  /** Overrides the previous move button label in either orientation. */
  movePreviousLabel?: string;
  /** Overrides the next move button label in either orientation. */
  moveNextLabel?: string;
  emptyState?: ReactNode;
  /** Empty list content, used when emptyState is not supplied. */
  placeholder?: ReactNode;
  color?: string;
  background?: string;
  radius?: number | string;
  className?: string;
  itemClassName?: string;
  itemStyle?: CSSProperties;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

function labelText(item: SortableItem): string {
  if (typeof item.label === "string") return item.label;
  if (typeof item.title === "string") return item.title;
  if (typeof item.content === "string") return item.content;
  return item.id;
}

export function SortableList<T extends SortableItem = SortableItem>({
  items,
  defaultItems = [],
  onChange,
  onReorder,
  renderItem,
  onItemClick,
  onItemDragStart,
  onItemDragEnd,
  onDragStart,
  onDragEnd,
  onDrop,
  onClick,
  handleIcon,
  icon,
  previousIcon,
  nextIcon,
  showMoveButtons = true,
  orientation = "vertical",
  variant = "card",
  size = "md",
  disabled = false,
  ariaLabel = "Sortable list",
  moveUpLabel = "Move up",
  moveDownLabel = "Move down",
  movePreviousLabel,
  moveNextLabel,
  emptyState,
  placeholder,
  color,
  background,
  radius,
  className = "",
  itemClassName = "",
  itemStyle,
  style,
  children,
  attributes, gradient, gradientFrom, gradientTo,
}: SortableListProps<T>) {
  const [list, setList] = useState<T[]>(items ?? defaultItems);
  const [dragId, setDragId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);
  const [grabbedId, setGrabbedId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const beforeGrab = useRef<T[] | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  // Pointer drag (mouse + touch) from the handle, like the Space list:
  // the row follows the pointer on one axis, siblings shift to preview
  // the drop slot, and the order commits on release. HTML5 drag alone
  // never fires on touch screens.
  const pointerDrag = useRef<{
    pointerId: number; fromIndex: number; toIndex: number;
    start: number; step: number; min: number; max: number; active: boolean;
  } | null>(null);
  const [pointerOffset, setPointerOffset] = useState(0);
  const [pointerTo, setPointerTo] = useState<number | null>(null);
  const lastNotified = useRef<T[] | undefined>(undefined);
  const horizontal = orientation === "horizontal";
  const previousLabel = movePreviousLabel ?? (horizontal ? "Move left" : moveUpLabel);
  const nextLabel = moveNextLabel ?? (horizontal ? "Move right" : moveDownLabel);
  const rowPadding = size === "sm" ? "0.5rem 0.625rem" : size === "lg" ? "1rem 1.125rem" : undefined;
  const handleIconSize = size === "sm" ? 16 : size === "lg" ? 20 : 18;
  const moveIconSize = size === "sm" ? 12 : size === "lg" ? 16 : 14;
  const rootBackground = background ?? style?.background ?? attributes?.style?.background;
  const rowBackground =
    variant !== "card" || gradient || rootBackground
      ? "transparent"
      : "var(--stackdiorama-surface)";

  useEffect(() => {
    // Skip the echo of our own onChange: the parent storing the array we
    // just handed it must not reset the list mid-interaction.
    if (items !== undefined && items !== lastNotified.current) {
      lastNotified.current = items;
      setList(items);
    }
  }, [items]);

  function commit(next: T[], fromIndex: number, toIndex: number) {
    lastNotified.current = next;
    setList(next);
    onChange?.(next);
    onReorder?.(next, fromIndex, toIndex);
    const moved = next[toIndex];
    if (moved) {
      setAnnouncement(`${labelText(moved)} moved to position ${toIndex + 1} of ${next.length}.`);
    }
  }

  function move(fromIndex: number, toIndex: number) {
    if (disabled || fromIndex === toIndex) return;
    if (fromIndex < 0 || toIndex < 0 || fromIndex >= list.length || toIndex >= list.length) return;
    if (list[fromIndex]?.disabled) return;
    const next = [...list];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    commit(next, fromIndex, toIndex);
  }

  function handleDragStart(event: DragEvent<HTMLLIElement>, item: T, index: number) {
    if (disabled || item.disabled) {
      event.preventDefault();
      return;
    }
    setDragId(item.id);
    onItemDragStart?.(item, index, event);
    onDragStart?.(item, index, event);
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", item.id);
  }

  function onDragOver(event: DragEvent<HTMLLIElement>, item: T) {
    if (disabled || item.disabled || !dragId || dragId === item.id) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    setOverId(item.id);
  }

  function handleDrop(event: DragEvent<HTMLLIElement>, target: T, targetIndex: number) {
    event.preventDefault();
    const sourceId = dragId ?? event.dataTransfer.getData("text/plain");
    const fromIndex = list.findIndex((item) => item.id === sourceId);
    const toIndex = list.findIndex((item) => item.id === target.id);
    setDragId(null);
    setOverId(null);
    // External drags and disabled rows are not reorders: no onDrop, no move.
    if (disabled || fromIndex < 0 || toIndex < 0 || list[fromIndex]?.disabled || target.disabled) return;
    onDrop?.(target, targetIndex, event);
    move(fromIndex, toIndex);
  }

  function onHandlePointerDown(event: PointerEvent<HTMLButtonElement>, item: T, index: number) {
    if (disabled || item.disabled || pointerDrag.current) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const rows = rootRef.current?.querySelectorAll<HTMLElement>(".stackdiorama-sortable__item");
    if (!rows || rows.length === 0) return;
    const rects = Array.from(rows, (row) => row.getBoundingClientRect());
    const axis = horizontal ? "left" : "top";
    const starts = rects.map((rect) => rect[axis]);
    const step = rects.length > 1
      ? Math.abs(starts[1] - starts[0]) || rects[index][horizontal ? "width" : "height"]
      : rects[index][horizontal ? "width" : "height"];
    pointerDrag.current = {
      pointerId: event.pointerId,
      fromIndex: index,
      toIndex: index,
      start: horizontal ? event.clientX : event.clientY,
      step: step || 1,
      min: starts[0] - starts[index],
      max: starts[starts.length - 1] - starts[index],
      active: false,
    };
    event.currentTarget.focus();
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* capture is best effort */ }
  }

  function onHandlePointerMove(event: PointerEvent<HTMLButtonElement>, item: T) {
    const drag = pointerDrag.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const delta = (horizontal ? event.clientX : event.clientY) - drag.start;
    if (!drag.active) {
      if (Math.abs(delta) < 4) return;
      drag.active = true;
      setDragId(item.id);
    }
    event.preventDefault();
    const offset = Math.max(drag.min, Math.min(drag.max, delta));
    drag.toIndex = Math.max(0, Math.min(list.length - 1, drag.fromIndex + Math.round(offset / drag.step)));
    setPointerOffset(offset);
    setPointerTo(drag.toIndex);
    setOverId(list[drag.toIndex]?.id ?? null);
  }

  function endPointerDrag(commit: boolean) {
    const drag = pointerDrag.current;
    pointerDrag.current = null;
    setPointerOffset(0);
    setPointerTo(null);
    setDragId(null);
    setOverId(null);
    if (commit && drag?.active && drag.toIndex !== drag.fromIndex) {
      move(drag.fromIndex, drag.toIndex);
    }
  }

  function onHandleKeyDown(event: KeyboardEvent<HTMLButtonElement>, item: T, index: number) {
    if (disabled || item.disabled) return;
    const previousKey = horizontal ? "ArrowLeft" : "ArrowUp";
    const nextKey = horizontal ? "ArrowRight" : "ArrowDown";
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      if (grabbedId === item.id) {
        setGrabbedId(null);
        beforeGrab.current = null;
        setAnnouncement(`${labelText(item)} dropped at position ${index + 1} of ${list.length}.`);
      } else {
        setGrabbedId(item.id);
        beforeGrab.current = list;
        setAnnouncement(
          `${labelText(item)} grabbed. Use arrow keys to move, Enter to drop, Escape to cancel.`,
        );
      }
    } else if (event.key === "Escape" && grabbedId === item.id) {
      event.preventDefault();
      if (beforeGrab.current) {
        const restored = beforeGrab.current;
        const changed = restored.some((entry, entryIndex) => entry.id !== list[entryIndex]?.id);
        if (changed) {
          lastNotified.current = restored;
          setList(restored);
          onChange?.(restored);
          onReorder?.(
            restored,
            list.findIndex((entry) => entry.id === item.id),
            restored.findIndex((entry) => entry.id === item.id),
          );
        }
      }
      setGrabbedId(null);
      beforeGrab.current = null;
      setAnnouncement(`${labelText(item)} move cancelled.`);
    } else if (
      event.key === previousKey ||
      event.key === nextKey ||
      event.key === "Home" ||
      event.key === "End"
    ) {
      event.preventDefault();
      // Arrow keys work without grabbing first, so grab implicitly:
      // Escape must still be able to cancel back to the pre-move order.
      if (grabbedId !== item.id) {
        setGrabbedId(item.id);
        beforeGrab.current = list;
      }
      if (event.key === previousKey) move(index, index - 1);
      else if (event.key === nextKey) move(index, index + 1);
      else if (event.key === "Home") move(index, 0);
      else move(index, list.length - 1);
    }
  }

  return (
    <div
      {...attributes}
      ref={rootRef}
      className={`[font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] stackdiorama-sortable stackdiorama-sortable--${orientation} stackdiorama-sortable--${variant} stackdiorama-sortable--${size} ${attributes?.className ?? ""} ${className}`.trim()}
      style={customStyle({ ...attributes?.style }, { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius }, style)}
      onClick={(event) => {
        attributes?.onClick?.(event);
        onClick?.(event);
      }}
    >
      {list.length === 0 ? (
        <div
          className="stackdiorama-sortable__empty"
          style={{ padding: "var(--stackdiorama-space-3)", color: "var(--stackdiorama-muted, #667085)", fontSize: "0.875rem" }}
        >
          {emptyState ?? placeholder ?? "Nothing to sort yet."}
        </div>
      ) : (
        <ul
          className="list-none [margin:var(--stackdiorama-space-3)_0_0] p-0 grid [gap:var(--stackdiorama-space-2)]"
          aria-label={ariaLabel}
          style={{
            display: "flex",
            flexDirection: horizontal ? "row" : "column",
            flexWrap: horizontal ? "wrap" : undefined,
            gap: "var(--stackdiorama-space-2)",
          }}
        >
          {list.map((item, index) => {
            const itemDisabled = disabled || item.disabled;
            return (
              <li
                key={item.id}
                className={[
                  "stackdiorama-sortable__item flex items-center [gap:var(--stackdiorama-space-3)] [padding:var(--stackdiorama-space-3)] [border:1px_solid_var(--stackdiorama-border)] [border-radius:var(--stackdiorama-radius-lg)] [background:var(--stackdiorama-surface)]",
                  dragId === item.id ? "is-dragging" : "",
                  overId === item.id ? "is-over" : "",
                  grabbedId === item.id ? "is-grabbed" : "",
                  itemDisabled ? "is-disabled" : "",
                  itemClassName,
                ].filter(Boolean).join(" ")}
                draggable={!itemDisabled}
                aria-disabled={itemDisabled || undefined}
                aria-posinset={index + 1}
                aria-setsize={list.length}
                onClick={(event) => {
                  if (!onItemClick || itemDisabled) return;
                  if ((event.target as HTMLElement).closest("button, a, input, select, textarea")) return;
                  onItemClick(item, index, event);
                }}
                onDragStart={(event) => {
                  // The handle runs pointer drag; native drag from it
                  // would cancel the pointer stream mid-gesture.
                  if ((event.target as HTMLElement).closest(".stackdiorama-sortable__handle")) {
                    event.preventDefault();
                    return;
                  }
                  handleDragStart(event, item, index);
                }}
                onDragOver={(event) => onDragOver(event, item)}
                onDragLeave={() => overId === item.id && setOverId(null)}
                onDrop={(event) => handleDrop(event, item, index)}
                onDragEnd={(event) => {
                  setDragId(null);
                  setOverId(null);
                  onItemDragEnd?.(item, index, event);
                  onDragEnd?.(item, index, event);
                }}
                style={{
                  padding: rowPadding,
                  fontSize: size === "sm" ? "0.8125rem" : size === "lg" ? "0.9375rem" : undefined,
                  background: safeBackground(rowBackground),
                  border: safeStyleValue(variant === "card" ? undefined : "none"),
                  borderBottom:
                    safeStyleValue(variant === "divided" ? "1px solid var(--stackdiorama-border)" : undefined),
                  borderRadius: variant === "card" ? radius : 0,
                  borderColor:
                    optionalColor(grabbedId === item.id || overId === item.id
                      ? color ?? "var(--stackdiorama-coral, #ff5a5f)"
                      : undefined),
                  // Inset ring, not a wider border: the highlight must
                  // never shift the row or its neighbours.
                  cursor: safeStyleValue(onItemClick && !itemDisabled ? "pointer" : undefined),
                  opacity: itemDisabled ? 0.5 : dragId === item.id && pointerTo === null ? 0.5 : undefined,
                  // Pointer-drag preview: dragged row tracks the pointer,
                  // rows between the slots shift by one step.
                  transform: (() => {
                    if (pointerTo === null || !pointerDrag.current) return undefined;
                    const from = pointerDrag.current.fromIndex;
                    const shift = dragId === item.id
                      ? pointerOffset
                      : from < pointerTo && index > from && index <= pointerTo
                        ? -pointerDrag.current.step
                        : from > pointerTo && index < from && index >= pointerTo
                          ? pointerDrag.current.step
                          : 0;
                    return shift ? `translate${horizontal ? "X" : "Y"}(${shift}px)` : undefined;
                  })(),
                  transition: dragId === item.id && pointerTo !== null
                    ? "none"
                    : pointerTo !== null
                      ? "transform .18s ease"
                      : undefined,
                  position: dragId === item.id && pointerTo !== null ? "relative" : undefined,
                  zIndex: dragId === item.id && pointerTo !== null ? 5 : undefined,
                  boxShadow: safeStyleValue(dragId === item.id && pointerTo !== null
                    ? "0 16px 32px -12px rgba(40,45,53,.35)"
                    : grabbedId === item.id || overId === item.id
                      ? `inset 0 0 0 1px ${color ?? "var(--stackdiorama-coral, #ff5a5f)"}`
                      : undefined),
                  ...itemStyle,
                }}
              >
                <button
                  type="button"
                  className="stackdiorama-sortable__handle"
                  disabled={itemDisabled}
                  aria-label={`Reorder ${labelText(item)}. Press Space to grab, then use arrow keys.`}
                  aria-pressed={grabbedId === item.id}
                  onKeyDown={(event) => onHandleKeyDown(event, item, index)}
                  onPointerDown={(event) => onHandlePointerDown(event, item, index)}
                  onPointerMove={(event) => onHandlePointerMove(event, item)}
                  onPointerUp={(event) => {
                    if (pointerDrag.current?.pointerId === event.pointerId) endPointerDrag(true);
                  }}
                  onPointerCancel={(event) => {
                    if (pointerDrag.current?.pointerId === event.pointerId) endPointerDrag(false);
                  }}
                  style={{
                    color: optionalColor(color),
                    display: "inline-flex",
                    flex: "none",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "0.25rem",
                    border: "none",
                    borderRadius: "0.375rem",
                    background: "transparent",
                    cursor: safeStyleValue(itemDisabled ? "not-allowed" : "grab"),
                    touchAction: "none",
                  }}
                >
                  {handleIcon ?? icon ?? <MenuIcon size={handleIconSize} />}
                </button>
                {!renderItem && item.icon ? (
                  <span
                    className="stackdiorama-sortable__icon"
                    aria-hidden="true"
                    style={{ display: "inline-flex", flex: "none", alignItems: "center", color: optionalColor(color) }}
                  >
                    {item.icon}
                  </span>
                ) : null}
                <span
                  className="stackdiorama-sortable__content"
                  style={{ flex: "1 1 auto", minWidth: 0, display: "grid", gap: "0.125rem" }}
                >
                  {renderItem ? (
                    renderItem(item, index)
                  ) : (
                    <>
                      <span
                        className="stackdiorama-sortable__label"
                        style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
                      >
                        {item.content ?? item.label ?? item.title ?? item.id}
                      </span>
                      {item.description ? (
                        <span
                          className="stackdiorama-sortable__description"
                          style={{
                            color: "var(--stackdiorama-muted, #667085)",
                            fontSize: "0.75rem",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {item.description}
                        </span>
                      ) : null}
                    </>
                  )}
                </span>
                {showMoveButtons ? (
                  <span
                    className="stackdiorama-sortable__moves"
                    style={{ display: "inline-flex", flex: "none", gap: "0.125rem" }}
                  >
                    <button
                      type="button"
                      className="stackdiorama-sortable__move stackdiorama-sortable__move--previous"
                      // Edge buttons stay focusable (aria-disabled, move()
                      // no-ops) so reaching the top does not drop focus.
                      disabled={itemDisabled}
                      aria-disabled={index === 0 || undefined}
                      aria-label={`${previousLabel} ${labelText(item)}`}
                      onClick={() => move(index, index - 1)}
                      style={{
                        color: optionalColor(color),
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "0.25rem",
                        border: "none",
                        borderRadius: "0.375rem",
                        background: "transparent",
                        cursor: safeStyleValue(itemDisabled || index === 0 ? "not-allowed" : "pointer"),
                        opacity: itemDisabled || index === 0 ? 0.4 : undefined,
                      }}
                    >
                      {previousIcon ??
                        (horizontal ? (
                          <ArrowLeftIcon size={moveIconSize} />
                        ) : (
                          <KeyArrowUpIcon size={moveIconSize} />
                        ))}
                    </button>
                    <button
                      type="button"
                      className="stackdiorama-sortable__move stackdiorama-sortable__move--next"
                      disabled={itemDisabled}
                      aria-disabled={index === list.length - 1 || undefined}
                      aria-label={`${nextLabel} ${labelText(item)}`}
                      onClick={() => move(index, index + 1)}
                      style={{
                        color: optionalColor(color),
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "0.25rem",
                        border: "none",
                        borderRadius: "0.375rem",
                        background: "transparent",
                        cursor:
                          safeStyleValue(itemDisabled || index === list.length - 1 ? "not-allowed" : "pointer"),
                        opacity: itemDisabled || index === list.length - 1 ? 0.4 : undefined,
                      }}
                    >
                      {nextIcon ??
                        (horizontal ? (
                          <ArrowRightIcon size={moveIconSize} />
                        ) : (
                          <KeyArrowDownIcon size={moveIconSize} />
                        ))}
                    </button>
                  </span>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}
      {children}
      {/* Live region only: visible text here would shift the layout
          under the list on every reorder. */}
      <span
        className="stackdiorama-sortable__status"
        role="status"
        aria-live="polite"
        style={{
          position: "absolute",
          width: 1,
          height: 1,
          margin: -1,
          padding: 0,
          overflow: "hidden",
          clip: "rect(0 0 0 0)",
          whiteSpace: "nowrap",
          border: 0,
        }}
      >
        {announcement}
      </span>
    </div>
  );
}

export default SortableList;
