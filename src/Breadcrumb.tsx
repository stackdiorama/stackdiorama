import type {
  CSSProperties,
  HTMLAttributes,
  MouseEvent,
  MouseEventHandler,
  ReactNode,
} from "react";
import { customStyle, optionalColor, safeBackground } from "./customize";
import { safeHref, safeRel } from "./safeHref";

export type BreadcrumbVariant = "plain" | "soft" | "solid" | "outline";
export type BreadcrumbSize = "sm" | "md" | "lg";

/** Click event from a breadcrumb link or, for href-less items, its button. */
export type BreadcrumbItemEvent = MouseEvent<
  HTMLAnchorElement | HTMLButtonElement
>;

export type BreadcrumbItemHandler = (
  item: BreadcrumbItem,
  event: BreadcrumbItemEvent,
  index: number,
) => void;

export interface BreadcrumbItem {
  label: ReactNode;
  href?: string;
  icon?: ReactNode;
  current?: boolean;
  /** Stable key; falls back to the item index. */
  id?: string;
  /** Caller-defined value carried on the item for select handlers. */
  value?: string | number;
  /** Renders without a link or button and fires no item events. */
  disabled?: boolean;
  target?: string;
  /** Link rel; defaults to "noopener noreferrer" when target is "_blank". */
  rel?: string;
  download?: string | boolean;
  title?: string;
  ariaLabel?: string;
  /** Separator shown before this item, overriding the shared separator. */
  separator?: ReactNode;
  /** Fires alongside onSelect and onItemClick; preventDefault stops onNavigate. */
  onClick?: BreadcrumbItemHandler;
  className?: string;
  style?: CSSProperties;
  attributes?: Omit<HTMLAttributes<HTMLElement>, "onClick"> &
    Record<`data-${string}`, string | number | boolean | undefined>;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  separator?: ReactNode;
  separatorColor?: string;
  separatorClassName?: string;
  separatorStyle?: CSSProperties;
  label?: string;
  variant?: BreadcrumbVariant;
  size?: BreadcrumbSize;
  color?: string;
  currentColor?: string;
  linkColor?: string;
  itemClassName?: string;
  linkClassName?: string;
  currentClassName?: string;
  /**
   * Fires for a plain click on a linked, non-current item instead of native
   * navigation. Modified clicks (new tab/window) and non-self targets keep
   * native browser behavior and do not fire this handler.
   */
  onNavigate?: (
    href: string,
    item: BreadcrumbItem,
    event: MouseEvent<HTMLAnchorElement>,
    index: number,
  ) => void;
  /** Fires on every enabled item click, including current and href-less items. */
  onItemClick?: BreadcrumbItemHandler;
  /** Alias event fired together with onItemClick on every enabled item click. */
  onSelect?: BreadcrumbItemHandler;
  onClick?: MouseEventHandler<HTMLElement>;
  children?: ReactNode;
  attributes?: Omit<HTMLAttributes<HTMLElement>, "onClick"> &
    Record<`data-${string}`, string | number | boolean | undefined>;
  className?: string;
  style?: CSSProperties;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
}

const breadcrumbSizes = {
  sm: { fontSize: "0.75rem", gap: "0.3125rem", separator: 12, padding: "0.25rem 0.5rem" },
  md: { fontSize: "0.84375rem", gap: "0.4375rem", separator: 14, padding: "0.375rem 0.625rem" },
  lg: { fontSize: "0.9375rem", gap: "0.5625rem", separator: 16, padding: "0.5rem 0.75rem" },
} as const;

