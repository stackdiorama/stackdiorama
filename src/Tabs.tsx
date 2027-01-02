import { useId, useState } from "react";
import type { CSSProperties, HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode } from "react";
import { customStyle, optionalColor, safeBackground, safeGradient } from "./customize";

export interface TabItem {
  value: string;
  label: ReactNode;
  content?: ReactNode;
  icon?: ReactNode;
  count?: ReactNode;
  disabled?: boolean;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
}
export interface TabsProps {
  items?: TabItem[];
  /** Space usage: `<Tabs options={["Overview", "Tracks", "Credits"]} />`. */
  options?: Array<string | TabItem>;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Alias of `onChange`, fired with the newly selected tab value. */
  onTabChange?: (value: string) => void;
  /** Fired on every tab click, including re-clicking the active tab. */
  onClick?: (value: string, event: MouseEvent<HTMLButtonElement>) => void;
  /** Alias of `onChange`, fired with the newly selected tab value. */
  onValueChange?: (value: string) => void;
  /** Fired on every tab click, including re-clicking the active tab. Keyboard selection does not fire this. */
  onTabClick?: (value: string, event: MouseEvent<HTMLButtonElement>) => void;
  variant?: "segmented" | "pill" | "underline";
  size?: "sm" | "md" | "lg";
  color?: string;
  activeBackground?: string;
  activeColor?: string;
  radius?: number | string;
  label?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
}
/**
 * Tabs matching the Space navigation `.seg`: a surface-2 segmented
 * container (radius 0.625rem, padding 0.25rem) whose active tab is a
 * surface pill with shadow. The pill variant is the Space category
 * `.tab` row (bordered tabs, slate active, gold icon); underline keeps
 * the labels on a bottom rule with a coral active underline.
 * Controlled via `value`, uncontrolled via `defaultValue`; arrow keys,
 * Home and End move between enabled tabs with automatic activation.
 */
