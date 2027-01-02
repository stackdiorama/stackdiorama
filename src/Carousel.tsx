import { Children, useCallback, useEffect, useRef, useState } from "react";
import type {
  CSSProperties, HTMLAttributes, KeyboardEvent, MouseEvent as ReactMouseEvent,
  PointerEvent, ReactNode,
} from "react";
import { ChevronLeftIcon } from "./Icons/ChevronLeftIcon";
import { ChevronRightIcon } from "./Icons/ChevronRightIcon";
import { PauseIcon } from "./Icons/PauseIcon";
import { PlayIcon } from "./Icons/PlayIcon";

import { customStyle, optionalColor, safeBackground } from "./customize";

/** "overlay" floats the count/dots/autoplay row over the slides; "ghost" makes the arrows transparent. */
export type CarouselVariant = "default" | "overlay" | "ghost";
export type CarouselSize = "sm" | "md" | "lg";
/** Direction of the swipe gesture: "left" moves to the next slide, "right" to the previous. */
export type CarouselSwipeDirection = "left" | "right";

export interface CarouselSlide {
  id?: string;
  label?: string;
  content?: ReactNode;
  /** Album artwork shown full-bleed at a 16/8 ratio, as in the Space. */
  image?: string;
  imageAlt?: string;
  /** Caption title over the artwork gradient. */
  title?: ReactNode;
  /** Caption line under the title. */
  subtitle?: ReactNode;
  onClick?: (index: number, event: ReactMouseEvent<HTMLDivElement>) => void;
  className?: string;
  style?: CSSProperties;
  attributes?: HTMLAttributes<HTMLDivElement> &
    Record<`data-${string}`, string | number | boolean | undefined>;
}

