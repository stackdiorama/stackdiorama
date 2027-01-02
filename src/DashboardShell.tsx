import { Children, useEffect, useId, useRef, useState } from "react";
import type {
  AnchorHTMLAttributes,
  CSSProperties,
  HTMLAttributes,
  MouseEvent,
  ReactNode,
  UIEvent,
} from "react";
import { customStyle, optionalColor, safeBackground, safeGradient, safeStyleValue } from "./customize";
import { safeHref, safeRel } from "./safeHref";
import { NotificationBell } from "./Notifications";
import type { NotificationItem } from "./Notifications";
import { ChartIcon } from "./Icons/ChartIcon";
import { CloseIcon } from "./Icons/CloseIcon";
import { DiscIcon } from "./Icons/DiscIcon";
import { HomeIcon } from "./Icons/HomeIcon";
import { LogoutIcon } from "./Icons/LogoutIcon";
import { MenuIcon } from "./Icons/MenuIcon";
import { MusicIcon } from "./Icons/MusicIcon";
import { RadioIcon } from "./Icons/RadioIcon";
import { SearchIcon } from "./Icons/SearchIcon";
import { SettingsIcon } from "./Icons/SettingsIcon";
import { StackdioIcon } from "./Icons/StackdioIcon";
import { TicketIcon } from "./Icons/TicketIcon";
import { UploadIcon } from "./Icons/UploadIcon";
import { UserIcon } from "./Icons/UserIcon";
import { WalletIcon } from "./Icons/WalletIcon";

export interface DashboardNavItem {
  label: string;
  href: string;
  icon?: ReactNode;
  badge?: string;
  active?: boolean;
  group?: string;
  /** Secondary items hide on narrow screens while expanded (Space mobileSecondary). */
  secondary?: boolean;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
  /** Extra attributes for the link; its onClick runs before onNavigate. */
  attributes?: AnchorHTMLAttributes<HTMLAnchorElement> &
    Record<`data-${string}`, string | number | boolean | undefined>;
  onClick?: (item: DashboardNavItem, event: MouseEvent<HTMLAnchorElement>) => void;
}

export type DashboardSidebarColorScheme = "auto" | "light" | "dark" | "custom";
export type DashboardShellVariant = "floating" | "docked";
export type DashboardShellSize = "sm" | "md" | "lg";

