import { Fragment, cloneElement, isValidElement, useState } from "react";
import type {
  AnchorHTMLAttributes,
  CSSProperties,
  FocusEvent,
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  ReactElement,
  ReactNode,
} from "react";
import type { DashboardNavItem } from "./DashboardShell";
import { customStyle, optionalColor, safeBackground, safeGradient, safeStyleValue } from "./customize";
import { safeHref, safeRel } from "./safeHref";

/**
 * Placement of the bottom navigation bar, matching the Space patterns:
 * - `static` (default): in-flow bar, max-width 26.875rem, radius 0.75rem
 *   (Space `.bottomnav` component demo).
 * - `floating`: fixed bar inset 0.625rem from the viewport edges with a
 *   translucent blurred surface, radius 0.875rem, above the safe area
 *   (Space `.docs-bottomnav` mobile quick navigation).
 * - `sticky`: sticks to the bottom of its scroll container.
 * - `stacked`: fixed full-width bar attached to the bottom edge,
 *   square corners, safe-area padding (classic mobile tab bar).
 */
export type BottomNavVariant = "static" | "floating" | "sticky" | "stacked";

/** Bar density. Unset keeps the stylesheet geometry for the variant. */
export type BottomNavSize = "sm" | "md" | "lg";

/**
 * One bottom navigation entry. Extends the shared dashboard item
 * (`label`, `href`, `icon`, `badge`, `active`) with per-item
 * customization; `label` and `badge` accept any node, not only text.
 */
export interface BottomNavItem extends Omit<DashboardNavItem, "label" | "href" | "badge" | "onClick" | "disabled" | "className"> {
  label: ReactNode;
  /**
   * Link target. Optional for button-like items driven by
   * `onSelect`/`onChange`; href-less items render with `role="button"`,
   * stay in the tab order and activate with Enter or Space.
   */
  href?: string;
  badge?: ReactNode;
  /** Stable key and selection value. Falls back to `value`, then `href`. */
  id?: string;
  /** Selection value reported to `onChange` and matched by `active`. */
  value?: string;
  /** Accessible name, used when labels are hidden or not plain text. */
  ariaLabel?: string;
  /** Renders inert: no navigation, no events, removed from tab order. */
  disabled?: boolean;
  target?: AnchorHTMLAttributes<HTMLAnchorElement>["target"];
  rel?: string;
  download?: boolean | string;
  /** Per-item colors; each falls back to the matching bar-level prop. */
  color?: string;
  background?: string;
  activeColor?: string;
  activeBackground?: string;
  badgeColor?: string;
  badgeBackground?: string;
  iconSize?: number | string;
  className?: string;
  style?: CSSProperties;
  attributes?: AnchorHTMLAttributes<HTMLAnchorElement> &
    Record<`data-${string}`, string | number | boolean | undefined>;
  onClick?(item: BottomNavItem, event: MouseEvent<HTMLAnchorElement>): void;
}