export interface CarouselProps {
  slides?: CarouselSlide[];
  /** Alternative to slides: each child becomes one slide. */
  children?: ReactNode;
  index?: number;
  defaultIndex?: number;
  /** Fired with the new index whenever the active slide actually changes. */
  onChange?: (index: number) => void;
  onIndexChange?: (index: number) => void;
  /** Space API alias for onIndexChange. */
  onSlideChange?: (index: number) => void;
  /** Fired after moving to the next slide (arrow, keyboard, autoplay or swipe). */
  onNext?: (index: number) => void;
  /** Fired after moving to the previous slide (arrow, keyboard or swipe). */
  onPrevious?: (index: number) => void;
  /** Fired when a drag/swipe gesture ends, with its direction and the resulting index. */
  onSwipe?: (direction: CarouselSwipeDirection, index: number) => void;
  /** Fired when a horizontal drag actually starts (past the direction lock). */
  onDragStart?: (index: number) => void;
  /** Fired when a drag ends or is cancelled, with the resulting index. */
  onDragEnd?: (index: number) => void;
  /** Fired when autoplay is toggled by the user or the autoplay prop changes. */
  onAutoplayChange?: (autoplay: boolean) => void;
  onClick?: (event: ReactMouseEvent<HTMLElement>) => void;
  /** Shown inside the viewport when there are no slides. */
  placeholder?: ReactNode;
  variant?: CarouselVariant;
  size?: CarouselSize;
  /** True for the default 4s interval, or a millisecond interval. */
  autoplay?: boolean | number;
  loop?: boolean;
  showDots?: boolean;
  showArrows?: boolean;
  /** "1 / 5" counter left of the dots, as in the Space. */
  showCount?: boolean;
  /** Autoplay pill right of the dots, as in the Space. */
  showAutoplayToggle?: boolean;
  autoplayLabel?: string;
  pauseOnHover?: boolean;
  draggable?: boolean;
  /** Space API alias for draggable. */
  drag?: boolean;
  /**
   * Snap to the nearest slide on release. Default true, as in the Space.
   * When false the track stays where it was dropped (clamped to the ends)
   * until the next navigation.
   */
  snap?: boolean;
  /** Slide width as a percentage of the viewport. Below 100 peeks the next slide. */
  slideWidth?: number;
  gap?: number;
  /** CSS aspect-ratio for slide images, for example "16/9". Overrides the default 16/8 (16/10 on small screens). */
  aspectRatio?: string;
  ariaLabel?: string;
  previousLabel?: string;
  nextLabel?: string;
  previousIcon?: ReactNode;
  nextIcon?: ReactNode;
  playIcon?: ReactNode;
  pauseIcon?: ReactNode;
  renderDot?: (index: number, active: boolean) => ReactNode;
  dotLabel?: (index: number) => string;
  /** Text/accent color: section text, arrows and the active dot. */
  color?: string;
  /** Viewport background while the gradient is disabled. */
  background?: string;
  radius?: number | string;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  className?: string;
  style?: CSSProperties;
  viewportClassName?: string;
  trackClassName?: string;
  slideClassName?: string;
  arrowClassName?: string;
  dotClassName?: string;
  footerClassName?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

interface DragState {
  pointerId: number;
  startX: number;
  startY: number;
  x: number;
  width: number;
  baseOffset: number;
  locked: boolean;
  samples: Array<[number, number]>;
}

const arrowSizeClasses: Record<CarouselSize, string> = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-12 w-12",
};
const arrowIconSizes: Record<CarouselSize, number> = { sm: 16, md: 20, lg: 24 };
const dotButtonClasses: Record<CarouselSize, string> = {
  sm: "h-[1.375rem] min-h-[1.375rem] w-[1.375rem]",
  md: "h-[1.625rem] min-h-[1.625rem] w-[1.625rem]",
  lg: "h-[1.875rem] min-h-[1.875rem] w-[1.875rem]",
};
const dotActiveClasses: Record<CarouselSize, string> = {
  sm: "h-1.5 w-5",
  md: "h-2 w-6",
  lg: "h-2.5 w-8",
};
const dotIdleClasses: Record<CarouselSize, string> = {
  sm: "h-1.5 w-1.5",
  md: "h-2 w-2",
  lg: "h-2.5 w-2.5",
};
const captionTitleClasses: Record<CarouselSize, string> = {
  sm: "text-[0.9375rem]",
  md: "text-[1.0625rem]",
  lg: "text-[1.25rem]",
};
const countClasses: Record<CarouselSize, string> = {
  sm: "min-w-[2rem] text-[0.65625rem]",
  md: "min-w-[2.375rem] text-[0.71875rem]",
  lg: "min-w-[2.75rem] text-[0.8125rem]",
};
const toggleClasses: Record<CarouselSize, string> = {
  sm: "min-h-[1.875rem] px-2.5 py-[0.3125rem] text-[0.6875rem]",
  md: "min-h-[2.125rem] px-3 py-[0.375rem] text-[0.75rem]",
  lg: "min-h-[2.375rem] px-3.5 py-[0.4375rem] text-[0.8125rem]",
};
const toggleIconSizes: Record<CarouselSize, number> = { sm: 11, md: 13, lg: 15 };