export interface DashboardShellProps {
  sidebarColorScheme?: DashboardSidebarColorScheme;
  sidebarCustomColor?: string;
  brand?: ReactNode;
  nav?: DashboardNavItem[];
  /**
   * Controlled expanded state. The host owns it, so pass false first on
   * mobile widths; uncontrolled shells start closed there on their own.
   */
  expanded?: boolean;
  /** Initial expanded state. Defaults to expanded on wide screens and closed (collapsed) on mobile widths (max-width: 45rem), where the sidebar is an overlay and opens only from the toggle button. An explicit value wins on first load. */
  defaultExpanded?: boolean;
  floating?: boolean;
  /** Shell mode. Takes precedence over `variant` and `floating`. Docked top nav stays fixed at the top and never shifts. */
  mode?: DashboardShellVariant;
  /** Alias of `mode`: floating inverse top nav, or docked. */
  variant?: DashboardShellVariant;
  /** Toggle and top action size. */
  size?: DashboardShellSize;
  /** Toggle button icon. Defaults to the menu icon. */
  icon?: ReactNode;
  /** Alias of `icon`, wins when both are given. */
  toggleIcon?: ReactNode;
  /** Sidebar close button icon. Defaults to the close icon. */
  closeIcon?: ReactNode;
  topActions?: ReactNode;
  title?: string;
  subtitle?: string;
  /** Pinned below the nav, after a flexible spacer (Settings / Sign out). */
  sidebarFooter?: ReactNode;
  mobileSecondary?: "hide" | "show";
  /** Accessible label for the sidebar navigation. */
  navLabel?: string;
  /** Accessible label for the expand/collapse button; a function receives the current expanded state. */
  toggleLabel?: string | ((expanded: boolean) => string);
  closeLabel?: string;
  onToggle?: (expanded: boolean) => void;
  /** Alias of `onToggle`, fired with the next expanded state. */
  onSidebarToggle?: (expanded: boolean) => void;
  /** Alias of `onToggle`, fired with the next expanded state. */
  onExpandedChange?: (expanded: boolean) => void;
  /** Alias of `onToggle`, fired with the next expanded state. */
  onOpenChange?: (open: boolean) => void;
  /** Fired once when the sidebar opens, or opening is requested while controlled. */
  onOpen?: () => void;
  /** Fired once when the sidebar closes, or closing is requested while controlled. */
  onClose?: () => void;
  /** Root click, composed after `attributes.onClick`. */
  onClick?: (event: MouseEvent<HTMLDivElement>) => void;
  /** Toggle button click, before the state flips. preventDefault keeps the state. */
  onToggleClick?: (
    expanded: boolean,
    event: MouseEvent<HTMLButtonElement>,
  ) => void;
  /** Close button click, before closing. preventDefault keeps it open. */
  onCloseClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  /** Backdrop click, before closing. preventDefault keeps it open. */
  onBackdropClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  /** Escape while expanded on mobile widths, before closing. */
  onEscape?: (event: globalThis.KeyboardEvent) => void;
  /** Close on Escape on mobile widths. Enabled by default. */
  closeOnEscape?: boolean;
  /**
   * Fired on nav link click. When provided, the default anchor navigation
   * is prevented so the host app can route itself (same contract as
   * BottomNav and Breadcrumb).
   */
  onNavigate?: (
    href: string,
    item: DashboardNavItem,
    event: MouseEvent<HTMLAnchorElement>,
  ) => void;
  onItemClick?: (
    item: DashboardNavItem,
    event: MouseEvent<HTMLAnchorElement>,
  ) => void;
  onContentScroll?: (event: UIEvent<HTMLElement>) => void;
  /** Default top-nav search query; filters the default content rows. */
  searchQuery?: string;
  defaultSearchQuery?: string;
  onSearchChange?: (query: string) => void;
  searchPlaceholder?: string;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> &
    Record<`data-${string}`, string | number | boolean | undefined>;
  className?: string;
  style?: CSSProperties;
  /** Notifications shown in the top-nav bell dropdown list. */
  notifications?: NotificationItem[];
  notificationsLabel?: string;
  onMarkAllRead?: () => void;
  notificationsOpen?: boolean;
  defaultNotificationsOpen?: boolean;
  onNotificationsOpenChange?: (open: boolean) => void;
  /** Avatar shown at the far right of the top nav, always fully inside. */
  avatar?: ReactNode;
  /** Shell background. Ignored while `gradient` is enabled. */
  background?: string;
  /** Enable the shell background gradient. Disabled by default. */
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  gradientAngle?: number;
  color?: string;
  topBackground?: string;
  topColor?: string;
  topRadius?: number | string;
  topClassName?: string;
  topStyle?: CSSProperties;
  sidebarBackground?: string;
  sidebarColor?: string;
  sidebarRadius?: number | string;
  sidebarClassName?: string;
  sidebarStyle?: CSSProperties;
  contentBackground?: string;
  contentColor?: string;
  contentRadius?: number | string;
  contentClassName?: string;
  contentStyle?: CSSProperties;
  /** Nav link colors for the active item. */
  activeColor?: string;
  activeBackground?: string;
  radius?: number | string;
}

const MOBILE_QUERY = "(max-width: 45rem)";
const ACTION_GAP_PX = 8;
const ACTION_SIZES: Record<DashboardShellSize, { px: number; rem: string }> = {
  sm: { px: 32, rem: "2rem" },
  md: { px: 38, rem: "2.375rem" },
  lg: { px: 44, rem: "2.75rem" },
};

/** Numeric sizes are px at the call site and render as rem. */
function rem(value: number | string | undefined): string | undefined {
  return typeof value === "number" ? `${value / 16}rem` : value;
}

function isMobileWidth(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(max-width: 45rem)").matches
  );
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

const DEFAULT_TRACK_ROWS = [
  { title: "Kawaranai Rizumu", meta: "ORU - Mada Ikiteiru", duration: "3:46", color: "#ff5a5f" },
  { title: "Garasu no Tou", meta: "ORU - Mada Ikiteiru", duration: "3:11", color: "#147a6b" },
  { title: "ORU Ningen", meta: "ORU - Mada Ikiteiru", duration: "3:48", color: "#282d35" },
  { title: "Wasurerareta Koe", meta: "ORU - Mada Ikiteiru", duration: "3:56", color: "#ff8a47" },
  { title: "O-Yurushi Mukae", meta: "ORU - Mada Ikiteiru", duration: "3:32", color: "#ffc145" },
];