export interface BottomNavProps {
  /** Navigation entries. Optional when `items` or `children` are used. */
  nav?: BottomNavItem[];
  /** Alias for `nav`; `nav` wins when both are given. */
  items?: BottomNavItem[];
  /** Controlled active entry, matched against value, id, href or label. */
  active?: string;
  /** Alias for `active`; `active` wins when both are given. */
  value?: string;
  /** Initial active entry for uncontrolled use. */
  defaultActive?: string;
  /** Alias for `defaultActive`; `defaultActive` wins when both are given. */
  defaultValue?: string;
  label?: string;
  variant?: BottomNavVariant;
  size?: BottomNavSize;
  /**
   * Distance from the bottom edge (CSS length or px). Applies to every
   * variant; for `floating` with `safeArea` it is added above the safe
   * area instead of replacing it.
   */
  offset?: number | string;
  /** Inset from the left/right edges (CSS length or px), every variant. */
  inset?: number | string;
  maxWidth?: number | string;
  zIndex?: number;
  /** Add `env(safe-area-inset-bottom)` clearance. Default true for fixed variants. */
  safeArea?: boolean;
  /** Translucent backdrop blur. Default true for `floating`, false otherwise. */
  blur?: boolean;
  /** Backdrop blur radius (CSS length or px). Implies `blur` unless `blur={false}`. */
  blurAmount?: number | string;
  /** Stack the label under the icon. Default true; false renders icon-only items. */
  showLabels?: boolean;
  /** Render item icons. Default true; false renders label-only items. */
  showIcons?: boolean;
  /** Label placement relative to the icon. Default `below`. */
  labelPosition?: "below" | "right";
  background?: string;
  color?: string;
  activeColor?: string;
  activeBackground?: string;
  badgeColor?: string;
  badgeBackground?: string;
  borderColor?: string;
  boxShadow?: string;
  /** Gap between items (CSS length or px). */
  gap?: number | string;
  /** Bar padding (CSS length or px). */
  padding?: number | string;
  /** Item corner radius (CSS length or px). */
  itemRadius?: number | string;
  iconSize?: number | string;
  /** Label font size (CSS length or px). */
  labelSize?: number | string;
  radius?: number | string;
  /** Paint the bar with a gradient instead of `background`. */
  gradient?: boolean;
  /** Gradient stops and angle; only used while `gradient` is true. */
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  /** Gradient direction in degrees. Default 135. */
  gradientAngle?: number;
  /**
   * Fired on item activation. Unlike `onNavigate` it does not prevent
   * the default anchor navigation.
   */
  onSelect?(item: BottomNavItem, event: MouseEvent<HTMLAnchorElement>): void;
  /** Fired with the selected value (item `value`/`id`, else `href`). */
  onChange?(value: string, item: BottomNavItem, event: MouseEvent<HTMLAnchorElement>): void;
  onItemClick?(item: BottomNavItem, event: MouseEvent<HTMLAnchorElement>): void;
  onItemMouseEnter?(item: BottomNavItem, event: MouseEvent<HTMLAnchorElement>): void;
  onItemMouseLeave?(item: BottomNavItem, event: MouseEvent<HTMLAnchorElement>): void;
  onItemFocus?(item: BottomNavItem, event: FocusEvent<HTMLAnchorElement>): void;
  onItemBlur?(item: BottomNavItem, event: FocusEvent<HTMLAnchorElement>): void;
  /** Navigates in-app: the anchor default is prevented before this fires. */
  onNavigate?(href: string, item: BottomNavItem, event: MouseEvent<HTMLAnchorElement>): void;
  /** Replaces the icon/label/badge content of each item. */
  renderItem?(
    item: BottomNavItem,
    state: { active: boolean; disabled: boolean; index: number },
  ): ReactNode;
  /** Extra content before the items. */
  leading?: ReactNode;
  /** Extra content after the items, before `children`. */
  trailing?: ReactNode;
  children?: ReactNode;
  itemClassName?: string;
  activeItemClassName?: string;
  iconClassName?: string;
  labelClassName?: string;
  badgeClassName?: string;
  itemStyle?: CSSProperties;
  activeItemStyle?: CSSProperties;
  iconStyle?: CSSProperties;
  labelStyle?: CSSProperties;
  badgeStyle?: CSSProperties;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  className?: string;
  style?: CSSProperties;
}

const variantRadius: Record<BottomNavVariant, string> = {
  static: "1.125rem",
  floating: "0.875rem",
  sticky: "0.75rem",
  stacked: "0",
};

const sizeMetrics: Record<
  BottomNavSize,
  { padding: string; gap: string; minHeight: string; itemPadding: string; icon: string; label: string }
> = {
  sm: { padding: "0.375rem", gap: "0.125rem", minHeight: "2.75rem", itemPadding: "0.375rem 0.125rem", icon: "1.125rem", label: "0.625rem" },
  md: { padding: "0.5rem", gap: "0.25rem", minHeight: "3.375rem", itemPadding: "0.5rem 0.125rem", icon: "1.25rem", label: "0.6875rem" },
  lg: { padding: "0.625rem", gap: "0.375rem", minHeight: "3.875rem", itemPadding: "0.625rem 0.25rem", icon: "1.5rem", label: "0.75rem" },
};

function itemValue(item: BottomNavItem): string {
  return item.value ?? item.id ?? item.href ??
    (typeof item.label === "string" ? item.label : "");
}

/**
 * Size an icon element itself, not only its wrapper: the stylesheet
 * pins `.stackdiorama-bottom-nav a svg` to 1.25rem, so a wrapper width
 * alone would leave SVG icons unresized. Elements that do not forward
 * `style` keep their own size; text icons use the wrapper font size.
 */
function sizedIcon(icon: ReactNode, size: number | string | undefined): ReactNode {
  if (size === undefined || !isValidElement(icon) || icon.type === Fragment) {
    return icon;
  }
  const element = icon as ReactElement<{ style?: CSSProperties }>;
  return cloneElement(element, {
    style: { ...element.props.style, width: size, height: size },
  });
}