export function Carousel({
  slides,
  children,
  index,
  defaultIndex = 0,
  onChange,
  onIndexChange,
  onSlideChange,
  onNext,
  onPrevious,
  onSwipe,
  onDragStart,
  onDragEnd,
  onAutoplayChange,
  onClick,
  placeholder,
  variant = "default",
  size = "md",
  autoplay = false,
  loop = true,
  showDots = true,
  showArrows = true,
  showCount = true,
  showAutoplayToggle = true,
  autoplayLabel = "Autoplay",
  pauseOnHover = true,
  draggable,
  drag,
  snap = true,
  slideWidth = 100,
  gap = 0,
  aspectRatio,
  ariaLabel = "Carousel",
  previousLabel = "Previous slide",
  nextLabel = "Next slide",
  previousIcon,
  nextIcon,
  playIcon,
  pauseIcon,
  renderDot,
  dotLabel,
  color,
  background,
  radius,
  attributes,
  className = "",
  style,
  viewportClassName = "",
  trackClassName = "",
  slideClassName = "",
  arrowClassName = "",
  dotClassName = "",
  footerClassName = "",
  gradient, gradientFrom, gradientTo,
}: CarouselProps) {
  const childSlides = Children.toArray(children);
  const useSlides = slides !== undefined && slides.length > 0;
  const count = useSlides ? slides.length : childSlides.length;
  const canDrag = drag ?? draggable ?? true;
  const width = Math.max(10, Math.min(100, slideWidth));
  const clamp = useCallback(
    (value: number) => {
      if (count === 0) return 0;
      if (loop) return ((value % count) + count) % count;
      return Math.max(0, Math.min(count - 1, value));
    },
    [count, loop],
  );
  const [innerIndex, setInnerIndex] = useState(() => clamp(defaultIndex));
  const current = clamp(index ?? innerIndex);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [hiddenPaused, setHiddenPaused] = useState(false);
  const paused = hoverPaused || focusPaused || hiddenPaused;
  const [autoplayOn, setAutoplayOn] = useState(() => autoplay !== false);
  const [dragOffset, setDragOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<DragState | null>(null);
  const suppressClick = useRef(false);
  const suppressTimer = useRef<number | undefined>(undefined);
  const previousAutoplay = useRef(autoplay);
  const previousCurrent = useRef(current);

  const goTo = useCallback(
    (target: number, direction?: "next" | "previous") => {
      const next = clamp(target);
      setDragOffset(0);
      if (next === current) return next;
      if (index === undefined) setInnerIndex(next);
      onChange?.(next);
      onIndexChange?.(next);
      onSlideChange?.(next);
      if (direction === "next") onNext?.(next);
      else if (direction === "previous") onPrevious?.(next);
      return next;
    },
    [clamp, current, index, onChange, onIndexChange, onSlideChange, onNext, onPrevious],
  );

  // Autoplay starts off under prefers-reduced-motion, as in the Space.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAutoplayOn(false);
    }
  }, []);

  // Follow later autoplay prop changes without overriding a user toggle
  // on unrelated re-renders.
  useEffect(() => {
    if (previousAutoplay.current === autoplay) return;
    previousAutoplay.current = autoplay;
    const next = autoplay !== false;
    setAutoplayOn(next);
    onAutoplayChange?.(next);
  }, [autoplay, onAutoplayChange]);

  useEffect(() => {
    if (!autoplayOn || paused || dragging || count < 2) return;
    const interval = typeof autoplay === "number" ? Math.max(800, autoplay) : 4000;
    const timer = window.setInterval(() => {
      if (!loop && current >= count - 1) return;
      goTo(current + 1, "next");
    }, interval);
    return () => window.clearInterval(timer);
  }, [autoplay, autoplayOn, paused, dragging, count, current, goTo, loop]);

  useEffect(() => {
    function onVisibility() {
      setHiddenPaused(document.hidden);
    }
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // An externally controlled index change drops any free-drag offset, and a
  // resize invalidates the pixel offset kept while snap is off.
  useEffect(() => {
    if (previousCurrent.current !== current) {
      previousCurrent.current = current;
      if (!dragRef.current) setDragOffset(0);
    }
  }, [current]);

  useEffect(() => {
    if (snap) return;
    function onResize() {
      if (!dragRef.current) setDragOffset(0);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [snap]);

  function toggleAutoplay() {
    const next = !autoplayOn;
    setAutoplayOn(next);
    onAutoplayChange?.(next);
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!canDrag || count < 2 || dragRef.current) return;
    if (event.isPrimary === false) return;
    if (event.button !== undefined && event.button !== 0) return;
    const target = event.target as HTMLElement;
    if (target.closest("[data-carousel-arrow]")) return;
    if (target.closest("input, select, textarea, [contenteditable='true'], [data-carousel-no-drag]")) return;
    const viewport = viewportRef.current;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      x: event.clientX,
      width: viewport?.clientWidth || 1,
      baseOffset: snap ? 0 : dragOffset,
      locked: false,
      samples: [[event.clientX, performance.now()]],
    };
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const state = dragRef.current;
    if (!state || event.pointerId !== state.pointerId) return;
    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    if (!state.locked) {
      // Vertical gestures belong to page scroll (touch-action: pan-y).
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        dragRef.current = null;
        return;
      }
      if (Math.abs(dx) < 6) return;
      state.locked = true;
      setDragging(true);
      onDragStart?.(current);
      try {
        viewportRef.current?.setPointerCapture(state.pointerId);
      } catch {
        // Pointer capture is best-effort.
      }
    }
    state.x = event.clientX;
    const now = performance.now();
    state.samples = state.samples.filter((sample) => now - sample[1] <= 120);
    state.samples.push([event.clientX, now]);
    // Follow the pointer 1:1 with rubber-band resistance at the edges.
    const slidePx = (state.width * width) / 100 + gap;
    const total = state.baseOffset + dx;
    const offset = -current * slidePx + total;
    const min = -(count - 1) * slidePx;
    let resisted = total;
    if (offset > 0) resisted = total - offset + offset * 0.35;
    else if (offset < min) resisted = total - (offset - min) + (offset - min) * 0.35;
    setDragOffset(resisted);
  }

  function endDrag(event: PointerEvent<HTMLDivElement> | null, cancelled: boolean) {
    const state = dragRef.current;
    if (!state || (event && event.pointerId !== state.pointerId)) return;
    if (event && !cancelled) {
      state.x = event.clientX;
      state.samples.push([event.clientX, performance.now()]);
    }
    const wasLocked = state.locked;
    const dx = state.x - state.startX;
    const viewportWidth = state.width;
    const baseOffset = state.baseOffset;
    let velocity = 0;
    const samples = state.samples;
    if (samples.length > 1) {
      const last = samples[samples.length - 1];
      const first = samples[0];
      if (last[1] > first[1]) velocity = (last[0] - first[0]) / (last[1] - first[1]);
    }
    dragRef.current = null;
    setDragging(false);
    if (!wasLocked) return;
    if (Math.abs(dx) > 6) {
      suppressClick.current = true;
      window.clearTimeout(suppressTimer.current);
      suppressTimer.current = window.setTimeout(() => {
        suppressClick.current = false;
      }, 350);
    }
    const slidePx = (viewportWidth * width) / 100 + gap;
    let result = current;
    if (cancelled) {
      setDragOffset(snap ? 0 : baseOffset);
    } else if (!snap) {
      // Free position: keep the dropped offset, clamped to the track ends.
      const total = baseOffset + dx;
      const minOffset = -(count - 1 - current) * slidePx;
      const maxOffset = current * slidePx;
      setDragOffset(Math.max(minOffset, Math.min(maxOffset, total)));
    } else {
      let target: number;
      if (velocity < -0.45) target = current + 1;
      else if (velocity > 0.45) target = current - 1;
      else target = Math.round(current - dx / slidePx);
      target = Math.max(current - (count - 1), Math.min(current + (count - 1), target));
      result = goTo(target, dx < 0 ? "next" : "previous");
    }
    if (!cancelled && Math.abs(dx) > 6) {
      onSwipe?.(dx < 0 ? "left" : "right", result);
    }
    onDragEnd?.(result);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (count < 2) return;
    const target = event.target as HTMLElement;
    if (target.closest("input, select, textarea, [contenteditable='true']")) return;
    if (event.key === "ArrowRight") goTo(current + 1, "next");
    else if (event.key === "ArrowLeft") goTo(current - 1, "previous");
    else if (event.key === "Home") goTo(0);
    else if (event.key === "End") goTo(count - 1);
    else return;
    event.preventDefault();
  }

  const {
    className: attributesClassName,
    style: attributesStyle,
    onClick: attributesOnClick,
    onMouseEnter: attributesMouseEnter,
    onMouseLeave: attributesMouseLeave,
    onFocus: attributesFocus,
    onBlur: attributesBlur,
    ...restAttributes
  } = attributes ?? {};

  const arrowClass =
    `absolute top-1/2 z-[3] inline-flex ${arrowSizeClasses[size]} -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 text-white [font:inherit] disabled:cursor-default disabled:opacity-40 focus-visible:[outline:2px_solid_var(--stackdiorama-orange)] focus-visible:outline-offset-2 ` +
    (variant === "ghost"
      ? "bg-transparent [text-shadow:0_1px_8px_rgba(20,23,28,.65)]"
      : "[background:rgba(20,23,28,.55)] [backdrop-filter:blur(6px)]");

  function renderCaption(item: CarouselSlide, overlay: boolean) {
    if (!item.title && !item.subtitle) return null;
    return (
      <div
        className={
          overlay
            ? "absolute right-0 bottom-0 left-0 [background:linear-gradient(180deg,transparent,rgba(20,23,28,.82))] px-[1.125rem] pt-[2.125rem] pb-4 text-white"
            : "px-[1.125rem] py-4"
        }
      >
        {item.title ? <b className={`block ${captionTitleClasses[size]}`}>{item.title}</b> : null}
        {item.subtitle ? <small className="opacity-85">{item.subtitle}</small> : null}
      </div>
    );
  }

  function renderSlide(slide: CarouselSlide | ReactNode, slideIndex: number) {
    const item = useSlides ? (slide as CarouselSlide) : null;
    const {
      className: slideAttributesClassName,
      style: slideAttributesStyle,
      onClick: slideAttributesOnClick,
      ...restSlideAttributes
    } = item?.attributes ?? {};
    return (
      <div
        key={item?.id ?? slideIndex}
        {...restSlideAttributes}
        className={`stackdiorama-carousel__slide relative min-w-0 ${item?.onClick ? "cursor-pointer" : ""} ${slideClassName} ${item?.className ?? ""} ${slideAttributesClassName ?? ""}`.trim()}
        onClick={
          item?.onClick || slideAttributesOnClick
            ? (event) => {
                slideAttributesOnClick?.(event);
                item?.onClick?.(slideIndex, event);
              }
            : undefined
        }
        role="group"
        aria-roledescription="slide"
        aria-label={item?.label ?? `${slideIndex + 1} of ${count}`}
        aria-hidden={slideIndex !== current || undefined}
        inert={slideIndex !== current}
        style={{ flex: `0 0 ${width}%`, ...slideAttributesStyle, ...item?.style }}
      >
        {item?.image ? (
          <>
            <img
              src={item.image}
              alt={item.imageAlt ?? item.label ?? ""}
              draggable={false}
              className="pointer-events-none block aspect-[16/8] w-full object-cover [-webkit-user-drag:none] max-[560px]:aspect-[16/10]"
              style={aspectRatio ? { aspectRatio } : undefined}
            />
            {renderCaption(item, true)}
            {item.content}
          </>
        ) : item ? (
          <>
            {item.content}
            {renderCaption(item, Boolean(item.content))}
          </>
        ) : (
          (slide as ReactNode)
        )}
      </div>
    );
  }

  const overlay = variant === "overlay";

  return (
    <section
      className={`stackdiorama-carousel relative [font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] ${className} ${attributesClassName ?? ""}`.trim()}
      style={{
        ...attributesStyle,
        color: optionalColor(color ?? attributesStyle?.color),
        ...Object.fromEntries(
          Object.entries(style ?? {}).filter(([, value]) => value !== undefined),
        ),
      }}
      aria-roledescription="carousel"
      aria-label={ariaLabel} {...restAttributes}
      onClick={(event) => {
        attributesOnClick?.(event);
        onClick?.(event);
      }}
      onMouseEnter={(event) => {
        attributesMouseEnter?.(event);
        if (pauseOnHover) setHoverPaused(true);
      }}
      onMouseLeave={(event) => {
        attributesMouseLeave?.(event);
        if (pauseOnHover) setHoverPaused(false);
      }}
      onFocus={(event) => {
        attributesFocus?.(event);
        if (pauseOnHover) setFocusPaused(true);
      }}
      onBlur={(event) => {
        attributesBlur?.(event);
        if (pauseOnHover && !event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setFocusPaused(false);
        }
      }}
    >
      <div
        ref={viewportRef}
        className={`stackdiorama-carousel__viewport relative overflow-hidden rounded-[0.75rem] [background:var(--stackdiorama-slate)] select-none [-webkit-tap-highlight-color:transparent] [touch-action:pan-y] [overscroll-behavior-x:contain] focus-visible:[outline:2px_solid_var(--stackdiorama-orange)] focus-visible:outline-offset-2 ${dragging ? "cursor-grabbing" : canDrag && count > 1 ? "cursor-grab" : ""} ${viewportClassName}`.trim()}
        tabIndex={count > 0 ? 0 : -1}
        aria-label={ariaLabel}
        aria-roledescription="carousel"
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(event) => endDrag(event, false)}
        onPointerCancel={(event) => endDrag(event, true)}
        onLostPointerCapture={(event) => endDrag(event, true)}
        onDragStart={(event) => event.preventDefault()}
        onClickCapture={(event) => {
          if (suppressClick.current) {
            suppressClick.current = false;
            event.preventDefault();
            event.stopPropagation();
          }
        }}
        style={customStyle(
          { background: safeBackground(background), borderRadius: radius },
          { gradient, gradientFrom, gradientTo },
          // Only defined keys: an undefined background would erase the
          // gradient/background resolved by customStyle.
          Object.fromEntries(
            Object.entries({
              background: style?.background,
              backgroundColor: style?.backgroundColor,
              backgroundImage: style?.backgroundImage,
              borderRadius: style?.borderRadius,
            }).filter(([, value]) => value !== undefined),
          ),
        )}
      >
        <div
          className={`flex [will-change:transform] motion-reduce:transition-none ${trackClassName}`.trim()}
          style={{
            gap,
            transform: `translateX(calc(${-current * width}% - ${current * gap}px + ${dragOffset}px))`,
            transition: dragging ? "none" : "transform .5s cubic-bezier(.25,1,.3,1)",
          }}
        >
          {useSlides
            ? slides.map((slide, slideIndex) => renderSlide(slide, slideIndex))
            : childSlides.map((child, slideIndex) => renderSlide(child, slideIndex))}
        </div>
        {count === 0 ? (
          <div
            className="flex aspect-[16/8] items-center justify-center px-4 text-center text-[0.8125rem] font-bold [color:var(--stackdiorama-muted)] max-[560px]:aspect-[16/10]"
            style={{ color: optionalColor(color) }}
          >
            {placeholder ?? "No slides"}
          </div>
        ) : null}
        {showArrows && count > 1 ? (
          <>
            <button
              type="button"
              data-carousel-arrow
              className={`${arrowClass} left-3 ${arrowClassName}`.trim()}
              aria-label={previousLabel}
              disabled={!loop && current === 0}
              onClick={() => goTo(current - 1, "previous")}
              style={{ color: optionalColor(color) }}
            >
              {previousIcon ?? <ChevronLeftIcon size={arrowIconSizes[size]} />}
            </button>
            <button
              type="button"
              data-carousel-arrow
              className={`${arrowClass} right-3 ${arrowClassName}`.trim()}
              aria-label={nextLabel}
              disabled={!loop && current === count - 1}
              onClick={() => goTo(current + 1, "next")}
              style={{ color: optionalColor(color) }}
            >
              {nextIcon ?? <ChevronRightIcon size={arrowIconSizes[size]} />}
            </button>
          </>
        ) : null}
      </div>
      {count > 1 && (showCount || showDots || showAutoplayToggle) ? (
        <div
          className={
            overlay
              ? `absolute right-0 bottom-0 left-0 z-[3] flex items-center gap-[0.625rem] px-[1.125rem] pb-3 text-white ${footerClassName}`.trim()
              : `mt-[0.625rem] flex items-center gap-[0.625rem] ${footerClassName}`.trim()
          }
        >
          {showCount ? (
            <span
              className={`${countClasses[size]} [font-family:var(--stackdiorama-font-mono)] font-bold ${overlay ? "text-white/85" : "[color:var(--stackdiorama-muted)]"}`}
              style={{ color: optionalColor(color) }}
              aria-live="polite"
            >
              {current + 1} / {count}
            </span>
          ) : null}
          {showDots ? (
            <div className="flex flex-1 justify-center gap-[0.4375rem]" aria-label={`${ariaLabel} navigation`}>
              {Array.from({ length: count }, (_, dotIndex) => (
                <button
                  key={dotIndex}
                  type="button"
                  aria-current={dotIndex === current || undefined}
                  aria-label={dotLabel ? dotLabel(dotIndex) : `Go to slide ${dotIndex + 1}`}
                  className={`inline-flex ${dotButtonClasses[size]} cursor-pointer items-center justify-center border-0 bg-transparent p-0 [font:inherit] ${dotClassName}`.trim()}
                  onClick={() => goTo(dotIndex)}
                >
                  {renderDot ? (
                    renderDot(dotIndex, dotIndex === current)
                  ) : (
                    <i
                      className={`block rounded-[6.1875rem] [transition:.3s] ${
                        dotIndex === current
                          ? `${dotActiveClasses[size]} [background:var(--stackdiorama-coral)]`
                          : `${dotIdleClasses[size]} ${overlay ? "[background:rgba(255,255,255,.45)]" : "[background:var(--stackdiorama-border-2)]"}`
                      }`}
                      style={dotIndex === current && color ? { background: safeBackground(color) } : undefined}
                    />
                  )}
                </button>
              ))}
            </div>
          ) : (
            <span className="flex-1" />
          )}
          {showAutoplayToggle ? (
            <button
              type="button"
              aria-pressed={autoplayOn}
              aria-label="Toggle carousel autoplay"
              onClick={toggleAutoplay}
              style={{ color: optionalColor(color) }}
              className={`inline-flex ${toggleClasses[size]} flex-none cursor-pointer items-center gap-[0.375rem] rounded-[6.1875rem] border font-extrabold [font:inherit] ${
                overlay
                  ? autoplayOn
                    ? "[border-color:rgba(255,255,255,.5)] [background:rgba(20,23,28,.55)] text-white [backdrop-filter:blur(6px)]"
                    : "[border-color:rgba(255,255,255,.35)] [background:rgba(20,23,28,.35)] text-white/85 [backdrop-filter:blur(6px)]"
                  : autoplayOn
                    ? "[border-color:color-mix(in_srgb,var(--stackdiorama-coral)_45%,var(--stackdiorama-border-2))] [background:color-mix(in_srgb,var(--stackdiorama-coral)_8%,var(--stackdiorama-surface))] [color:var(--stackdiorama-coral-dark)]"
                    : "[border-color:var(--stackdiorama-border-2)] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-muted)]"
              }`}
            >
              {autoplayOn
                ? (pauseIcon ?? <PauseIcon size={toggleIconSizes[size]} />)
                : (playIcon ?? <PlayIcon size={toggleIconSizes[size]} />)}
              {autoplayLabel}
            </button>
          ) : null}
        </div>
      ) : null}
      <span className="sr-only" role="status">
        {count > 0 ? `Slide ${current + 1} of ${count}` : "No slides"}
      </span>
    </section>
  );
}

export default Carousel;