export function DashboardShell({
  brand: brandProp,
  nav: navProp,
  expanded,
  defaultExpanded,
  floating = true,
  mode,
  variant,
  size = "md",
  icon,
  toggleIcon,
  closeIcon,
  topActions,
  title,
  subtitle,
  sidebarFooter,
  mobileSecondary = "hide",
  navLabel = "Dashboard",
  toggleLabel,
  closeLabel = "Close sidebar",
  onToggle,
  onSidebarToggle,
  onExpandedChange,
  onOpenChange,
  onOpen,
  onClose,
  onClick,
  onToggleClick,
  onCloseClick,
  onBackdropClick,
  onEscape,
  closeOnEscape = true,
  onNavigate,
  onItemClick,
  onContentScroll,
  searchQuery,
  defaultSearchQuery = "",
  onSearchChange,
  searchPlaceholder = "Search...",
  children,
  attributes,
  className = "",
  style,
  notifications,
  notificationsLabel,
  onMarkAllRead,
  notificationsOpen,
  defaultNotificationsOpen,
  onNotificationsOpenChange,
  avatar,
  background,
  gradient = false,
  gradientFrom = "#ff5a5f",
  gradientVia,
  gradientTo = "#ff8a47",
  gradientAngle = 135,
  color,
  topBackground,
  topColor,
  topRadius,
  topClassName = "",
  topStyle: topStyleProp,
  sidebarBackground,
  sidebarColor,
  sidebarRadius,
  sidebarClassName = "",
  sidebarStyle,
  contentBackground,
  contentColor,
  contentRadius,
  contentClassName = "",
  contentStyle,
  activeColor,
  activeBackground,
  radius,
  sidebarColorScheme = "auto",
  sidebarCustomColor,
}: DashboardShellProps) {
  const [innerExpanded, setInnerExpanded] = useState(
    () => defaultExpanded ?? !isMobileWidth(),
  );
  const [hiddenActions, setHiddenActions] = useState<number[]>([]);
  const [shrunk, setShrunk] = useState(false);
  const actionsRef = useRef<HTMLSpanElement>(null);
  const sidebarId = useId();
  const isExpanded = expanded ?? innerExpanded;
  const resolvedVariant = mode ?? variant ?? (floating ? "floating" : "docked");
  const isFloating = resolvedVariant === "floating";
  const actionSize = ACTION_SIZES[size];
  // Space defaults: a bare shell renders the full Stackdio dashboard
  // (brandmark, grouped nav, search, notifications, avatar, KPI and
  // track rows) instead of an empty placeholder. Every default is
  // replaced by passing the prop, including an empty array or node.
  const [activeLabel, setActiveLabel] = useState("Dashboard");
  const [innerSearchQuery, setInnerSearchQuery] = useState(defaultSearchQuery);
  const currentSearchQuery = searchQuery ?? innerSearchQuery;
  const searchTimer = useRef<number | undefined>(undefined);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const defaultNav: DashboardNavItem[] = [
    { label: "Dashboard", href: "#dashboard", icon: <HomeIcon />, group: "Main menu" },
    { label: "My releases", href: "#releases", icon: <DiscIcon />, badge: "12" },
    { label: "Upload", href: "#upload", icon: <UploadIcon /> },
    { label: "Radio", href: "#radio", icon: <RadioIcon />, badge: "Live" },
    { label: "Analytics", href: "#analytics", icon: <ChartIcon />, group: "Business", secondary: true },
    { label: "Royalties", href: "#royalties", icon: <WalletIcon />, secondary: true },
    { label: "Events", href: "#events", icon: <TicketIcon />, secondary: true },
  ];
  const nav = (navProp ?? defaultNav).map((item) =>
    navProp === undefined ? { ...item, active: item.label === activeLabel } : item,
  );
  const brand = brandProp ?? (
    <span className="inline-flex items-center gap-[0.5rem] min-w-0">
      <StackdioIcon variant="original" size={26} />
      {isExpanded ? <span>Stackdio</span> : null}
    </span>
  );
  const resolvedTitle = title ?? activeLabel;
  const resolvedSubtitle =
    subtitle ??
    (activeLabel === "Dashboard"
      ? "Your releases and royalties this month at a glance."
      : `${activeLabel} - Stackdio dashboard`);
  const resolvedNotifications: NotificationItem[] | undefined = notifications === undefined ? [
    {
      id: "plays", title: "Kawaranai Rizumu passed 100K plays",
      description: "Total plays up 18% this month", time: "2m", unread: true,
      icon: <ChartIcon />, iconBackground: "rgba(255,90,95,.16)", iconColor: "var(--stackdiorama-coral-text)",
    },
    {
      id: "payout", title: "Royalty payout sent",
      description: "Rp2.73M to your bank account", time: "1h", unread: true,
      icon: <WalletIcon />, iconBackground: "rgba(27,156,136,.16)", iconColor: "var(--stackdiorama-teal)",
    },
    {
      id: "followers", title: "1,240 new followers",
      description: "48,210 followers in total", time: "3h", unread: true,
      icon: <UserIcon />, iconBackground: "rgba(255,193,69,.18)", iconColor: "#b8860b",
    },
    {
      id: "event", title: "Event page approved",
      description: "ORU live session is now listed", time: "1d",
      icon: <TicketIcon />, iconBackground: "rgba(104,112,125,.16)", iconColor: "var(--stackdiorama-muted)",
    },
  ] : notifications;
  const resolvedAvatar = avatar === undefined ? (
    <span
      className="inline-grid [place-items:center] w-full h-full rounded-full [background:var(--stackdiorama-coral)] text-white text-[0.8125rem] font-[800]"
      role="img"
      aria-label="Account"
    >
      SK
    </span>
  ) : avatar;
  const setSearchQuery = (next: string) => {
    if (searchQuery === undefined) setInnerSearchQuery(next);
    window.clearTimeout(searchTimer.current);
    searchTimer.current = window.setTimeout(() => onSearchChange?.(next), 120);
  };
  const defaultSearch = (
    <label
      className="stackdiorama-shell__search inline-flex items-center gap-[0.4375rem] min-w-0 [padding:0.4375rem_0.6875rem] rounded-[0.625rem] [border:1px_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-muted)]"
      title="Search"
      onClick={() => {
        // Space inverse top nav: tapping search while the floating
        // sidebar is expanded collapses it and focuses the field.
        if (isFloating && isExpanded && isMobileWidth()) {
          setExpanded(false);
          window.setTimeout(() => searchInputRef.current?.focus(), 380);
        }
      }}
    >
      <SearchIcon aria-hidden="true" />
      <input
        ref={searchInputRef}
        type="search"
        value={currentSearchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
        autoComplete="off"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="search"
        placeholder={searchPlaceholder}
        aria-label="Search dashboard"
        className="min-w-0 w-[9rem] max-[45rem]:w-[6rem] bg-transparent border-0 outline-none [color:var(--stackdiorama-text)] [font:inherit]"
      />
    </label>
  );
  const actionItems = Children.toArray(topActions === undefined ? defaultSearch : topActions);
  const reservedCount =
    (resolvedNotifications !== undefined ? 1 : 0) + (resolvedAvatar !== undefined ? 1 : 0);

  // Overflow top actions hide whole instead of being cut off. The bell and
  // avatar are reserved first, so the avatar always stays fully inside.
  useEffect(() => {
    const container = actionsRef.current;
    if (!container) return;
    function measure() {
      const root = actionsRef.current;
      if (!root) return;
      const items = Array.from(
        root.querySelectorAll<HTMLElement>("[data-stackdiorama-action]"),
      );
      const available = root.clientWidth;
      const reserved =
        reservedCount * actionSize.px +
        Math.max(0, reservedCount + Math.min(items.length, 1) - 1) * ACTION_GAP_PX;
      let used = reserved;
      const hidden: number[] = [];
      items.forEach((item, index) => {
        const width = Math.max(actionSize.px, item.offsetWidth || actionSize.px);
        if (used + width + (index > 0 ? ACTION_GAP_PX : 0) <= available) {
          used += width + (index > 0 ? ACTION_GAP_PX : 0);
        } else {
          hidden.push(index);
        }
      });
      setHiddenActions((previous) =>
        previous.length === hidden.length &&
        previous.every((value, i) => value === hidden[i])
          ? previous
          : hidden,
      );
    }
    measure();
    const observer =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(measure);
    observer?.observe(container);
    if (container.parentElement) observer?.observe(container.parentElement);
    window.addEventListener("resize", measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [actionItems.length, reservedCount, isExpanded, isFloating, actionSize.px]);

  function setExpanded(next: boolean) {
    if (next === isExpanded) return;
    if (expanded === undefined) setInnerExpanded(next);
    onToggle?.(next);
    onSidebarToggle?.(next);
    onExpandedChange?.(next);
    onOpenChange?.(next);
    if (next) onOpen?.();
    else onClose?.();
  }
  function toggle() {
    setExpanded(!isExpanded);
  }
  // The backdrop and close button only ever close; they must not expand a
  // collapsed shell if activated while hidden.
  function closeSidebar() {
    setExpanded(false);
  }

  // Mobile widths start closed and stay closed until the toggle button is
  // pressed: the mount pass covers server-rendered markup hydrated on a
  // phone, and crossing into the mobile width closes an open drawer.
  // Crossing back to a wide screen changes nothing, so the desktop
  // collapsed or expanded state is preserved. Controlled shells and an
  // explicit defaultExpanded on first load are the host's own choice.
  const setExpandedRef = useRef(setExpanded);
  setExpandedRef.current = setExpanded;
  const controlledRef = useRef(expanded !== undefined);
  controlledRef.current = expanded !== undefined;
  const defaultExpandedRef = useRef(defaultExpanded);
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }
    const query = window.matchMedia(MOBILE_QUERY);
    if (
      query.matches &&
      !controlledRef.current &&
      defaultExpandedRef.current === undefined
    ) {
      setExpandedRef.current(false);
    }
    function onWidthChange(event: MediaQueryListEvent) {
      if (event.matches && !controlledRef.current) {
        setExpandedRef.current(false);
      }
    }
    if (typeof query.addEventListener === "function") {
      query.addEventListener("change", onWidthChange);
      return () => query.removeEventListener("change", onWidthChange);
    }
    query.addListener(onWidthChange);
    return () => query.removeListener(onWidthChange);
  }, []);

  useEffect(() => {
    if (!isExpanded || !closeOnEscape) return;
    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key !== "Escape" || !isMobileWidth()) return;
      onEscape?.(event);
      if (!event.defaultPrevented) setExpandedRef.current(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isExpanded, closeOnEscape, onEscape]);
  function handleNavClick(
    item: DashboardNavItem,
    event: MouseEvent<HTMLAnchorElement>,
  ) {
    if (item.disabled) {
      event.preventDefault();
      return;
    }
    item.onClick?.(item, event);
    onItemClick?.(item, event);
    if (navProp === undefined && !event.defaultPrevented) {
      setActiveLabel(item.label);
      if (isMobileWidth()) setExpanded(false);
    }
    const href = safeHref(item.href);
    const modified =
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
    if (onNavigate && href && !modified && !event.defaultPrevented) {
      event.preventDefault();
      onNavigate(href, item, event);
    }
  }
  const resolvedToggleLabel =
    typeof toggleLabel === "function"
      ? toggleLabel(isExpanded)
      : (toggleLabel ??
        (isExpanded ? "Collapse sidebar" : "Expand sidebar"));
  const {
    className: attributesClassName,
    style: attributesStyle,
    onClick: attributesOnClick,
    ...restAttributes
  } = attributes ?? {};
  let lastGroup = "";

  const square: CSSProperties = {
    width: actionSize.rem,
    height: actionSize.rem,
    flex: "none",
    flexShrink: 0,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    boxSizing: "border-box",
    overflow: "hidden",
  };
  // Docked: the top nav is completely static and original. It never moves,
  // shrinks or changes on expand, collapse or scroll. Floating keeps the
  // existing stylesheet behaviour untouched.
  const topStyle: CSSProperties = {
    background: safeBackground(topBackground),
    color: optionalColor(topColor),
    borderRadius: rem(topRadius),
    ...topStyleProp,
  };
  // No theme is forced here: unset colors keep the stylesheet tokens,
  // which follow prefers-color-scheme unless the host sets a theme.
  const rootStyle = customStyle(
    attributesStyle,
    {
      color: optionalColor(color),
      background: safeBackground(gradient ? undefined : background),
      gradient: false,
      radius: rem(radius),
    },
    undefined,
  );
  if (gradient) {
    rootStyle.background = safeGradient(`linear-gradient(${gradientAngle}deg, ${gradientFrom}${gradientVia ? `, ${gradientVia}` : ""}, ${gradientTo})`);
    if (
      style?.background === undefined &&
      (style?.backgroundColor !== undefined ||
        style?.backgroundImage !== undefined)
    ) {
      // The gradient shorthand would cover the explicit longhand.
      delete rootStyle.background;
    }
  }

  return (
    <div
      {...restAttributes}
      data-mode={resolvedVariant}
      data-variant={resolvedVariant}
      data-size={size}
      data-expanded={isExpanded}
      onClick={
        attributesOnClick || onClick
          ? (event) => {
              attributesOnClick?.(event);
              onClick?.(event);
            }
          : undefined
      }
      className={`stackdiorama-shell stackdiorama-shell--${resolvedVariant} stackdiorama-shell--size-${size}${isExpanded ? " is-expanded" : " is-collapsed"} ${attributesClassName ?? ""} ${className}`.trim()}
      style={{ ...rootStyle, ...style }}
    >
      <aside
        id={sidebarId}
        className={`stackdiorama-shell__sidebar ${sidebarClassName}`.trim()}
        data-color-scheme={sidebarColorScheme}
        style={{
          background: safeBackground(sidebarBackground),
          color: optionalColor(sidebarColor),
          borderRadius: rem(sidebarRadius),
          ...sidebarStyle,
          ...(sidebarCustomColor !== undefined
            ? {
                ["--stackdiorama-sb-custom" as string]: safeBackground(sidebarCustomColor),
                ["--stackdiorama-sb-custom-ink" as string]:
                  optionalColor(customInk(sidebarCustomColor)),
              }
            : null),
        }}
      >
        <div className="stackdiorama-shell__brand">
          {typeof brand === "string" || typeof brand === "number" ? (
            <>
              {!isExpanded ? (
                <span className="stackdiorama-shell__glyph inline-flex flex-none items-center justify-center" aria-hidden="true">
                  {String(brand).trim().charAt(0).toUpperCase()}
                </span>
              ) : null}
              <span>{brand}</span>
            </>
          ) : brand}
          {isExpanded ? (
            <button
              type="button"
              className="stackdiorama-shell__close"
              aria-label={closeLabel}
              onClick={(event) => {
                onCloseClick?.(event);
                if (!event.defaultPrevented) closeSidebar();
              }}
            >
              {closeIcon ?? <CloseIcon />}
            </button>
          ) : null}
        </div>
        <nav className="stackdiorama-shell__nav" aria-label={navLabel}>
          {nav.map((item) => {
            const group =
              item.group && item.group !== lastGroup ? item.group : null;
            lastGroup = item.group ?? lastGroup;
            const {
              className: itemAttributesClassName,
              style: itemAttributesStyle,
              onClick: itemAttributesOnClick,
              "aria-label": itemAttributesLabel,
              href: _itemAttributesHref,
              target: itemAttributesTarget,
              rel: itemAttributesRel,
              ...itemAttributes
            } = item.attributes ?? {};
            void _itemAttributesHref;
            return (
              <span
                key={`${item.href}-${item.label}`}
                className="stackdiorama-shell__nav-item grid gap-[0.1875rem]"
              >
                {group ? (
                  <span
                    className={`stackdiorama-shell__group${item.secondary && mobileSecondary === "hide" ? " is-secondary" : ""}`}
                  >
                    {group}
                  </span>
                ) : null}
                <a
                  {...itemAttributes}
                  href={item.disabled ? undefined : safeHref(item.href)}
                  target={item.disabled ? undefined : itemAttributesTarget}
                  rel={safeRel(itemAttributesTarget, itemAttributesRel)}
                  className={`stackdiorama-shell__link${item.active ? " is-active" : ""}${item.secondary && mobileSecondary === "hide" ? " is-secondary" : ""}${item.disabled ? " is-disabled" : ""} ${itemAttributesClassName ?? ""} ${item.className ?? ""}`.trim()}
                  aria-current={item.active ? "page" : undefined}
                  aria-disabled={item.disabled || undefined}
                  tabIndex={item.disabled ? -1 : undefined}
                  title={item.label}
                  aria-label={itemAttributesLabel ?? (isExpanded ? undefined : item.label)}
                  onClick={(event) => {
                    if (item.disabled) {
                      event.preventDefault();
                      return;
                    }
                    itemAttributesOnClick?.(event);
                    if (!event.defaultPrevented) {
                      handleNavClick(item, event);
                    }
                  }}
                  style={{
                    ...(item.disabled
                      ? { opacity: 0.5, cursor: safeStyleValue("not-allowed" as const) }
                      : item.active && (activeColor || activeBackground)
                        ? { color: optionalColor(activeColor), background: safeBackground(activeBackground) }
                        : null),
                    ...itemAttributesStyle,
                    ...item.style,
                  }}
                >
                  {item.icon ? (
                    <span
                      className="stackdiorama-shell__icon inline-flex flex-none [font-size:var(--stackdiorama-icon-md)]"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                  ) : !isExpanded ? (
                    <span
                      className="stackdiorama-shell__icon stackdiorama-shell__glyph inline-flex flex-none items-center justify-center [font-size:var(--stackdiorama-icon-md)]"
                      aria-hidden="true"
                    >
                      {item.label.trim().charAt(0).toUpperCase()}
                    </span>
                  ) : null}
                  <span className="stackdiorama-shell__label">
                    {item.label}
                  </span>
                  {item.badge ? (
                    <em className="stackdiorama-shell__badge">{item.badge}</em>
                  ) : null}
                </a>
              </span>
            );
          })}
        </nav>
        <>
          <span className="stackdiorama-shell__spacer" />
          <div className="stackdiorama-shell__footer">
            {sidebarFooter === undefined ? (
              <span className="grid gap-[0.1875rem]">
                {[
                  { label: "Settings", href: "#settings", icon: <SettingsIcon /> },
                  { label: "Sign out", href: "#sign-out", icon: <LogoutIcon /> },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    title={item.label}
                    aria-label={isExpanded ? undefined : item.label}
                    className={`stackdiorama-shell__link${activeLabel === item.label ? " is-active" : ""}`}
                    aria-current={activeLabel === item.label ? "page" : undefined}
                    onClick={(event) => handleNavClick(item, event)}
                  >
                    <span className="stackdiorama-shell__icon inline-flex flex-none [font-size:var(--stackdiorama-icon-md)]" aria-hidden="true">
                      {item.icon}
                    </span>
                    <span className="stackdiorama-shell__label">{item.label}</span>
                  </a>
                ))}
              </span>
            ) : sidebarFooter}
          </div>
        </>
      </aside>
      <button
        type="button"
        className="stackdiorama-shell__backdrop"
        aria-label={closeLabel}
        aria-hidden={!isExpanded || undefined}
        tabIndex={-1}
        onClick={(event) => {
          onBackdropClick?.(event);
          if (!event.defaultPrevented) closeSidebar();
        }}
      />
      <div className="stackdiorama-shell__main">
        <header
          className={`stackdiorama-shell__top${shrunk && isFloating ? " is-shrunk" : ""} ${topClassName}`.trim()}
          style={topStyle}
        >
          <button
            type="button"
            className="stackdiorama-icon-btn stackdiorama-shell__toggle inline-flex items-center justify-center w-[2.375rem] h-[2.375rem] [border:0.0625rem_solid_var(--stackdiorama-border)] rounded-[0.625rem] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] cursor-pointer [font:inherit] flex-none [aspect-ratio:1] [font-size:var(--stackdiorama-icon-md)] [font-family:var(--stackdiorama-font)]"
            style={{ ...square, flexShrink: 0 }}
            aria-label={resolvedToggleLabel}
            aria-expanded={isExpanded}
            aria-controls={sidebarId}
            onClick={(event) => {
              onToggleClick?.(!isExpanded, event);
              if (!event.defaultPrevented) toggle();
            }}
          >
            {toggleIcon ?? icon ?? <MenuIcon />}
          </button>
          <span className="stackdiorama-shell__title">
            <b>{resolvedTitle}</b>
            {resolvedSubtitle ? <small>{resolvedSubtitle}</small> : null}
          </span>
          <span
            ref={actionsRef}
            className="stackdiorama-shell__actions [margin-left:auto] flex items-center gap-[0.5rem] flex-none min-w-[0] overflow-visible"
            style={{
              position: "relative",
              marginLeft: "auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: "0.5rem",
              flex: "1 1 auto",
              minWidth: 0,
              overflow: "visible",
            }}
          >
            {actionItems.map((item, index) => {
              const hidden = hiddenActions.includes(index);
              return (
                <span
                  key={index}
                  data-stackdiorama-action=""
                  className="stackdiorama-shell__action"
                  aria-hidden={hidden || undefined}
                  style={
                    hidden
                      ? {
                          ...square,
                          position: "absolute",
                          visibility: "hidden",
                          pointerEvents: "none",
                        }
                      : {
                          ...square,
                          width: "max-content",
                          minWidth: actionSize.rem,
                          overflow: "visible",
                        }
                  }
                >
                  {item}
                </span>
              );
            })}
            {resolvedNotifications !== undefined ? (
              <span
                className="stackdiorama-shell__action stackdiorama-shell__notifications"
                style={{ ...square, overflow: "visible" }}
              >
                <NotificationBell
                  notifications={resolvedNotifications}
                  label={notificationsLabel}
                  onMarkAllRead={onMarkAllRead}
                  open={notificationsOpen}
                  defaultOpen={defaultNotificationsOpen}
                  onOpenChange={onNotificationsOpenChange}
                />
              </span>
            ) : null}
            {resolvedAvatar !== undefined ? (
              <span
                className="stackdiorama-shell__action stackdiorama-shell__avatar"
                style={{ ...square, borderRadius: "50%" }}
              >
                {resolvedAvatar}
              </span>
            ) : null}
          </span>
        </header>
        <section
          className={`stackdiorama-shell__content ${contentClassName}`.trim()}
          style={{
            background: safeBackground(contentBackground),
            color: optionalColor(contentColor),
            borderRadius: rem(contentRadius),
            ...contentStyle,
          }}
          onScroll={(event) => {
            setShrunk(event.currentTarget.scrollTop > 8);
            onContentScroll?.(event);
          }}
        >
          {children === undefined ? (
            <div className="grid gap-[1rem]">
              <div className="grid grid-cols-1 min-[45rem]:grid-cols-3 gap-[0.75rem] min-w-0">
                {[
                  { label: "Total plays", value: "269.6K", delta: "18% this month" },
                  { label: "Royalties", value: "Rp2.73M", delta: "9% this month" },
                  { label: "Followers", value: "48,210", delta: "1,240 new" },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="grid gap-[0.25rem] [padding:1rem] rounded-[0.875rem] [border:1px_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)]"
                  >
                    <span className="text-[0.8125rem] [color:var(--stackdiorama-muted)]">{kpi.label}</span>
                    <strong className="text-[1.5rem] leading-none">{kpi.value}</strong>
                    <span className="text-[0.8125rem] font-semibold [color:var(--stackdiorama-teal)]">
                      {"\u25b2"} {kpi.delta}
                    </span>
                  </div>
                ))}
              </div>
              <p className="m-0 text-[0.875rem] [color:var(--stackdiorama-muted)]">
                Scroll down - watch the top nav shrink. Back to the top and it returns.
              </p>
              <div className="grid gap-[0.5rem]">
                {[...DEFAULT_TRACK_ROWS, ...DEFAULT_TRACK_ROWS]
                  .map((row, index) => ({ ...row, key: `${row.title}-${index}` }))
                  .concat([
                    { title: "Radio slot booked", meta: "Friday 19:00 WIB - Stackdio Radio", duration: "Live", color: "#147a6b", key: "radio-slot" },
                    { title: "Royalty payout", meta: "December earnings sent to your account", duration: "Rp2.73M", color: "#ffc145", key: "payout" },
                  ])
                  .filter((row) => {
                    const query = currentSearchQuery.trim().toLowerCase();
                    return !query || `${row.title} ${row.meta}`.toLowerCase().includes(query);
                  })
                  .map((row) => (
                    <div
                      key={row.key}
                      className="flex items-center gap-[0.75rem] [padding:0.625rem_0.75rem] rounded-[0.75rem] [border:1px_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)]"
                    >
                      <span
                        className="grid [place-items:center] w-[2.75rem] h-[2.75rem] flex-none rounded-[0.625rem] text-white"
                        style={{ background: safeBackground(row.color) }}
                        aria-hidden="true"
                      >
                        <MusicIcon />
                      </span>
                      <span className="grid min-w-0 flex-1">
                        <strong className="overflow-hidden text-ellipsis whitespace-nowrap">{row.title}</strong>
                        <small className="[color:var(--stackdiorama-muted)] overflow-hidden text-ellipsis whitespace-nowrap">{row.meta}</small>
                      </span>
                      <span className="[font-family:var(--stackdiorama-font-mono)] text-[0.8125rem] [color:var(--stackdiorama-muted)]">
                        {row.duration}
                      </span>
                    </div>
                  ))}
              </div>
              <p className="m-0 text-[0.875rem] [color:var(--stackdiorama-muted)]">
                End of the dashboard content. Scroll back up.
              </p>
            </div>
          ) : children}
        </section>
      </div>
    </div>
  );
}

export default DashboardShell;
