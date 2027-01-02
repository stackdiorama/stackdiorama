import { useEffect, useRef, useState } from "react";
import type {
  AnchorHTMLAttributes,
  CSSProperties,
  HTMLAttributes,
  MouseEvent,
  ReactNode,
} from "react";
import type { DashboardNavItem } from "./DashboardShell";

import { customStyle, optionalColor, safeBackground } from "./customize";
import { safeHref, safeRel } from "./safeHref";

export type SidebarIconName =
  | "home"
  | "layers"
  | "bolt"
  | "pencil"
  | "check-circle"
  | "bell"
  | "menu"
  | "grid"
  | "play"
  | "list"
  | "star"
  | "chevron-down"
  | "download"
  | "code"
  | "music";

const iconPaths: Record<SidebarIconName, ReactNode> = {
  home: (
    <>
      <path d="m3 10.5 9-7.5 9 7.5" />
      <path d="M5 9.5V21h14V9.5" />
      <path d="M9.5 21v-6h5v6" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5" />
    </>
  ),
  bolt: <path d="M13 2 4 14h6l-1 8 9-12h-6Z" />,
  pencil: <path d="M16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4.2 1.2L5 16Z" />,
  "check-circle": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.5 2.5 2.5 4.5-5.5" />
    </>
  ),
  bell: (
    <>
      <path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6" />
      <path d="M10 20a2.2 2.2 0 0 0 4 0" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h10" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
    </>
  ),
  play: <path d="M7 4.5v15l13-7.5Z" fill="currentColor" stroke="none" />,
  list: <path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01" />,
  star: (
    <path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7 6.6 19.6l1.1-6L3.2 9.4l6.1-.8Z" />
  ),
  download: (
    <>
      <path d="M12 4v12m0 0 4.5-4.5M12 16 7.5 11.5" />
      <path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
    </>
  ),
  code: <path d="m8 8-4 4 4 4M16 8l4 4-4 4" />,
  music: (
    <>
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </>
  ),
  "chevron-down": <path d="m6 9 6 6 6-6" />,
};

function SidebarIcon({ name }: { name: SidebarIconName }) {
  return (
    <svg
      className="stackdiorama-sidebar__icon [width:var(--stackdiorama-icon-md)] [height:var(--stackdiorama-icon-md)] flex-none"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {iconPaths[name]}
    </svg>
  );
}

export interface SidebarCategory {
  label: string;
  icon?: SidebarIconName;
  href?: string;
  items: DashboardNavItem[];
  defaultOpen?: boolean;
  className?: string;
  style?: CSSProperties;
  /** Extra attributes for the category section element. */
  attributes?: HTMLAttributes<HTMLElement> &
    Record<`data-${string}`, string | number | boolean | undefined>;
}

export interface SidebarHomeItem {
  label: string;
  href: string;
  icon?: SidebarIconName;
  badge?: string;
  active?: boolean;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
  /** Extra attributes for the link; its onClick runs before onClick/onNavigate. */
  attributes?: AnchorHTMLAttributes<HTMLAnchorElement> &
    Record<`data-${string}`, string | number | boolean | undefined>;
  onClick?: (item: DashboardNavItem, event: MouseEvent<HTMLAnchorElement>) => void;
}

export type SidebarColorScheme = "auto" | "light" | "dark" | "custom";

export interface SidebarProps {
  colorScheme?: SidebarColorScheme;
  customColor?: string;
  brand?: ReactNode;
  /** Flat navigation, used when no categories are given. */
  nav?: DashboardNavItem[];
  /** Header title, for example "Components". */
  title?: string;
  /** Header note. Defaults to the item and category counts. */
  subtitle?: string;
  /** Gradient start row above the categories, for example Welcome. */
  home?: SidebarHomeItem;
  /** Quick links under home, for example How to install, Usage, Credits. */
  quickLinks?: SidebarHomeItem[];
  /** Collapsible categories; expanding one lists its item slugs. */
  categories?: SidebarCategory[];
  /** Extra content rendered above the nav, for example a search field. */
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  background?: string;
  color?: string;
  radius?: number | string;
  attributes?: HTMLAttributes<HTMLElement> &
    Record<`data-${string}`, string | number | boolean | undefined>;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  /** Collapse to an icon rail: labels, title, and badges hide. */
  collapsed?: boolean;
  /** Active item href or label; overrides per-item active flags. */
  active?: string;
  /** Pinned below the nav, after a flexible spacer (Settings / Sign out). */
  footer?: ReactNode;
  /** Called instead of following the link, for SPA routing. */
  onNavigate?: (href: string, item: DashboardNavItem) => void;
  /** Category expand/collapse. */
  onCategoryToggle?: (label: string, expanded: boolean) => void;
  onExpandedChange?: (label: string, expanded: boolean) => void;
}

