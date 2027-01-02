import type { CSSProperties, HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode } from "react";
import { customStyle, optionalColor, safeBackground, safeGradient, safeStyleValue } from "./customize";

export type TimelineState = "done" | "active" | "now" | "pending" | "upcoming";

export type TimelineSize = "sm" | "md" | "lg";
export type StepFlowSize = TimelineSize;

export interface TimelineItem {
  title: ReactNode;
  description?: ReactNode;
  /** Space item shape alias for description. */
  body?: ReactNode;
  time?: ReactNode;
  state?: TimelineState;
  icon?: ReactNode;
  /** Disabled items never fire select handlers and are not focusable. */
  disabled?: boolean;
  /** Fires before the root select handlers; alone it makes the item selectable. */
  onClick?: TimelineSelectHandler;
  className?: string;
  style?: CSSProperties;
}

export type TimelineSelectHandler = (
  item: TimelineItem,
  index: number,
  event: MouseEvent<HTMLLIElement> | KeyboardEvent<HTMLLIElement>,
) => void;

export interface TimelineProps {
  items: TimelineItem[];
  orientation?: "vertical" | "horizontal";
  /** progress = Space animated flow timeline (gradient fill, badges). */
  variant?: "default" | "progress";
  activeStep?: number;
  /** Makes items clickable; every supplied handler fires on select. */
  onSelect?: TimelineSelectHandler;
  onStepClick?: TimelineSelectHandler;
  onStepChange?: TimelineSelectHandler;
  /** Alias of onStepChange; both fire when both are supplied. */
  onChange?: TimelineSelectHandler;
  animated?: boolean;
  showBadge?: boolean;
  /** Default dot icon for items without their own icon. */
  icon?: ReactNode;
  size?: TimelineSize;
  accentColor?: string;
  doneColor?: string;
  lineColor?: string;
  color?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  background?: string;
  /** Progress fill gradient; false paints the fill with accentColor. */
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  radius?: number | string;
}

export interface StepFlowProps {
  /** Space usage: <StepFlow steps={...} activeStep={n} animated /> */
  steps?: TimelineItem[];
  items?: TimelineItem[];
  activeStep?: number;
  /** Makes steps clickable; every supplied handler fires on select. */
  onSelect?: TimelineSelectHandler;
  onStepClick?: TimelineSelectHandler;
  onStepChange?: TimelineSelectHandler;
  /** Alias of onStepChange; both fire when both are supplied. */
  onChange?: TimelineSelectHandler;
  animated?: boolean;
  /** Default dot icon for steps without their own icon. */
  icon?: ReactNode;
  size?: StepFlowSize;
  /** compact = Space navigation stepflow (segment connectors, small labels). */
  variant?: "default" | "compact";
  accentColor?: string;
  doneColor?: string;
  lineColor?: string;
  color?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  background?: string;
  /** Progress fill gradient; false paints the fill with accentColor. */
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  radius?: number | string;
}

type State = "done" | "active" | "pending";

function stepIndex(activeStep?: number): number | undefined {
  return activeStep !== undefined && Number.isFinite(activeStep)
    ? Math.floor(activeStep)
    : undefined;
}

function statesOf(items: TimelineItem[], activeStep?: number): State[] {
  const active = stepIndex(activeStep);
  return items.map((item, index) => {
    if (active !== undefined) {
      return index < active ? "done" : index === active ? "active" : "pending";
    }
    if (item.state === "done") return "done";
    if (item.state === "active" || item.state === "now") return "active";
    return "pending";
  });
}

function progressOf(states: State[], activeStep?: number): number {
  if (states.length === 0) return 0;
  if (states.length === 1) return states[0] === "pending" ? 0 : 100;
  let index = stepIndex(activeStep) ?? states.indexOf("active");
  if (index < 0) index = states.lastIndexOf("done");
  if (index < 0) return 0;
  return Math.min(100, Math.max(0, (index / (states.length - 1)) * 100));
}

