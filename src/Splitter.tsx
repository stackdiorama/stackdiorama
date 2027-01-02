import { Children, useRef, useState } from "react";
import type {
  CSSProperties,
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  PointerEvent,
  ReactNode,
} from "react";
import { customStyle, optionalColor, safeBackground } from "./customize";

type RootAttributes = HTMLAttributes<HTMLElement> &
  Record<`data-${string}`, string | number | boolean | undefined>;

export interface SplitterProps {
  /** "horizontal" places panes side by side; "vertical" stacks them. */
  orientation?: "horizontal" | "vertical";
  /**
   * Handle appearance: "default" is a bordered bar with grip dots,
   * "line" is a thin bar without dots, and "plain" keeps the dots
   * without the bar background or borders.
   */
  variant?: "default" | "line" | "plain";
  first?: ReactNode;
  second?: ReactNode;
  /** Two children are used as the first and second panes when the
   * first and second props are not given. Extra children render in
   * the second pane. */
  children?: ReactNode;
  /** Controlled size of the first pane, as a percentage from 0 to 100. */
  size?: number;
  defaultSize?: number;
  minSize?: number;
  maxSize?: number;
  /** Percentage points moved by one arrow key press. */
  step?: number;
  /** Handle thickness in pixels, or any CSS length. */
  handleSize?: number | string;
  /** Custom handle content, replacing the grip dots. */
  icon?: ReactNode;
  /** Fires with the new first pane size on every resize. */
  onSizeChange?: (size: number) => void;
  /** Alias of onSizeChange, fired with the same value. */
  onChange?: (size: number) => void;
  /** Fires when a pointer drag or a keyboard resize begins. */
  onResizeStart?: (size: number) => void;
  /** Fires when a pointer drag or a keyboard resize ends. */
  onResizeEnd?: (size: number) => void;
  /** Fires when a pointer drag on the handle begins. */
  onDragStart?: (size: number) => void;
  /** Fires when a pointer drag on the handle ends. */
  onDragEnd?: (size: number) => void;
  disabled?: boolean;
  handleLabel?: string;
  handleClassName?: string;
  handleStyle?: CSSProperties;
  attributes?: RootAttributes;
  className?: string;
  style?: CSSProperties;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
}

/**
 * Two resizable panes with a draggable divider. The divider is also
 * keyboard operable: arrow keys move it by step, Page Up and Page
 * Down by five steps, and Home and End jump to the limits. Double
 * clicking the divider resets the panes to defaultSize.
 */