function customInk(hex?: string) {
  const match = /^#?([0-9a-f]{6})$/i.exec(hex ?? "");
  if (!match) return "#ffffff";
  const value = parseInt(match[1], 16);
  const luminance =
    (0.299 * (value >> 16) +
      0.587 * ((value >> 8) & 255) +
      0.114 * (value & 255)) /
    255;
  return luminance > 0.62 ? "#20242c" : "#ffffff";
}

export function Sidebar({
  brand,
  nav = [],
  title,
  subtitle,
  home,
  quickLinks = [],
  categories,
  children,
  className = "",
  style,
  background,
  color,
  radius,
  colorScheme = "auto",
  customColor,
  attributes,
  gradient,
  gradientFrom,
  gradientTo,
  collapsed = false,
  active,
  onNavigate,
  onCategoryToggle,
  onExpandedChange,
  footer,
}: SidebarProps) {
  const [open, setOpen] = useState<ReadonlySet<string>>(
    () =>
      new Set(
        (categories ?? [])
          .filter(
            (category) =>
              category.defaultOpen ||
              category.items.some(
                (item) =>
                  item.active ||
                  (active !== undefined &&
                    (item.href === active || item.label === active)),
              ),
          )
          .map((category) => category.label),
      ),
  );

  function toggle(label: string) {
    const expanded = !open.has(label);
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(label)) next.delete(label);
      else next.add(label);
      return next;
    });
    onCategoryToggle?.(label, expanded);
    onExpandedChange?.(label, expanded);
  }

  const isActive = (item: DashboardNavItem) =>
    active !== undefined
      ? item.href === active || item.label === active
      : Boolean(item.active);
  // A route change must reveal the active item, including when the
  // categories arrive after `active` was already set. The key is the
  // active value plus the matching category labels, so inline category
  // arrays never reopen a category the user just collapsed.
  const activeLabels = (categories ?? [])
    .filter((category) => category.items.some((item) => isActive(item)))
    .map((category) => category.label);
  const activeKey = active === undefined ? "" : `${active}|${activeLabels.join("|")}`;
  const seenActiveKey = useRef(activeKey);
  useEffect(() => {
    if (seenActiveKey.current === activeKey) return;
    seenActiveKey.current = activeKey;
    if (!activeLabels.length) return;
    setOpen((current) => new Set([...current, ...activeLabels]));
    // activeLabels is derived from activeKey's inputs.
  }, [activeKey]);
  // Categories loaded after mount still honour defaultOpen/active items.
  // A defaultOpen change (for example entering search) opens or closes
  // that category once; unchanged values never fight the user.
  const seenCategories = useRef(
    new Map((categories ?? []).map((c) => [c.label, Boolean(c.defaultOpen)])),
  );
  const categoriesKey = (categories ?? [])
    .map((c) => `${c.label}:${c.defaultOpen ? 1 : 0}`)
    .join("|");
  useEffect(() => {
    const fresh = (categories ?? []).filter(
      (c) => !seenCategories.current.has(c.label),
    );
    const changed = (categories ?? []).filter(
      (c) =>
        seenCategories.current.has(c.label) &&
        seenCategories.current.get(c.label) !== Boolean(c.defaultOpen),
    );
    (categories ?? []).forEach((c) =>
      seenCategories.current.set(c.label, Boolean(c.defaultOpen)),
    );
    const opening = [
      ...fresh
        .filter((c) => c.defaultOpen || c.items.some((item) => isActive(item)))
        .map((c) => c.label),
      ...changed.filter((c) => c.defaultOpen).map((c) => c.label),
    ];
    const closing = changed
      .filter((c) => !c.defaultOpen && !c.items.some((item) => isActive(item)))
      .map((c) => c.label);
    if (opening.length || closing.length) {
      setOpen((current) => {
        const next = new Set(current);
        opening.forEach((label) => next.add(label));
        closing.forEach((label) => next.delete(label));
        return next;
      });
    }
    // Runs when the category label/defaultOpen set changes.
  }, [categoriesKey]);
  const navigate =
    (item: DashboardNavItem) => (event: MouseEvent<HTMLAnchorElement>) => {
      if (item.disabled) {
        event.preventDefault();
        return;
      }
      item.attributes?.onClick?.(event);
      item.onClick?.(item, event);
      /* Modified clicks keep native behaviour (new tab/window); SPA
         routing only intercepts a plain primary click. */
      const modified = event.metaKey || event.ctrlKey || event.shiftKey
        || event.altKey || event.button !== 0;
      const href = safeHref(item.href);
      if (onNavigate && href && !modified && !event.defaultPrevented) {
        event.preventDefault();
        onNavigate(href, item);
      }
    };
  const linkProps = (item: DashboardNavItem, baseClass = "") => {
    const {
      className: itemAttributesClassName,
      style: itemAttributesStyle,
      onClick: _itemAttributesOnClick,
      href: _itemAttributesHref,
      target: itemAttributesTarget,
      rel: itemAttributesRel,
      title: itemAttributesTitle,
      "aria-label": itemAttributesLabel,
      tabIndex: itemAttributesTabIndex,
      ...itemAttributes
    } = (item.attributes ?? {}) as AnchorHTMLAttributes<HTMLAnchorElement> &
      Record<`data-${string}`, string | number | boolean | undefined>;
    void _itemAttributesOnClick;
    void _itemAttributesHref;
    return {
      ...itemAttributes,
      // A disabled or script-scheme link keeps no href, so middle click
      // and the context menu cannot follow it past the click guard.
      href: item.disabled ? undefined : safeHref(item.href),
      target: item.disabled ? undefined : itemAttributesTarget,
      rel: safeRel(itemAttributesTarget, itemAttributesRel),
      className:
        `${baseClass}${isActive(item) ? " is-active" : ""}${item.disabled ? " is-disabled" : ""} ${itemAttributesClassName ?? ""} ${item.className ?? ""}`.trim() ||
        undefined,
      style: { ...itemAttributesStyle, ...item.style },
      "aria-current": isActive(item) ? ("page" as const) : undefined,
      "aria-disabled": item.disabled || undefined,
      tabIndex: item.disabled ? -1 : itemAttributesTabIndex,
      title: itemAttributesTitle ?? (collapsed ? item.label : undefined),
      "aria-label": itemAttributesLabel ?? (collapsed ? item.label : undefined),
      onClick: navigate(item),
    };
  };
  const homeItem = (item: SidebarHomeItem): DashboardNavItem => ({
    label: item.label,
    href: item.href,
    badge: item.badge,
    active: item.active,
    disabled: item.disabled,
    className: item.className,
    style: item.style,
    attributes: item.attributes,
    onClick: item.onClick,
  });
  const railGlyph = (item: DashboardNavItem) =>
    item.icon ??
    (collapsed ? (
      <span aria-hidden="true" className="stackdiorama-sidebar__glyph">{item.label.trim().charAt(0).toUpperCase()}</span>
    ) : null);

  const total = (categories ?? []).reduce(
    (sum, category) => sum + category.items.length,
    0,
  );
  const headerNote =
    subtitle ??
    (categories
      ? `${total} \u00B7 ${categories.length} categories`
      : undefined);

  const {
    className: attributesClassName,
    style: attributesStyle,
    ...restAttributes
  } = attributes ?? {};
  let lastGroup = "";
  return (
    <aside
      {...restAttributes}
      data-color-scheme={colorScheme}
      className={`stackdiorama-sidebar ${categories ? "is-docs" : "is-app"}${collapsed ? " is-collapsed" : ""} ${attributesClassName ?? ""} ${className}`.trim()}
      style={customStyle(
        {
          ...attributesStyle,
          ...(customColor
            ? {
                ["--stackdiorama-sb-custom" as string]: safeBackground(customColor),
                ["--stackdiorama-sb-custom-ink" as string]:
                  optionalColor(customInk(customColor)),
              }
            : null),
          ...(color
            ? {
                ["--stackdiorama-sb-ink" as string]: safeBackground(color),
                ["--stackdiorama-sb-muted" as string]: safeBackground(color),
                ["--stackdiorama-sb-faint" as string]: safeBackground(color),
              }
            : null),
        },
        { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius },
        style,
      )}
    >
      {brand ? (
        <strong className="stackdiorama-sidebar__brand">
          {collapsed && (typeof brand === "string" || typeof brand === "number") ? (
            <>
              <span className="stackdiorama-sidebar__glyph" aria-hidden="true">
                {String(brand).trim().charAt(0).toUpperCase()}
              </span>
              <span>{brand}</span>
            </>
          ) : brand}
        </strong>
      ) : null}
      {(title || headerNote) && !collapsed ? (
        <div className="stackdiorama-sidebar__head flex items-baseline justify-between gap-[0.75rem]">
          {title ? <strong>{title}</strong> : null}
          {headerNote ? <small>{headerNote}</small> : null}
        </div>
      ) : null}
      {collapsed ? null : children}
      {home ? (
        <a {...linkProps(homeItem(home), "stackdiorama-sidebar__home")}>
          <SidebarIcon name={home.icon ?? "home"} />
          <span>{home.label}</span>
          {home.badge ? <em>{home.badge}</em> : null}
        </a>
      ) : null}
      {quickLinks.map((link, index) => (
        <a
          key={`${link.href}-${link.label}-${index}`}
          {...linkProps(homeItem(link), "stackdiorama-sidebar__home stackdiorama-sidebar__quick")}
        >
          {link.icon ? (
            <SidebarIcon name={link.icon} />
          ) : collapsed ? (
            <span aria-hidden="true" className="stackdiorama-sidebar__glyph">
              {link.label.trim().charAt(0).toUpperCase()}
            </span>
          ) : null}
          <span>{link.label}</span>
          {link.badge ? <em>{link.badge}</em> : null}
        </a>
      ))}
      {categories ? (
        <nav aria-label="Sidebar" className="stackdiorama-sidebar__categories">
          {categories.map((category, categoryIndex) => {
            const expanded = open.has(category.label);
            const categoryHref = safeHref(category.href);
            return (
              <section
                key={`${category.label}-${categoryIndex}`}
                {...category.attributes}
                className={`stackdiorama-sidebar__group${category.items.some((item) => isActive(item)) ? " is-active" : ""} ${category.attributes?.className ?? ""} ${category.className ?? ""}`.trim()}
                style={{ ...category.attributes?.style, ...category.style }}
              >
                <div className="stackdiorama-sidebar__cat-row">
                  {categoryHref && !collapsed ? (
                    <a
                      href={categoryHref}
                      className="stackdiorama-sidebar__category-toggle"
                      title={collapsed ? category.label : undefined}
                      aria-label={collapsed ? category.label : undefined}
                      onClick={onNavigate ? (event) => {
                        if (event.metaKey || event.ctrlKey || event.shiftKey
                          || event.altKey || event.button !== 0) return;
                        event.preventDefault();
                        onNavigate(categoryHref, {
                          label: category.label,
                          href: categoryHref,
                        });
                      } : undefined}
                    >
                      {category.icon ? (
                        <SidebarIcon name={category.icon} />
                      ) : collapsed ? (
                        <span aria-hidden="true" className="stackdiorama-sidebar__glyph">
                          {category.label.trim().charAt(0).toUpperCase()}
                        </span>
                      ) : null}
                      <span>{category.label}</span>
                      <em>{category.items.length}</em>
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="stackdiorama-sidebar__category-toggle"
                      title={collapsed ? category.label : undefined}
                      aria-label={collapsed ? category.label : undefined}
                      aria-expanded={expanded}
                      onClick={() => toggle(category.label)}
                    >
                      {category.icon ? (
                        <SidebarIcon name={category.icon} />
                      ) : collapsed ? (
                        <span aria-hidden="true" className="stackdiorama-sidebar__glyph">
                          {category.label.trim().charAt(0).toUpperCase()}
                        </span>
                      ) : null}
                      <span>{category.label}</span>
                      <em>{category.items.length}</em>
                    </button>
                  )}
                  {collapsed ? null : (
                  <button
                    type="button"
                    className={`stackdiorama-sidebar__expand${expanded ? " is-open" : ""}`}
                    aria-expanded={expanded}
                    aria-label={`Expand or collapse ${category.label}`}
                    onClick={() => toggle(category.label)}
                  >
                    <SidebarIcon name="chevron-down" />
                  </button>
                  )}
                </div>
                {expanded ? (
                  <div className="stackdiorama-sidebar__items grid gap-[0.125rem] [padding:0.125rem_0_0.75rem]"
                    style={collapsed ? { marginLeft: 0, paddingLeft: 0, borderLeft: "none" } : undefined}>
                    {category.items.map((item, index) => (
                      <span
                        key={`${item.href}-${item.label}-${index}`}
                        className="stackdiorama-sidebar__item-wrap"
                      >
                        {item.group &&
                        item.group !== category.items[index - 1]?.group &&
                        !collapsed ? (
                          <span className="stackdiorama-sidebar__subcat">
                            {item.group}
                          </span>
                        ) : null}
                        <a {...linkProps(item)}>
                          {railGlyph(item)}
                          <span>{item.label}</span>
                          {item.badge ? <em>{item.badge}</em> : null}
                        </a>
                      </span>
                    ))}
                  </div>
                ) : null}
              </section>
            );
          })}
        </nav>
      ) : (
        <nav aria-label="Sidebar">
          {nav.map((item, index) => {
            const group =
              item.group && item.group !== lastGroup ? item.group : null;
            lastGroup = item.group ?? "";
            return (
              <span
                key={`${item.href}-${item.label}-${index}`}
                className="grid gap-[0.1875rem]"
              >
                {group ? (
                  <span className="stackdiorama-sidebar__label">{group}</span>
                ) : null}
                <a {...linkProps(item)}>
                  {railGlyph(item)}
                  <span>{item.label}</span>
                  {item.badge ? <em>{item.badge}</em> : null}
                </a>
              </span>
            );
          })}
        </nav>
      )}
      {footer ? (
        <>
          <span className="stackdiorama-sidebar__spacer" />
          {footer}
        </>
      ) : null}
    </aside>
  );
}

export default Sidebar;