/** Track ends at the first/last item centres, whatever the item count. */
function trackInset(count: number): string {
  return count > 0 ? `${50 / count}%` : "50%";
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" width="0.6875rem" height="0.6875rem" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

const badgeText: Record<State, string> = { done: "Done", active: "In progress", pending: "Pending" };

interface SelectHandlers {
  onSelect?: TimelineSelectHandler;
  onStepClick?: TimelineSelectHandler;
  onStepChange?: TimelineSelectHandler;
}

function hasHandlers(handlers: SelectHandlers): boolean {
  return Boolean(handlers.onSelect || handlers.onStepClick || handlers.onStepChange);
}

function mergeHandlers(
  onSelect?: TimelineSelectHandler,
  onStepClick?: TimelineSelectHandler,
  onStepChange?: TimelineSelectHandler,
  onChange?: TimelineSelectHandler,
): SelectHandlers {
  return {
    onSelect,
    onStepClick,
    onStepChange:
      onStepChange || onChange
        ? (item, index, event) => {
            onStepChange?.(item, index, event);
            onChange?.(item, index, event);
          }
        : undefined,
  };
}

function stepClickProps(item: TimelineItem, index: number, handlers: SelectHandlers) {
  if (item.disabled) return { "aria-disabled": true as const };
  if (!hasHandlers(handlers) && !item.onClick) return {};
  const fire = (event: MouseEvent<HTMLLIElement> | KeyboardEvent<HTMLLIElement>) => {
    item.onClick?.(item, index, event);
    handlers.onSelect?.(item, index, event);
    handlers.onStepClick?.(item, index, event);
    handlers.onStepChange?.(item, index, event);
  };
  return {
    role: "button" as const,
    tabIndex: 0,
    onClick: (event: MouseEvent<HTMLLIElement>) => {
      // A nested link or button handles its own click.
      const target = event.target as Element | null;
      const nested = target?.closest?.("a, button, input, select, textarea, [role='button']");
      if (nested && nested !== event.currentTarget) return;
      fire(event);
    },
    onKeyDown: (event: KeyboardEvent<HTMLLIElement>) => {
      if (event.target !== event.currentTarget) return;
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      fire(event);
    },
  };
}

const sizeScale: Record<TimelineSize, number> = { sm: 0.85, md: 1, lg: 1.18 };

/**
 * Scaled rem value for sm/lg. Returns undefined for md so the default
 * Tailwind classes (including responsive sizes) stay exactly as before.
 */
function sizer(size: TimelineSize): (value: number) => string | undefined {
  if (size === "md") return () => undefined;
  const factor = sizeScale[size];
  return (value) => `${Math.round(value * factor * 10) / 10 / 16}rem`;
}

function dotStyle(
  state: State,
  accentColor: string,
  doneColor: string,
  pulse: boolean,
  extra?: CSSProperties,
): CSSProperties {
  const base: CSSProperties =
    state === "done"
      ? { background: safeBackground(doneColor), borderColor: optionalColor(doneColor), color: "#fff" }
      : state === "active"
        ? { background: safeBackground(accentColor), borderColor: optionalColor(accentColor), color: "#fff" }
        : {};
  if (state === "active" && !pulse) {
    base.boxShadow = safeStyleValue(`0 0 0 5px color-mix(in srgb, ${accentColor} 18%, transparent)`);
  }
  return { ...base, ...extra };
}

function itemClass(item: TimelineItem, selectable: boolean): string {
  const cursor = selectable
    ? item.disabled
      ? " cursor-not-allowed"
      : " cursor-pointer focus-visible:[outline:2px_solid_var(--stackdiorama-coral)] focus-visible:[outline-offset:2px]"
    : "";
  return `${item.disabled ? " is-disabled" : ""}${cursor} ${item.className ?? ""}`.trimEnd();
}

function itemStyle(item: TimelineItem, extra?: CSSProperties): CSSProperties {
  return { ...extra, ...(item.disabled ? { opacity: 0.5 } : undefined), ...item.style };
}

function stateBadge(
  state: State,
  sz: (value: number) => string | undefined,
  doneColor: string,
  accentColor: string,
  accentText: string,
  className = "",
) {
  return (
    <span
      className={`rounded-[99px] px-[0.5rem] py-[0.125rem] text-[0.59375rem] font-[800] uppercase [letter-spacing:0.06em] ${className}`}
      style={{
        fontSize: sz(9.5),
        ...(state === "done"
          ? { background: safeBackground(`color-mix(in srgb, ${doneColor} 14%, var(--stackdiorama-surface))`), color: optionalColor(doneColor) }
          : state === "active"
            ? { background: safeBackground(`color-mix(in srgb, ${accentColor} 14%, var(--stackdiorama-surface))`), color: optionalColor(accentText) }
            : { background: "var(--stackdiorama-surface-2)", color: "var(--stackdiorama-faint)" }),
      }}
    >
      {badgeText[state]}
    </span>
  );
}

export function Timeline({
  items, orientation = "vertical", variant = "default", activeStep, onSelect, onStepClick, onStepChange, onChange,
  animated = true, showBadge, icon, size = "md", accentColor: accentProp,
  doneColor = "var(--stackdiorama-teal)",
  lineColor = "var(--stackdiorama-border)", color, className = "", style, children, attributes,
  background, gradient, gradientFrom, gradientVia, gradientTo, radius,
}: TimelineProps) {
  const accentColor = accentProp ?? "var(--stackdiorama-coral)";
  const accentText = accentProp ?? "var(--stackdiorama-coral-dark)";
  const handlers = mergeHandlers(onSelect, onStepClick, onStepChange, onChange);
  // The pulse keyframes are coral; a custom accent gets a static ring instead.
  const pulse = animated && accentProp === undefined;
  const sz = sizer(size);
  const states = statesOf(items, activeStep);
  const selectable = hasHandlers(handlers);
  const pct = progressOf(states, activeStep);
  const progress = variant === "progress";
  const gradientOn = gradient ?? (gradientFrom !== undefined || gradientVia !== undefined || gradientTo !== undefined);
  const fill = gradientOn
    ? safeGradient(`linear-gradient(${orientation === "vertical" ? "180deg" : "90deg"}, ${gradientFrom ?? doneColor}, ${gradientVia ?? "var(--stackdiorama-orange)"}, ${gradientTo ?? accentColor})`)
    : gradient === false ? accentColor : doneColor;
  const rootStyle = customStyle(
    { ...attributes?.style, color: optionalColor(color ?? attributes?.style?.color), ...style },
    { background: safeBackground(background), gradient: undefined, radius },
    style,
  );
  const rootClass = `stackdiorama-timeline stackdiorama-timeline--${orientation} stackdiorama-timeline--${variant} stackdiorama-timeline--${size} list-none m-0 [color:var(--stackdiorama-text)] [font-family:var(--stackdiorama-font)] ${attributes?.className ?? ""} ${className}`.trim();

  if (orientation === "horizontal") {
    return (
      <>
        <ol {...attributes} className={`${rootClass} relative mt-[0.375rem] flex p-0`} style={rootStyle}>
          <span aria-hidden="true" className="absolute top-[1.875rem] h-[0.25rem] overflow-hidden rounded-[99px]" style={{ background: safeBackground(lineColor), left: trackInset(items.length), right: trackInset(items.length), top: sz(30), height: sz(4) }}>
            <span
              className={`block h-full rounded-[99px] [background-size:200%_100%] motion-reduce:[transition:none] ${animated ? "[transition:width_0.75s_cubic-bezier(0.25,1,0.3,1)] stackdiorama-flow-shine" : ""}`}
              style={{ width: `${pct}%`, background: safeBackground(fill) }}
            />
          </span>
          {items.map((item, index) => {
            const state = states[index];
            return (
              <li
                key={index}
                className={`is-${state} relative min-w-0 flex-1 px-[0.1875rem] text-center ${state === "pending" ? "opacity-[0.6]" : ""} ${itemClass(item, selectable || Boolean(item.onClick))}`}
                style={itemStyle(item)}
                aria-current={state === "active" ? "step" : undefined}
                {...stepClickProps(item, index, handlers)}
              >
                <span
                  className="mb-[0.4375rem] block min-h-[0.875rem] text-[0.65625rem] [color:var(--stackdiorama-faint)] [font-family:var(--stackdiorama-font-mono)]"
                  style={{ fontSize: sz(10.5), minHeight: sz(14), marginBottom: sz(7) }}
                >
                  {item.time}
                </span>
                <span
                  className={`stackdiorama-timeline__dot relative z-[1] inline-grid h-[1.125rem] w-[1.125rem] place-items-center overflow-hidden rounded-full [border:3px_solid_var(--stackdiorama-border-2)] [background:var(--stackdiorama-surface)] ${animated ? "[transition:background_0.4s,border-color_0.4s,transform_0.4s]" : ""} motion-reduce:[transition:none] ${state === "active" ? "[transform:scale(1.2)]" : ""} ${state === "active" && pulse ? "stackdiorama-flow-pulse" : ""}`}
                  style={dotStyle(state, accentColor, doneColor, pulse, { width: sz(18), height: sz(18) })}
                  aria-hidden="true"
                >
                  {item.icon ?? icon ?? (state === "done" ? <Check /> : null)}
                </span>
                <strong
                  className="mt-[0.4375rem] block text-[0.75rem] [overflow-wrap:anywhere] max-[640px]:text-[0.65625rem]"
                  style={{ fontSize: sz(12), marginTop: sz(7) }}
                >
                  {item.title}
                  {(showBadge ?? progress) ? stateBadge(state, sz, doneColor, accentColor, accentText, "ml-[0.375rem] align-middle") : null}
                </strong>
                {item.description ?? item.body ? (
                  <small
                    className="mt-[0.125rem] block text-[0.6875rem] leading-[1.45] [color:var(--stackdiorama-muted)] max-[640px]:hidden"
                    style={{ fontSize: sz(11) }}
                  >
                    {item.description ?? item.body}
                  </small>
                ) : null}
              </li>
            );
          })}
        </ol>
        {children}
      </>
    );
  }

  return (
    <>
      <ol
        {...attributes}
        className={`${rootClass} relative p-0 ${progress ? "pl-[1.875rem]" : "pl-[1.625rem]"}`}
        style={size === "md" ? rootStyle : { paddingLeft: sz(progress ? 30 : 26), ...rootStyle }}
      >
        <span
          aria-hidden="true"
          className={`absolute overflow-hidden ${
            progress
              ? "bottom-[0.625rem] left-[0.5625rem] top-[0.625rem] w-[0.1875rem] rounded-[99px]"
              : "bottom-[0.5rem] left-[0.5rem] top-[0.5rem] w-[0.125rem]"
          }`}
          style={{
            background: safeBackground(lineColor),
            left: sz(progress ? 9 : 8),
            top: sz(progress ? 10 : 8),
            bottom: sz(progress ? 10 : 8),
            width: sz(progress ? 3 : 2),
          }}
        >
          {progress || gradient !== undefined || gradientFrom || gradientVia || gradientTo ? (
            <span
              className={`block w-full rounded-[99px] motion-reduce:[transition:none] ${animated ? "[transition:height_0.75s_cubic-bezier(0.25,1,0.3,1)]" : ""}`}
              style={{ height: `${pct}%`, background: safeBackground(fill) }}
            />
          ) : null}
        </span>
        {items.map((item, index) => {
          const state = states[index];
          const last = index === items.length - 1;
          return (
            <li
              key={index}
              className={`is-${state} relative ${last ? "pb-[0.125rem]" : "pb-[1.25rem]"} ${progress && state === "pending" ? "opacity-[0.62]" : ""} ${itemClass(item, selectable || Boolean(item.onClick))}`}
              style={itemStyle(item, { paddingBottom: sz(last ? 2 : 20) })}
              aria-current={state === "active" ? "step" : undefined}
              {...stepClickProps(item, index, handlers)}
            >
              <span
                className={`stackdiorama-timeline__dot absolute inline-grid place-items-center overflow-hidden rounded-full [border:3px_solid_var(--stackdiorama-border-2)] [background:var(--stackdiorama-surface)] ${animated ? "[transition:background_0.4s,border-color_0.4s,transform_0.4s]" : ""} motion-reduce:[transition:none] ${
                  progress
                    ? "left-[-1.875rem] top-[0.0625rem] z-[1] h-[1.3125rem] w-[1.3125rem]"
                    : "left-[-1.5rem] top-[0.25rem] h-[0.875rem] w-[0.875rem]"
                } ${progress && state === "active" ? "[transform:scale(1.15)]" : ""} ${
                  state === "active" && pulse ? "stackdiorama-flow-pulse" : ""
                }`}
                style={dotStyle(state, accentColor, doneColor, pulse, {
                  width: sz(progress ? 21 : 14),
                  height: sz(progress ? 21 : 14),
                  left: sz(progress ? -30 : -24),
                  top: sz(progress ? 1 : 4),
                })}
                aria-hidden="true"
              >
                {item.icon ?? icon ?? (progress && state === "done" ? <Check /> : null)}
              </span>
              {item.time ? (
                <span
                  className="block text-[0.6875rem] [color:var(--stackdiorama-faint)] [font-family:var(--stackdiorama-font-mono)]"
                  style={{ fontSize: sz(11) }}
                >
                  {item.time}
                </span>
              ) : null}
              <strong
                className={`text-[0.90625rem] ${progress ? "mt-[0.0625rem] flex flex-wrap items-center gap-[0.5rem]" : "block"}`}
                style={{ fontSize: sz(14.5) }}
              >
                {item.title}
                {(showBadge ?? progress)
                  ? stateBadge(state, sz, doneColor, accentColor, accentText, progress ? "" : "ml-[0.5rem] align-middle")
                  : null}
              </strong>
              {item.description ?? item.body ? (
                <small
                  className={`block text-[0.78125rem] leading-[1.55] [color:var(--stackdiorama-muted)] ${progress ? "mt-[0.125rem]" : ""}`}
                  style={{ fontSize: sz(12.5) }}
                >
                  {item.description ?? item.body}
                </small>
              ) : null}
            </li>
          );
        })}
      </ol>
      {children}
    </>
  );
}

export function StepFlow({
  steps, items, activeStep, onSelect, onStepClick, onStepChange, onChange,
  animated = true, icon, size = "md", variant = "default",
  accentColor: accentProp, doneColor = "var(--stackdiorama-teal)",
  lineColor = "var(--stackdiorama-border)", color, className = "", style, children, attributes,
  background, gradient, gradientFrom, gradientVia, gradientTo, radius,
}: StepFlowProps) {
  const accentColor = accentProp ?? "var(--stackdiorama-coral)";
  const accentText = accentProp ?? "var(--stackdiorama-coral-dark)";
  const handlers = mergeHandlers(onSelect, onStepClick, onStepChange, onChange);
  const pulse = animated && accentProp === undefined;
  const sz = sizer(size);
  const list = steps ?? items ?? [];
  const states = statesOf(list, activeStep);
  const selectable = hasHandlers(handlers);
  const pct = progressOf(states, activeStep);
  const compact = variant === "compact";
  const gradientOn = gradient ?? (gradientFrom !== undefined || gradientVia !== undefined || gradientTo !== undefined);
  const fill = gradientOn
    ? safeGradient(`linear-gradient(90deg, ${gradientFrom ?? doneColor}, ${gradientVia ?? "var(--stackdiorama-orange)"}, ${gradientTo ?? accentColor})`)
    : gradient === false ? accentColor : doneColor;

  return (
    <>
      <ol
        {...attributes}
        className={`stackdiorama-stepflow stackdiorama-stepflow--${variant} stackdiorama-stepflow--${size} relative m-0 flex list-none p-0 [color:var(--stackdiorama-text)] [font-family:var(--stackdiorama-font)] ${attributes?.className ?? ""} ${className}`.trim()}
        style={customStyle(
          { ...attributes?.style, color: optionalColor(color ?? attributes?.style?.color), ...style },
          { background: safeBackground(background), gradient: undefined, radius },
          style,
        )}
      >
        {!compact ? (
          <span aria-hidden="true" className="absolute top-[1.0625rem] h-[0.25rem] overflow-hidden rounded-[99px]" style={{ background: safeBackground(lineColor), left: trackInset(list.length), right: trackInset(list.length), top: sz(17), height: sz(4) }}>
            <span
              className={`block h-full rounded-[99px] [background-size:200%_100%] motion-reduce:[transition:none] ${animated ? "[transition:width_0.75s_cubic-bezier(0.25,1,0.3,1)] stackdiorama-flow-shine" : ""}`}
              style={{ width: `${pct}%`, background: safeBackground(fill) }}
            />
          </span>
        ) : null}
        {list.map((item, index) => {
          const state = states[index];
          return (
            <li
              key={index}
              className={`stackdiorama-stepflow__step is-${state} relative min-w-0 flex-1 text-center ${compact ? "" : "px-[0.25rem]"} ${!compact && state === "pending" ? "opacity-[0.62]" : ""} ${itemClass(item, selectable || Boolean(item.onClick))}`}
              style={itemStyle(item)}
              aria-current={state === "active" ? "step" : undefined}
              {...stepClickProps(item, index, handlers)}
            >
              {compact && index > 0 ? (
                <span
                  aria-hidden="true"
                  className={`absolute left-[-50%] top-[1.0625rem] h-[0.1875rem] w-full rounded-[0.5625rem] motion-reduce:[transition:none] ${animated ? "[transition:background_0.6s_ease]" : ""}`}
                  style={{
                    background:
                      safeBackground(state !== "pending"
                        ? gradient !== false && (gradient || gradientFrom || gradientVia || gradientTo)
                          ? fill
                          : doneColor
                        : lineColor),
                    top: sz(17),
                    height: sz(3),
                  }}
                />
              ) : null}
              <span
                className={`stackdiorama-stepflow__marker relative z-[1] inline-flex h-[2.25rem] w-[2.25rem] items-center justify-center overflow-hidden rounded-full [border:2px_solid_var(--stackdiorama-border-2)] [background:var(--stackdiorama-surface-2)] text-[0.8125rem] font-[800] [color:var(--stackdiorama-muted)] ${animated ? "[transition:background_0.4s,border-color_0.4s,color_0.4s,transform_0.4s]" : ""} motion-reduce:[transition:none] ${
                  !compact && state === "active" ? "[transform:scale(1.12)]" : ""
                } ${state === "active" && pulse ? "stackdiorama-flow-pulse" : ""}`}
                style={dotStyle(state, accentColor, doneColor, pulse, {
                  width: sz(36),
                  height: sz(36),
                  fontSize: sz(13),
                })}
                aria-hidden="true"
              >
                {item.icon ?? icon ?? (state === "done" ? <Check /> : index + 1)}
              </span>
              {compact ? (
                <small
                  className="mt-[0.4375rem] block text-[0.71875rem] font-[700] [color:var(--stackdiorama-muted)]"
                  style={{ fontSize: sz(11.5), marginTop: sz(7), ...(color ? { color: optionalColor(color) } : undefined) }}
                >
                  {item.title}
                </small>
              ) : (
                <>
                  <strong
                    className="mt-[0.5rem] block text-[0.78125rem] [overflow-wrap:anywhere] max-[640px]:text-[0.6875rem]"
                    style={{
                      fontSize: sz(12.5),
                      marginTop: sz(8),
                      ...(color ? { color: optionalColor(color) } : state === "active" ? { color: optionalColor(accentText) } : undefined),
                    }}
                  >
                    {item.title}
                  </strong>
                  {item.description ?? item.body ? (
                    <small
                      className="mt-[0.125rem] block text-[0.6875rem] leading-[1.45] [color:var(--stackdiorama-muted)] max-[640px]:hidden"
                      style={{ fontSize: sz(11) }}
                    >
                      {item.description ?? item.body}
                    </small>
                  ) : null}
                </>
              )}
            </li>
          );
        })}
      </ol>
      {children}
    </>
  );
}

export default Timeline;