function ChevronSeparator({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={`${size / 16}rem`} height={`${size / 16}rem`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

export function Breadcrumb({
  items, separator, separatorColor, separatorClassName = "", separatorStyle,
  label, variant = "plain", size = "md", color, currentColor, linkColor,
  itemClassName = "", linkClassName = "", currentClassName = "",
  onNavigate, onItemClick, onSelect, onClick, children, attributes,
  className = "", style, background, gradient, gradientFrom, gradientTo, radius,
}: BreadcrumbProps) {
  const {
    className: attributesClassName,
    style: attributesStyle,
    onClick: attributesOnClick,
    "aria-label": attributesLabel,
    ...restAttributes
  } = (attributes ?? {}) as typeof attributes & {
    onClick?: MouseEventHandler<HTMLElement>;
  };
  const dimension = breadcrumbSizes[size];
  const padded = variant !== "plain" || background !== undefined || Boolean(gradient);
  const variantStyle: CSSProperties =
    variant === "soft"
      ? { background: "var(--stackdiorama-surface-2, #eef0f3)" }
      : variant === "solid"
        ? {
            background: "var(--stackdiorama-coral)",
            color: "var(--stackdiorama-on-coral, #fff)",
          }
        : variant === "outline"
          ? { border: "1px solid var(--stackdiorama-border)" }
          : {};

  function handleItemClick(
    item: BreadcrumbItem,
    index: number,
    href: string | undefined,
    event: BreadcrumbItemEvent,
  ) {
    (item.attributes as { onClick?: (event: BreadcrumbItemEvent) => void } | undefined)
      ?.onClick?.(event);
    item.onClick?.(item, event, index);
    onItemClick?.(item, event, index);
    onSelect?.(item, event, index);
    if (!href || !onNavigate || event.defaultPrevented) return;
    const modified =
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      event.button !== 0;
    const externalTarget = item.target !== undefined && item.target !== "_self";
    if (modified || externalTarget) return;
    event.preventDefault();
    onNavigate(href, item, event as MouseEvent<HTMLAnchorElement>, index);
  }

  return (
    <nav
      {...restAttributes}
      onClick={(event) => {
        attributesOnClick?.(event);
        onClick?.(event);
      }}
      className={`stackdiorama-breadcrumb stackdiorama-breadcrumb--${variant} stackdiorama-breadcrumb--${size} flex flex-wrap items-center font-semibold [color:var(--stackdiorama-muted)] [font-family:var(--stackdiorama-font)] ${attributesClassName ?? ""} ${className}`.trim()}
      aria-label={label ?? attributesLabel ?? "Breadcrumb"}
      style={customStyle(
        {
          fontSize: dimension.fontSize,
          gap: dimension.gap,
          ...(padded ? { padding: dimension.padding, borderRadius: "0.5rem" } : {}),
          ...variantStyle,
          ...attributesStyle,
        },
        { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius },
        style,
      )}
    >
      <ol
        className="stackdiorama-breadcrumb__list m-0 flex list-none flex-wrap items-center p-0"
        style={{ gap: dimension.gap }}
      >
        {items.map((item, index) => {
          const isCurrent =
            item.current ??
            (index === items.length - 1 &&
              !items.some((entry) => entry.current));
          const href = item.disabled || isCurrent ? undefined : safeHref(item.href);
          const clickable = Boolean(item.onClick || onItemClick || onSelect);
          const {
            className: itemAttributesClassName,
            style: itemAttributesStyle,
            ...itemAttributes
          } = item.attributes ?? {};
          const content = (
            <>
              {item.icon ? <span className="inline-flex shrink-0 items-center" aria-hidden="true">{item.icon}</span> : null}
              {item.label}
            </>
          );
          const itemStyle: CSSProperties = {
            ...(isCurrent && currentColor
              ? { color: optionalColor(currentColor) }
              : href && (linkColor || color)
                ? { color: optionalColor(linkColor ?? color) }
                : {}),
            ...itemAttributesStyle,
            ...item.style,
          };
          const sharedClassName =
            `stackdiorama-breadcrumb__item inline-flex items-center gap-[0.3125rem] ${itemAttributesClassName ?? ""} ${item.className ?? ""}`.trim();
          return (
            <li
              key={item.id ?? index}
              className={`stackdiorama-breadcrumb__entry inline-flex items-center ${itemClassName}`.trim()}
              style={{ gap: dimension.gap }}
            >
              {index ? (
                <span
                  className={`stackdiorama-breadcrumb__separator inline-flex items-center ${separatorClassName}`.trim()}
                  style={{ color: optionalColor(separatorColor), ...separatorStyle }}
                  aria-hidden="true"
                >
                  {item.separator ?? separator ?? <ChevronSeparator size={dimension.separator} />}
                </span>
              ) : null}
              {href ? (
                <a
                  {...itemAttributes}
                  href={href}
                  target={item.target}
                  rel={safeRel(item.target, item.rel)}
                  download={item.download}
                  title={item.title}
                  aria-label={item.ariaLabel}
                  className={`${sharedClassName} stackdiorama-breadcrumb__link no-underline hover:[color:var(--stackdiorama-coral-text)] focus-visible:[outline:2px_solid_var(--stackdiorama-coral)] focus-visible:[outline-offset:2px] ${linkClassName}`.trim()}
                  style={itemStyle}
                  onClick={(event) => handleItemClick(item, index, href, event)}
                >
                  {content}
                </a>
              ) : clickable && !item.disabled ? (
                <button
                  {...itemAttributes}
                  type="button"
                  title={item.title}
                  aria-label={item.ariaLabel}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`${sharedClassName} cursor-pointer border-0 bg-transparent [padding:0.375rem_0.125rem] font-[inherit] text-[inherit] hover:[color:var(--stackdiorama-coral-text)] focus-visible:[outline:2px_solid_var(--stackdiorama-coral)] focus-visible:[outline-offset:2px] ${isCurrent ? `stackdiorama-breadcrumb__current ${currentClassName}` : ""}`.trim()}
                  style={itemStyle}
                  onClick={(event) => handleItemClick(item, index, undefined, event)}
                >
                  {content}
                </button>
              ) : (
                <span
                  {...itemAttributes}
                  title={item.title}
                  aria-label={item.ariaLabel}
                  aria-current={isCurrent ? "page" : undefined}
                  aria-disabled={item.disabled || undefined}
                  className={`${sharedClassName} ${item.disabled ? "cursor-not-allowed opacity-50" : ""} ${isCurrent ? `stackdiorama-breadcrumb__current ${currentClassName}` : ""}`.trim()}
                  style={itemStyle}
                >
                  {content}
                </span>
              )}
            </li>
          );
        })}
      </ol>
      {children}
    </nav>
  );
}

export default Breadcrumb;