export function BottomNav({
  nav, items, active, value, defaultActive, defaultValue, label,
  variant = "static", size, offset, inset, maxWidth, zIndex, safeArea, blur, blurAmount,
  showLabels = true, showIcons = true, labelPosition = "below",
  background, color, activeColor, activeBackground, badgeColor, badgeBackground,
  borderColor, boxShadow, gap, padding, itemRadius, iconSize, labelSize, radius,
  gradient, gradientFrom, gradientVia, gradientTo, gradientAngle,
  onSelect, onChange, onItemClick, onItemMouseEnter, onItemMouseLeave,
  onItemFocus, onItemBlur, onNavigate, renderItem, leading, trailing, children,
  itemClassName = "", activeItemClassName = "", iconClassName = "",
  labelClassName = "", badgeClassName = "",
  itemStyle, activeItemStyle, iconStyle, labelStyle, badgeStyle,
  attributes, className = "", style,
}: BottomNavProps) {
  const [innerActive, setInnerActive] = useState<string | undefined>(
    defaultActive ?? defaultValue,
  );
  const {
    className: attributesClassName,
    style: attributesStyle,
    "aria-label": attributesLabel,
    ...restAttributes
  } = attributes ?? {};
  const entries = nav ?? items ?? [];
  const controlledActive = active ?? value;
  const effectiveActive = controlledActive ?? innerActive;
  // An explicit value/id match wins over the href/label fallbacks, so
  // an item whose href happens to equal another item's value stays dark.
  const hasValueMatch = effectiveActive !== undefined &&
    entries.some((item) => (item.value ?? item.id) === effectiveActive);
  const fixed = variant === "floating" || variant === "stacked";
  const withSafeArea = safeArea ?? fixed;
  const withBlur = blur ?? (blurAmount !== undefined || variant === "floating");
  const metrics = size ? sizeMetrics[size] : undefined;

  const placement: CSSProperties = {};
  if (metrics) {
    placement.padding = metrics.padding;
    placement.gap = metrics.gap;
  }
  if (gap !== undefined) placement.gap = typeof gap === "number" ? `${gap / 16}rem` : gap;
  if (padding !== undefined) placement.padding = typeof padding === "number" ? `${padding}px` : padding;
  if (borderColor !== undefined) placement.borderColor = optionalColor(borderColor);
  if (boxShadow !== undefined) placement.boxShadow = safeStyleValue(boxShadow);
  if (offset !== undefined) {
    placement.bottom = withSafeArea && variant === "floating"
      ? `calc(max(env(safe-area-inset-bottom, 0rem), var(--bottom-padding, 0rem)) + ${typeof offset === "number" ? `${offset / 16}rem` : offset})`
      : offset;
  }
  if (inset !== undefined) {
    placement.left = variant === "floating" && typeof inset === "number" ? `${inset / 16}rem` : inset;
    placement.right = placement.left;
  }
  if (maxWidth !== undefined) placement.maxWidth = typeof maxWidth === "number" ? `${maxWidth / 16}rem` : maxWidth;
  if (zIndex !== undefined) placement.zIndex = zIndex;
  if (withBlur && (blurAmount !== undefined || variant === "static" || variant === "sticky")) {
    const amount = typeof blurAmount === "number" ? `${blurAmount}px` : blurAmount ?? "0.875rem";
    placement.backdropFilter = safeStyleValue(`blur(${amount})`);
    placement.WebkitBackdropFilter = safeStyleValue(`blur(${amount})`);
    if (
      (variant === "static" || variant === "sticky") &&
      background === undefined &&
      !gradient
    ) {
      placement.background = "color-mix(in srgb, var(--stackdiorama-surface) 94%, transparent)";
    }
  }
  if (withSafeArea && variant !== "floating") {
    // Keep the caller's bottom padding and add the safe area on top of
    // it, including a string shorthand such as "8px 12px" (bottom token
    // is the third, or the first when fewer are given). A shorthand
    // using calc()/var() with spaces cannot be split reliably; those
    // keep the stylesheet safe-area rule where one exists.
    let base: string | undefined;
    if (typeof padding === "number") base = `${padding}px`;
    else if (typeof padding === "string" && !/calc\(|var\(/.test(padding)) {
      const tokens = padding.trim().split(/\s+/).filter(Boolean);
      base = tokens[2] ?? tokens[0];
    } else if (padding === undefined) base = metrics?.padding ?? "0.5rem";
    if (base !== undefined) {
      placement.paddingBottom =
        `calc(${base} + max(env(safe-area-inset-bottom, 0px), var(--bottom-padding, 0px)))`;
    }
  }

  const rootStyle = customStyle(
    { ...placement, ...attributesStyle, ...(color !== undefined ? { color: optionalColor(color) } : {}) },
    {
      background: safeBackground(background), gradient, gradientFrom, gradientTo,
      // The variant default must not clobber a borderRadius the caller
      // set through attributes.style; an explicit radius prop still wins.
      radius: radius ??
        (attributesStyle?.borderRadius === undefined ? variantRadius[variant] : undefined),
    },
    style,
  );
  if (
    gradient &&
    (gradientVia !== undefined || gradientAngle !== undefined) &&
    style?.background === undefined &&
    style?.backgroundColor === undefined &&
    style?.backgroundImage === undefined
  ) {
    const angle = gradientAngle !== undefined && Number.isFinite(gradientAngle)
      ? gradientAngle
      : 135;
    rootStyle.background = safeBackground(gradientVia
      ? safeGradient(`linear-gradient(${angle}deg, ${gradientFrom ?? "var(--stackdiorama-coral, #ff5a5f)"}, ${gradientVia} 55%, ${gradientTo ?? "var(--stackdiorama-orange, #ff8a47)"})`)
      : safeGradient(`linear-gradient(${angle}deg, ${gradientFrom ?? "var(--stackdiorama-coral, #ff5a5f)"}, ${gradientTo ?? "var(--stackdiorama-orange, #ff8a47)"})`));
  }

  return (
    <nav
      {...restAttributes}
      data-variant={variant}
      data-size={size}
      className={`stackdiorama-bottom-nav stackdiorama-bottom-nav--${variant}${size ? ` stackdiorama-bottom-nav--size-${size}` : ""}${withSafeArea ? " is-safe-area" : ""}${withBlur ? " is-blur" : ""}${showLabels ? "" : " is-icon-only"} mx-auto flex [font-family:var(--stackdiorama-font)] ${attributesClassName ?? ""} ${className}`.trim()}
      aria-label={label ?? attributesLabel ?? "Mobile"}
      style={rootStyle}
    >
      {leading}
      {entries.map((item, index) => {
        const selected = itemValue(item);
        const isActive = effectiveActive !== undefined
          ? hasValueMatch
            ? effectiveActive === (item.value ?? item.id)
            : effectiveActive === item.href ||
              (typeof item.label === "string" && effectiveActive === item.label)
          : Boolean(item.active);
        const disabled = Boolean(item.disabled);
        const href = safeHref(item.href);
        const {
          className: itemAttributesClassName,
          style: itemAttributesStyle,
          onClick: itemAttributesOnClick,
          onMouseEnter: itemAttributesOnMouseEnter,
          onMouseLeave: itemAttributesOnMouseLeave,
          onFocus: itemAttributesOnFocus,
          onBlur: itemAttributesOnBlur,
          onKeyDown: itemAttributesOnKeyDown,
          "aria-label": itemAttributesLabel,
          "aria-current": itemAttributesCurrent,
          href: _itemAttributesHref,
          ...restItemAttributes
        } = item.attributes ?? {};
        void _itemAttributesHref;
        // Bar `color` tints inactive items; the active item keeps its
        // stylesheet highlight unless an active color is set. Per-item
        // colors are explicit and apply in both states.
        const itemColor = isActive
          ? item.activeColor ?? activeColor ?? item.color
          : item.color ?? color;
        const itemBackground = isActive
          ? item.activeBackground ?? activeBackground ?? item.background
          : item.background;
        const resolvedIconSize = item.iconSize ?? iconSize ?? metrics?.icon;
        const resolvedLabelSize = labelSize ?? metrics?.label;
        const accessibleName = item.ariaLabel ?? itemAttributesLabel ??
          (typeof item.label === "string" ? item.label : undefined);
        const hasBadge = item.badge !== undefined && item.badge !== null &&
          item.badge !== false && item.badge !== "";
        return (
          <a
            {...restItemAttributes}
            key={item.id ?? item.value ?? `${item.href ?? "item"}-${index}`}
            href={disabled ? undefined : href}
            role={href === undefined ? item.attributes?.role ?? "button" : item.attributes?.role}
            target={item.target ?? item.attributes?.target}
            rel={safeRel(item.target ?? item.attributes?.target, item.rel ?? item.attributes?.rel)}
            download={item.download ?? item.attributes?.download}
            className={[
              isActive ? "is-active" : "",
              disabled ? "is-disabled" : "",
              itemClassName,
              isActive ? activeItemClassName : "",
              itemAttributesClassName ?? "",
              item.className ?? "",
            ].filter(Boolean).join(" ") || undefined}
            onClick={(event) => {
              if (disabled) {
                event.preventDefault();
                return;
              }
              if (controlledActive === undefined) setInnerActive(selected);
              item.onClick?.(item, event);
              itemAttributesOnClick?.(event);
              onItemClick?.(item, event);
              onSelect?.(item, event);
              onChange?.(selected, item, event);
              // Modified clicks and non-self targets keep native
              // browser behavior (new tab/window) instead of routing.
              const modified =
                event.metaKey || event.ctrlKey || event.shiftKey ||
                event.altKey || event.button !== 0;
              const target = item.target ?? item.attributes?.target;
              if (onNavigate && href !== undefined && !event.defaultPrevented && !modified && (target === undefined || target === "_self")) {
                event.preventDefault();
                onNavigate(href, item, event);
              }
            }}
            onMouseEnter={(event) => {
              if (disabled) return;
              itemAttributesOnMouseEnter?.(event);
              onItemMouseEnter?.(item, event);
            }}
            onMouseLeave={(event) => {
              if (disabled) return;
              itemAttributesOnMouseLeave?.(event);
              onItemMouseLeave?.(item, event);
            }}
            onFocus={(event) => {
              if (disabled) return;
              itemAttributesOnFocus?.(event);
              onItemFocus?.(item, event);
            }}
            onBlur={(event) => {
              if (disabled) return;
              itemAttributesOnBlur?.(event);
              onItemBlur?.(item, event);
            }}
            onKeyDown={(event: KeyboardEvent<HTMLAnchorElement>) => {
              itemAttributesOnKeyDown?.(event);
              // Href-less items act as buttons: Enter and Space activate.
              if (
                !disabled && href === undefined && !event.defaultPrevented &&
                (event.key === "Enter" || event.key === " ")
              ) {
                event.preventDefault();
                event.currentTarget.click();
              }
            }}
            style={{
              ...(metrics
                ? { minHeight: metrics.minHeight, padding: metrics.itemPadding }
                : {}),
              ...(labelPosition === "right"
                ? { flexDirection: "row" as const, gap: "0.375rem", justifyContent: "center" }
                : {}),
              ...(itemRadius !== undefined ? { borderRadius: itemRadius } : {}),
              ...(itemColor !== undefined ? { color: optionalColor(itemColor) } : {}),
              ...(itemBackground !== undefined ? { background: safeBackground(itemBackground) } : {}),
              ...(disabled ? { opacity: 0.5, cursor: "not-allowed" } : {}),
              ...itemStyle,
              ...(isActive ? activeItemStyle : {}),
              ...itemAttributesStyle,
              ...item.style,
            }}
            aria-current={itemAttributesCurrent ?? (isActive ? "page" : undefined)}
            aria-disabled={disabled || undefined}
            aria-label={showLabels && typeof item.label === "string" &&
              !item.ariaLabel && !itemAttributesLabel
              ? undefined
              : accessibleName}
            tabIndex={disabled
              ? -1
              : item.attributes?.tabIndex ?? (href === undefined ? 0 : undefined)}
          >
            {renderItem ? renderItem(item, { active: isActive, disabled, index }) : (
              <>
                {showIcons && item.icon !== undefined && item.icon !== null && item.icon !== false ? (
                  <span
                    className={`inline-flex h-[1.25rem] w-[1.25rem] items-center justify-center [font-size:var(--stackdiorama-icon-md)] ${iconClassName}`.trim()}
                    style={{
                      ...(resolvedIconSize !== undefined
                        ? { width: resolvedIconSize, height: resolvedIconSize, fontSize: resolvedIconSize }
                        : {}),
                      ...iconStyle,
                    }}
                    aria-hidden="true"
                  >
                    {sizedIcon(item.icon, resolvedIconSize)}
                  </span>
                ) : null}
                {showLabels ? (
                  <span
                    className={labelClassName || undefined}
                    style={{
                      ...(resolvedLabelSize !== undefined ? { fontSize: resolvedLabelSize } : {}),
                      ...labelStyle,
                    }}
                  >
                    {item.label}
                  </span>
                ) : null}
                {hasBadge ? (
                  <em
                    className={badgeClassName || undefined}
                    style={{
                      ...((item.badgeBackground ?? badgeBackground) !== undefined
                        ? { background: safeBackground(item.badgeBackground ?? badgeBackground) }
                        : {}),
                      ...((item.badgeColor ?? badgeColor) !== undefined
                        ? { color: optionalColor(item.badgeColor ?? badgeColor) }
                        : {}),
                      ...badgeStyle,
                    }}
                    aria-label={typeof item.badge === "string" || typeof item.badge === "number"
                      ? String(item.badge)
                      : undefined}
                  >
                    <span className="sr-only">{item.badge}</span>
                  </em>
                ) : null}
              </>
            )}
          </a>
        );
      })}
      {trailing}
      {children}
    </nav>
  );
}

export default BottomNav;