export function Splitter({
  orientation = "horizontal",
  variant = "default",
  first,
  second,
  children,
  size,
  defaultSize = 50,
  minSize = 10,
  maxSize = 90,
  step = 2,
  handleSize,
  icon,
  onSizeChange,
  onChange,
  onResizeStart,
  onResizeEnd,
  onDragStart,
  onDragEnd,
  disabled = false,
  handleLabel = "Resize panes",
  handleClassName = "",
  handleStyle,
  attributes,
  className = "",
  style,
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  radius,
}: SplitterProps) {
  const [innerSize, setInnerSize] = useState(defaultSize);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const grabOffsetRef = useRef(0);
  const horizontal = orientation === "horizontal";
  const safeMin = Number.isFinite(minSize) ? Math.min(100, Math.max(0, minSize)) : 10;
  const safeMax = Number.isFinite(maxSize) ? Math.min(100, Math.max(0, maxSize)) : 90;
  const low = Math.min(safeMin, safeMax);
  const high = Math.max(safeMin, safeMax);
  const keyStep = Number.isFinite(step) && step > 0 ? step : 2;
  const fallbackSize = Number.isFinite(defaultSize)
    ? Math.min(high, Math.max(low, defaultSize))
    : low;
  const clamp = (value: number) =>
    Number.isFinite(value) ? Math.min(high, Math.max(low, value)) : fallbackSize;
  const currentSize = clamp(size ?? innerSize);

  const childPanes = Children.toArray(children);
  const panesFromChildren = first === undefined && second === undefined;
  const firstPane = panesFromChildren
    ? childPanes[0] ?? (
        <div className="[padding:1rem]">
          <strong>Track list</strong>
          <p className="[color:var(--stackdiorama-muted)]">
            Kawaranai Rizumu, Garasu no Tou, ORU Ningen, Wasurerareta Koe, O-Yurushi Mukae.
          </p>
        </div>
      )
    : first;
  const secondPane = panesFromChildren
    ? childPanes[1] ?? (
        <div className="[padding:1rem]">
          <strong>Preview</strong>
          <p className="[color:var(--stackdiorama-muted)]">
            Lyrics, credits, and platform status for the selected track live here.
          </p>
        </div>
      )
    : second;
  const extraChildren = panesFromChildren ? childPanes.slice(2) : children;

  const applySize = (next: number) => {
    const clamped = clamp(Math.round(next * 10) / 10);
    if (clamped !== currentSize) {
      if (size === undefined) setInnerSize(clamped);
      onSizeChange?.(clamped);
      onChange?.(clamped);
    }
    return clamped;
  };

  const sizeFromPointer = (event: PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || (horizontal ? rect.width : rect.height) === 0) return currentSize;
    const ratio = horizontal
      ? (event.clientX - rect.left) / rect.width
      : (event.clientY - rect.top) / rect.height;
    return ratio * 100;
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (disabled || event.button !== 0) return;
    event.preventDefault();
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // A pointer that already ended cannot be captured; the drag
      // still tracks through move/up on the handle itself.
    }
    draggingRef.current = true;
    // Keep the grab point inside the handle: pressing the handle must
    // not snap the divider to the pointer and shift both panes.
    grabOffsetRef.current = sizeFromPointer(event) - currentSize;
    setDragging(true);
    onResizeStart?.(currentSize);
    onDragStart?.(currentSize);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || disabled) return;
    applySize(sizeFromPointer(event) - grabOffsetRef.current);
  };
  const endDrag = (event: PointerEvent<HTMLDivElement>, applyPointer: boolean) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setDragging(false);
    const finalSize = applyPointer
      ? applySize(sizeFromPointer(event) - grabOffsetRef.current)
      : currentSize;
    onDragEnd?.(finalSize);
    onResizeEnd?.(finalSize);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    const decreaseKey = horizontal ? "ArrowLeft" : "ArrowUp";
    const increaseKey = horizontal ? "ArrowRight" : "ArrowDown";
    let next: number | undefined;
    if (event.key === decreaseKey) next = currentSize - keyStep;
    else if (event.key === increaseKey) next = currentSize + keyStep;
    else if (event.key === "PageDown") next = currentSize - keyStep * 5;
    else if (event.key === "PageUp") next = currentSize + keyStep * 5;
    else if (event.key === "Home") next = low;
    else if (event.key === "End") next = high;
    if (next === undefined) return;
    event.preventDefault();
    if (clamp(next) === currentSize) return;
    onResizeStart?.(currentSize);
    onResizeEnd?.(applySize(next));
  };

  const onDoubleClick = (event: MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    event.preventDefault();
    if (clamp(defaultSize) === currentSize) return;
    onResizeStart?.(currentSize);
    onResizeEnd?.(applySize(defaultSize));
  };

  const paneClass = "min-w-0 min-h-0 overflow-auto";
  const gripDotClass = "block w-[0.3125rem] h-[0.3125rem] rounded-full [background:var(--stackdiorama-muted)]";
  const thickness = handleSize ?? (variant === "line" ? "0.375rem" : "0.875rem");
  const handleBarClass =
    variant === "plain"
      ? ""
      : `[background:var(--stackdiorama-bg)] ${
          horizontal
            ? "[border-left:1px_solid_var(--stackdiorama-border)] [border-right:1px_solid_var(--stackdiorama-border)]"
            : "[border-top:1px_solid_var(--stackdiorama-border)] [border-bottom:1px_solid_var(--stackdiorama-border)]"
        }`;

  return (
    <div
      {...attributes}
      ref={containerRef}
      data-orientation={orientation}
      data-variant={variant}
      data-dragging={dragging || undefined}
      data-disabled={disabled || undefined}
      className={`stackdiorama-splitter flex w-full min-h-[15rem] overflow-hidden [border:1px_solid_var(--stackdiorama-border)] rounded-[0.875rem] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [font-family:var(--stackdiorama-font)] ${
        horizontal ? "flex-row" : "flex-col"
      } ${className} ${attributes?.className ?? ""}`.trim()}
      style={customStyle(
        // A vertical splitter sizes its first pane by percentage height,
        // which needs a definite container height to resolve against;
        // an explicit style height still wins through customStyle.
        horizontal ? { ...attributes?.style } : { height: "20rem", ...attributes?.style },
        { background: safeBackground(background), color: optionalColor(color), gradient, gradientFrom, gradientTo, radius },
        style,
      )}
    >
      <div
        className={`stackdiorama-splitter__pane ${paneClass} flex-none`}
        style={horizontal ? { width: `${currentSize}%` } : { height: `${currentSize}%` }}
      >
        {firstPane}
      </div>
      <div
        role="separator"
        aria-label={handleLabel}
        aria-orientation={horizontal ? "vertical" : "horizontal"}
        aria-valuemin={low}
        aria-valuemax={high}
        aria-valuenow={Math.round(currentSize)}
        aria-valuetext={`${Math.round(currentSize)}%`}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : 0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(event) => endDrag(event, true)}
        onPointerCancel={(event) => endDrag(event, false)}
        onLostPointerCapture={(event) => endDrag(event, false)}
        onKeyDown={onKeyDown}
        onDoubleClick={onDoubleClick}
        className={`stackdiorama-splitter__handle flex-none grid [place-items:center] [touch-action:none] select-none focus-visible:[outline:2px_solid_var(--stackdiorama-teal)] focus-visible:[outline-offset:-2px] ${handleBarClass} ${
          horizontal ? "cursor-col-resize" : "cursor-row-resize"
        } ${dragging && variant !== "plain" ? "[background:var(--stackdiorama-border)]" : ""} ${disabled ? "cursor-not-allowed opacity-[.5]" : ""} ${handleClassName}`.trim()}
        style={{
          ...(horizontal ? { width: thickness } : { height: thickness }),
          ...handleStyle,
        }}
      >
        {icon !== undefined ? (
          <span aria-hidden="true">{icon}</span>
        ) : variant === "line" ? null : (
          <span
            className={`flex ${horizontal ? "flex-col" : "flex-row"} gap-[0.25rem]`}
            aria-hidden="true"
          >
            <span className={gripDotClass} />
            <span className={gripDotClass} />
            <span className={gripDotClass} />
          </span>
        )}
      </div>
      <div className={`stackdiorama-splitter__pane ${paneClass} flex-1`}>
        {secondPane}
        {extraChildren}
      </div>
    </div>
  );
}

export default Splitter;