export function Tabs({
  items: itemsProp, options, value, defaultValue, onChange, onTabChange, onClick, onValueChange, onTabClick,
  variant = "segmented", size = "md", color, activeBackground,
  activeColor, radius, label, className = "", style, children, attributes, background, gradient, gradientFrom, gradientVia, gradientTo,
}: TabsProps) {
  const items: TabItem[] = itemsProp ?? (options ?? []).map((option) =>
    typeof option === "string" ? { value: option, label: option } : option);
  const uid = useId();
  const [inner, setInner] = useState(defaultValue ?? items[0]?.value ?? "");
  const requested = value ?? inner;
  // Fall back to the first enabled tab when the requested value is stale
  // (items changed) so a panel and a tabbable tab always exist.
  const current = items.find((item) => item.value === requested)
    ?? items.find((item) => !item.disabled) ?? items[0];
  const active = current?.value ?? "";
  // Roving tabindex target: the active tab, or the first enabled tab when
  // the active tab is disabled, so the tablist stays keyboard reachable.
  const tabbable = current && !current.disabled ? current : items.find((item) => !item.disabled);
  function select(next: string) {
    // Re-selecting the active tab is a click, not a change: onClick /
    // onTabClick already fired in the click handler, so the change
    // callbacks must not fire again for the same value.
    if (next === active) {
      if (value === undefined && inner !== next) setInner(next);
      return;
    }
    if (value === undefined) setInner(next);
    onChange?.(next);
    onTabChange?.(next);
    onValueChange?.(next);
  }
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!["ArrowRight","ArrowLeft","Home","End"].includes(event.key)) return;
    const enabled = items.filter((item) => !item.disabled);
    if (!enabled.length) return;
    // Base movement on the focused tab, not only the selected one: a
    // controlled parent may not have applied the previous selection yet.
    const focused = (event.target as HTMLElement).closest?.("[role='tab']");
    const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>("[role='tab']");
    const focusedItem = focused ? items[Array.from(buttons).indexOf(focused as HTMLButtonElement)] : undefined;
    const base = focusedItem && !focusedItem.disabled ? focusedItem.value : active;
    const index = enabled.findIndex((item) => item.value === base);
    const step = event.key === "ArrowRight" ? 1 : -1;
    const next = event.key === "Home" ? enabled[0]
      : event.key === "End" ? enabled[enabled.length - 1]
      : index < 0 ? (step > 0 ? enabled[0] : enabled[enabled.length - 1])
      : enabled[(index + step + enabled.length) % enabled.length];
    event.preventDefault();
    select(next.value);
    buttons[items.indexOf(next)]?.focus();
  }
  const rootStyle = customStyle(
    { color: optionalColor(color), ...attributes?.style, ...style },
    { background: safeBackground(background), gradient, gradientFrom, gradientTo, radius },
    style,
  );
  if (gradient && gradientVia && style?.background === undefined) {
    rootStyle.background = safeGradient(`linear-gradient(120deg, ${gradientFrom ?? "#FF5A5F"}, ${gradientVia} 55%, ${gradientTo ?? "#FFC145"})`);
  }
  const pill = variant === "pill";
  const segmented = variant === "segmented";
  const hasPanel = items.some((item) => item.content !== undefined);
  const sizeStyle: CSSProperties = segmented
    ? size === "sm" ? { minHeight: "2rem", padding: "0.3125rem 0.6875rem", fontSize: "0.78125rem" }
      : size === "lg" ? { minHeight: "2.75rem", padding: "0.625rem 1.125rem", fontSize: "0.9375rem" }
      : { minHeight: "2.375rem", padding: "0.5rem 1rem", fontSize: "0.84375rem" }
    : pill
    ? size === "sm" ? { minHeight: "2rem", padding: "0.3125rem 0.6875rem", fontSize: "0.78125rem" }
      : size === "lg" ? { minHeight: "3rem", padding: "0.6875rem 1.1875rem", fontSize: "0.9375rem" }
      : { minHeight: "2.5rem", padding: "0.5rem 0.9375rem", fontSize: "0.84375rem" }
    : size === "sm" ? { minHeight: 0, padding: "0.375rem 0.625rem", fontSize: "0.78125rem" }
      : size === "lg" ? { minHeight: 0, padding: "0.6875rem 1.125rem", fontSize: "0.9375rem" }
      : { minHeight: 0, padding: "0.5rem 0.875rem", fontSize: "0.84375rem" };
  const sizeClass = segmented
    ? size === "sm" ? "min-h-[2rem] px-[0.6875rem] py-[0.3125rem] text-[0.78125rem]"
      : size === "lg" ? "min-h-[2.75rem] px-[1.125rem] py-[0.625rem] text-[0.9375rem]"
      : "min-h-[2.375rem] px-[1rem] py-[0.5rem] text-[0.84375rem]"
    : pill
    ? size === "sm" ? "min-h-[2rem] px-[0.6875rem] py-[0.3125rem] text-[0.78125rem]"
      : size === "lg" ? "min-h-[3rem] px-[1.1875rem] py-[0.6875rem] text-[0.9375rem]"
      : "min-h-[2.5rem] px-[0.9375rem] py-[0.5rem] text-[0.84375rem]"
    : size === "sm" ? "px-[0.625rem] py-[0.375rem] text-[0.78125rem]"
      : size === "lg" ? "px-[1.125rem] py-[0.6875rem] text-[0.9375rem]"
      : "px-[0.875rem] py-[0.5rem] text-[0.84375rem]";
  return (
    <div {...attributes} className={`stackdiorama-tabs [font-family:var(--stackdiorama-font)] stackdiorama-tabs--${variant} stackdiorama-tabs--${size} ${attributes?.className ?? ""} ${className}`.trim()} style={rootStyle}>
      <div className={segmented
        ? "stackdiorama-tabs__list inline-flex max-w-full flex-wrap gap-[0.125rem] rounded-[0.625rem] [border:1px_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface-2)] p-[0.25rem]"
        : pill
        ? "stackdiorama-tabs__list flex flex-wrap gap-[0.5rem] max-w-full"
        : "stackdiorama-tabs__list flex gap-[0.25rem] max-w-full overflow-x-auto [border-bottom:1px_solid_var(--stackdiorama-border)]"}
        role="tablist" aria-label={label ?? attributes?.["aria-label"]} onKeyDown={onKeyDown}>
        {items.map((item, itemIndex) => { const isActive = item === current; return (
          <button key={`${item.value}-${itemIndex}`} id={`${uid}-tab-${itemIndex}`} type="button" role="tab" aria-controls={hasPanel ? `${uid}-panel` : undefined} aria-selected={isActive} tabIndex={item === tabbable ? 0 : -1}
            disabled={item.disabled}
            className={[
              "inline-flex items-center gap-[0.4375rem] [font:inherit] font-bold cursor-pointer transition duration-[180ms]",
              sizeClass,
              segmented
                ? "rounded-[0.4375rem] border-0 bg-transparent [color:var(--stackdiorama-muted)]"
                : pill
                ? `rounded-[0.625rem] [border:1px_solid_var(--stackdiorama-border-2)] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] ${item.disabled ? "" : "hover:[border-color:var(--stackdiorama-orange)] hover:-translate-y-px"}`
                : `shrink-0 whitespace-nowrap border-0 [border-bottom:2px_solid_transparent] bg-transparent [color:var(--stackdiorama-muted)] ${item.disabled ? "" : "hover:[color:var(--stackdiorama-text)]"}`,
              isActive
                ? segmented
                  ? "is-active [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [box-shadow:var(--stackdiorama-shadow)]"
                  : pill
                  ? "is-active [background:var(--stackdiorama-slate)] [border-color:var(--stackdiorama-slate)] text-white"
                  : "is-active [color:var(--stackdiorama-coral-text)] [border-bottom-color:var(--stackdiorama-coral)]"
                : "",
              item.disabled ? "opacity-50 cursor-not-allowed" : "",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:[outline-color:var(--stackdiorama-orange)]",
            ].filter(Boolean).join(" ")}
            style={{
              ...sizeStyle,
              borderRadius: segmented || pill ? radius : undefined,
              // `color` tints inactive tabs; the active tab keeps its own
              // colors unless `activeColor` / `activeBackground` are set.
              ...(color && !isActive ? { color: optionalColor(color) } : {}),
              ...(isActive && segmented && (activeBackground || activeColor)
                ? { background: safeBackground(activeBackground), color: optionalColor(activeColor) }
                : isActive && pill
                ? {
                    background: safeBackground(activeBackground ?? "var(--stackdiorama-slate)"),
                    color: optionalColor(activeColor ?? "#fff"),
                    borderColor: optionalColor(activeBackground ?? "var(--stackdiorama-slate)"),
                  }
                : isActive && (activeBackground || activeColor)
                  ? { background: safeBackground(activeBackground), color: optionalColor(activeColor) }
                  : {}),
            }}
            onClick={(event) => { item.onClick?.(event); onClick?.(item.value, event); onTabClick?.(item.value, event); select(item.value); }}>
            {item.icon ? (
              <span className={`inline-flex flex-none [&_svg]:w-[1rem] [&_svg]:h-[1rem] ${isActive && pill && !activeColor ? "[color:var(--stackdiorama-gold)]" : ""}`} style={!isActive && color ? { color: optionalColor(color) } : isActive && activeColor ? { color: optionalColor(activeColor) } : !isActive ? { color: "var(--stackdiorama-muted)" } : undefined} aria-hidden="true">{item.icon}</span>
            ) : null}
            {item.label}
            {item.count !== undefined ? (
              <span className={`text-[0.6875rem] font-extrabold rounded-full px-[0.4375rem] py-px ${isActive && pill ? "bg-white/20 text-white" : "[background:var(--stackdiorama-surface-2)] [color:var(--stackdiorama-muted)]"}`}>{item.count}</span>
            ) : null}
          </button>
        ); })}
      </div>
      {hasPanel && current ? (
        <div id={`${uid}-panel`} role="tabpanel" tabIndex={0} aria-labelledby={`${uid}-tab-${items.indexOf(current)}`}
          className="mt-[0.75rem] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:[outline-color:var(--stackdiorama-orange)]">{current.content}</div>
      ) : null}
      {children}
    </div>
  );
}

export default Tabs;
