import { safeColor, optionalColor, safeBackground, safeGradient, safeStyleValue } from "./customize";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import { ChevronLeftIcon } from "./Icons/ChevronLeftIcon";
import { ChevronRightIcon } from "./Icons/ChevronRightIcon";
import { CloseIcon } from "./Icons/CloseIcon";
import { LockIcon } from "./Icons/LockIcon";
import { LockOpenIcon } from "./Icons/LockOpenIcon";
import { MaximizeIcon } from "./Icons/MaximizeIcon";
import { MinusIcon } from "./Icons/MinusIcon";
import { MoreIcon } from "./Icons/MoreIcon";
import { PlusIcon } from "./Icons/PlusIcon";
import { RepeatIcon } from "./Icons/RepeatIcon";
import { StarIcon } from "./Icons/StarIcon";

export type BrowserFrameViewport = "desktop" | "tablet" | "mobile";

/** Browser chrome flavour. "default" keeps the original Stackdio chrome. */
export type BrowserFrameVariant =
  | "default"
  | "chrome"
  | "safari"
  | "firefox"
  | "edge"
  | "minimal";

/** Preset frame widths, or an explicit width as a number or CSS length. */
export type BrowserFrameSize = "sm" | "md" | "lg" | number | (string & {});

export interface BrowserFrameTab {
  /** Stable tab identity, used as the React key when given. */
  id?: string;
  /** Tab title. `label` is kept as a backwards-compatible alias. */
  title?: string;
  label?: string;
  url?: string;
  href?: string;
  favicon?: ReactNode;
  /** Initial selection only; use `activeTab` for controlled selection. */
  active?: boolean;
  bookmarked?: boolean;
}

export interface BrowserFrameProps {
  /** Address shown in the address bar. Pass "" to show `placeholder`. */
  url?: string;
  /** Title of the default tab, used when `tabs` is not given. */
  title?: string;
  /** Placeholder text for the address input. */
  placeholder?: string;
  /** Accessible label for the address input. */
  addressLabel?: string;
  variant?: BrowserFrameVariant;
  /** Default tab favicon, used when a tab has no `favicon` of its own. */
  icon?: ReactNode;
  backIcon?: ReactNode;
  forwardIcon?: ReactNode;
  reloadIcon?: ReactNode;
  lockIcon?: ReactNode;
  /** Shown instead of the lock for insecure (http) addresses. */
  insecureIcon?: ReactNode;
  bookmarkIcon?: ReactNode;
  menuIcon?: ReactNode;
  newTabIcon?: ReactNode;
  tabCloseIcon?: ReactNode;
  /** Window control icons. They replace the default dots or glyphs. */
  closeIcon?: ReactNode;
  minimizeIcon?: ReactNode;
  maximizeIcon?: ReactNode;
  /** Shown for minimize/maximize while minimized or maximized. */
  restoreIcon?: ReactNode;
  tabs?: BrowserFrameTab[];
  activeTab?: number;
  defaultActiveTab?: number;
  viewport?: BrowserFrameViewport;
  showTabs?: boolean;
  showStatusBar?: boolean;
  showControls?: boolean;
  showAddressBar?: boolean;
  /** Window control dots. Defaults to hidden for the minimal variant. */
  showDots?: boolean;
  showBookmark?: boolean;
  showMenu?: boolean;
  /**
   * Controlled window state; omit for internal state. A controlled
   * `closed` frame renders nothing and unmounts its children, so the
   * parent owns reopening. An uncontrolled close keeps the children
   * mounted (hidden) behind a reopen bar instead.
   */
  minimized?: boolean;
  defaultMinimized?: boolean;
  maximized?: boolean;
  defaultMaximized?: boolean;
  closed?: boolean;
  defaultClosed?: boolean;
  bookmarked?: boolean;
  secure?: boolean;
  loading?: boolean;
  radius?: number | string;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  gradientAngle?: number;
  chromeBackground?: string;
  toolbarBackground?: string;
  contentBackground?: string;
  contentClassName?: string;
  contentStyle?: CSSProperties;
  minContentHeight?: number | string;
  /** Preset max width ("sm" | "md" | "lg") or an explicit frame width. */
  size?: BrowserFrameSize;
  width?: number | string;
  maxWidth?: number | string;
  height?: number | string;
  aspectRatio?: number | string;
  actions?: ReactNode;
  editableUrl?: boolean;
  onNavigate?: (url: string) => void;
  /**
   * Tab callbacks are notifications. With controlled `tabs` or
   * `activeTab`, apply `onTabsChange` / `onTabChange` in the parent;
   * the frame does not select tabs the parent has not rendered.
   */
  onTabChange?: (index: number, tab: BrowserFrameTab) => void;
  onTabsChange?: (tabs: BrowserFrameTab[]) => void;
  /** Return `false` to take over and skip the internal new tab. */
  onNewTab?: () => boolean | void;
  onTabClose?: (index: number, tab: BrowserFrameTab) => void;
  onReload?: (url: string) => void;
  /** Return `false` to take over and skip internal history navigation. */
  onBack?: (url: string) => boolean | void;
  onForward?: (url: string) => boolean | void;
  /** Window controls. Minimize/maximize receive the next state. */
  onClose?: () => void;
  /** Uncontrolled close only: the reopen bar was used. */
  onReopen?: () => void;
  onMinimize?: (minimized: boolean) => void;
  onMaximize?: (maximized: boolean) => void;
  onBookmarkChange?: (bookmarked: boolean, url: string) => void;
  onMenu?: () => void;
  /** Click on the frame root; merged with attributes.onClick. */
  onClick?: (event: MouseEvent<HTMLDivElement>) => void;
  /** Backwards-compatible callbacks. */
  onTabSelect?: (tab: BrowserFrameTab) => void;
  onUrlChange?: (url: string) => void;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> &
    Record<`data-${string}`, string | number | boolean | undefined>;
  className?: string;
  style?: CSSProperties;
}

const viewportWidths: Record<BrowserFrameViewport, string> = {
  desktop: "61.25rem",
  tablet: "42.5rem",
  mobile: "24.375rem",
};

function cleanUrl(value: string): string {
  return value.trim().replace(/^https?:\/\//, "");
}

const sizeWidths: Record<"sm" | "md" | "lg", string> = {
  sm: "40rem",
  md: "61.25rem",
  lg: "80rem",
};

interface VariantChrome {
  addressRadius: number | string;
  tabRadius: string;
  tabPadding: string;
  tabMarginBottom?: string;
  frameRadius: string;
  /** Where the window controls sit: traffic lights, glyphs, or tab bar. */
  controls: "left" | "right" | "tab-left";
  addressAlign: "left" | "center";
}

const variantChrome: Record<BrowserFrameVariant, VariantChrome> = {
  default: {
    addressRadius: 999,
    tabRadius: "0.5625rem 0.5625rem 0 0",
    tabPadding: "0.4375rem 0.5rem 0.4375rem 0.6875rem",
    frameRadius: "0.875rem",
    controls: "left",
    addressAlign: "left",
  },
  chrome: {
    addressRadius: 999,
    tabRadius: "0.625rem 0.625rem 0 0",
    tabPadding: "0.5rem 0.75rem 0.5rem 0.875rem",
    frameRadius: "0.75rem",
    controls: "right",
    addressAlign: "left",
  },
  safari: {
    addressRadius: "0.625rem",
    tabRadius: "0.5rem",
    tabPadding: "0.375rem 0.625rem",
    tabMarginBottom: "0.375rem",
    frameRadius: "0.75rem",
    controls: "tab-left",
    addressAlign: "center",
  },
  firefox: {
    addressRadius: "0.5rem",
    tabRadius: "0.5rem 0.5rem 0 0",
    tabPadding: "0.4375rem 0.75rem",
    frameRadius: "0.625rem",
    controls: "right",
    addressAlign: "left",
  },
  edge: {
    addressRadius: "0.375rem",
    tabRadius: "0.375rem 0.375rem 0 0",
    tabPadding: "0.4375rem 0.75rem",
    frameRadius: "0.5rem",
    controls: "right",
    addressAlign: "left",
  },
  minimal: {
    addressRadius: "0.5rem",
    tabRadius: "0.375rem 0.375rem 0 0",
    tabPadding: "0.375rem 0.625rem",
    frameRadius: "0.625rem",
    controls: "left",
    addressAlign: "left",
  },
};

function tabTitle(tab: BrowserFrameTab): string {
  for (const candidate of [tab.title, tab.label, tab.url, tab.href]) {
    const trimmed = candidate?.trim();
    if (trimmed) return trimmed;
  }
  return "New tab";
}

function findTabIndex(
  tabs: BrowserFrameTab[],
  target: BrowserFrameTab,
): number {
  if (target.id) {
    const byId = tabs.findIndex((tab) => tab.id === target.id);
    if (byId >= 0) return byId;
  }
  const byIdentity = tabs.indexOf(target);
  if (byIdentity >= 0) return byIdentity;
  return tabs.findIndex(
    (tab) =>
      tabTitle(tab) === tabTitle(target) &&
      (tab.url ?? tab.href) === (target.url ?? target.href),
  );
}

function tabUrl(tab: BrowserFrameTab, fallback: string): string {
  return cleanUrl(tab.url ?? tab.href ?? fallback);
}

const navButtonStyle: CSSProperties = {
  border: "none",
  background: "transparent",
  color: "var(--stackdiorama-muted)",
  borderRadius: "0.5rem",
  width: "2.125rem",
  height: "2.125rem",
  minHeight: "2.125rem",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  flex: "none",
  padding: 0,
  font: "inherit",
};

export function BrowserFrame({
  url = "stackdio.id/oru",
  title,
  placeholder = "Search or enter address",
  addressLabel = "Address",
  variant = "default",
  icon,
  backIcon,
  forwardIcon,
  reloadIcon,
  lockIcon,
  insecureIcon,
  bookmarkIcon,
  menuIcon,
  newTabIcon,
  tabCloseIcon,
  closeIcon,
  minimizeIcon,
  maximizeIcon,
  restoreIcon,
  tabs,
  activeTab,
  defaultActiveTab,
  viewport = "desktop",
  showTabs = true,
  showStatusBar = true,
  showControls = true,
  showAddressBar = true,
  showDots,
  showBookmark = true,
  showMenu = true,
  minimized,
  defaultMinimized = false,
  maximized,
  defaultMaximized = false,
  closed,
  defaultClosed = false,
  bookmarked,
  secure,
  loading,
  radius,
  color,
  background,
  gradient = false,
  gradientFrom = "#ff5a5f",
  gradientTo = "#ffc145",
  gradientAngle = 120,
  chromeBackground,
  toolbarBackground,
  contentBackground,
  contentClassName = "",
  contentStyle,
  minContentHeight,
  size,
  width,
  maxWidth,
  height,
  aspectRatio,
  actions,
  editableUrl = true,
  onNavigate,
  onTabChange,
  onTabsChange,
  onNewTab,
  onTabClose,
  onReload,
  onBack,
  onForward,
  onClose,
  onReopen,
  onMinimize,
  onMaximize,
  onBookmarkChange,
  onMenu,
  onClick,
  onTabSelect,
  onUrlChange,
  children,
  attributes,
  className = "",
  style,
}: BrowserFrameProps) {
  const initialTabs: BrowserFrameTab[] =
    tabs && tabs.length > 0
      ? tabs
      : [{ title: title ?? "Stackdio", url }];
  const [internalTabs, setInternalTabs] = useState<BrowserFrameTab[]>(initialTabs);
  const isTabsControlled = tabs !== undefined && tabs.length > 0;
  const tabList = isTabsControlled ? tabs : internalTabs;
  const flaggedActive = tabList.findIndex((tab) => tab.active);
  const [internalActive, setInternalActive] = useState(
    defaultActiveTab ?? (flaggedActive >= 0 ? flaggedActive : 0),
  );
  // A new tab requested from a controlled parent is only selected once
  // the parent actually renders it; until then selection stays put.
  const pendingNewTab = useRef<{
    expectedLength: number;
    fromActive: number;
    fromUrl: string;
  } | null>(null);
  const pending = pendingNewTab.current;
  const requestedActive =
    activeTab ??
    (pending && tabList.length < pending.expectedLength
      ? pending.fromActive
      : internalActive);
  const active = Math.min(
    Math.max(requestedActive, 0),
    Math.max(tabList.length - 1, 0),
  );
  const currentTab = tabList[active] ?? initialTabs[0];
  const currentUrl = tabUrl(currentTab, url);
  const [address, setAddress] = useState(currentUrl);
  const [history, setHistory] = useState<string[]>([currentUrl]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const historyRef = useRef(history);
  const historyIndexRef = useRef(historyIndex);
  const [internalBookmarks, setInternalBookmarks] = useState<Record<string, boolean>>({});
  const [internalLoading, setInternalLoading] = useState(false);
  const loadingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loadingFrame = useRef<number | null>(null);
  const isLoading = loading ?? internalLoading;
  const isBookmarked =
    bookmarked ?? internalBookmarks[currentUrl] ?? currentTab.bookmarked ?? false;
  // Lock state is derived per address, never carried across tabs: an
  // explicit scheme wins, then the scheme last used for that exact
  // address, then https for schemeless addresses.
  const [secureByUrl, setSecureByUrl] = useState<Record<string, boolean>>({});
  const rawTabUrl = currentTab.url ?? currentTab.href ?? url;
  const isSecure =
    secure ??
    (/^https?:\/\//i.test(rawTabUrl)
      ? !/^http:\/\//i.test(rawTabUrl)
      : (secureByUrl[currentUrl] ?? true));
  const prevUrlTitle = useRef({ url, title });
  const prevTabList = useRef(tabList);
  const prevActive = useRef(active);
  const [internalMinimized, setInternalMinimized] = useState(defaultMinimized);
  const [internalMaximized, setInternalMaximized] = useState(defaultMaximized);
  const [internalClosed, setInternalClosed] = useState(defaultClosed);
  const isMinimized = minimized ?? internalMinimized;
  const isMaximized = maximized ?? internalMaximized;
  const isClosed = closed ?? internalClosed;

  useEffect(() => {
    const prev = prevUrlTitle.current;
    if (prev.url === url && prev.title === title) return;
    prevUrlTitle.current = { url, title };
    if (isTabsControlled) return;
    setInternalTabs((current) =>
      current.map((tab, index) =>
        index === active
          ? { ...tab, url, title: title ?? tab.title }
          : tab,
      ),
    );
  }, [url, title, isTabsControlled, active]);

  // Reconcile controlled tab lists: keep the same tab selected when
  // tabs before it are removed, select a neighbour when the active
  // tab is removed, and select a requested new tab once it appears.
  useEffect(() => {
    const prevTabs = prevTabList.current;
    const previousActive = prevActive.current;
    prevTabList.current = tabList;
    prevActive.current = active;
    if (prevTabs === tabList) return;
    const request = pendingNewTab.current;
    if (request && tabList.length >= request.expectedLength) {
      pendingNewTab.current = null;
      if (activeTab === undefined) {
        const index = tabList.length - 1;
        const next = tabList[index];
        const nextUrl = tabUrl(next, url);
        setInternalActive(index);
        setAddress(nextUrl);
        if (nextUrl !== request.fromUrl) onUrlChange?.(nextUrl);
        onTabChange?.(index, next);
        onTabSelect?.(next);
        pushHistory(nextUrl);
        loadBar();
      }
      return;
    }
    if (request && tabList.length !== prevTabs.length) {
      pendingNewTab.current = null;
    }
    if (!isTabsControlled || activeTab !== undefined) return;
    const prevCurrent = prevTabs[previousActive];
    if (!prevCurrent) return;
    const found = findTabIndex(tabList, prevCurrent);
    if (found >= 0) {
      if (found !== internalActive) {
        setInternalActive(found);
        onTabChange?.(found, tabList[found]);
      }
      return;
    }
    if (tabList.length < prevTabs.length) {
      const index = Math.min(previousActive, tabList.length - 1);
      const next = tabList[index];
      if (!next) return;
      const nextUrl = tabUrl(next, url);
      const prevUrl = tabUrl(prevCurrent, url);
      setInternalActive(index);
      setAddress(nextUrl);
      if (nextUrl !== prevUrl) onUrlChange?.(nextUrl);
      onTabChange?.(index, next);
      onTabSelect?.(next);
      loadBar();
    }
  }, [tabList]);

  // Runs after the reconciliation effect above, so it always holds
  // the selection from the previous render.
  useEffect(() => {
    prevActive.current = active;
  });

  useEffect(() => {
    setAddress(currentUrl);
  }, [currentUrl]);

  useEffect(
    () => () => {
      if (loadingTimer.current) clearTimeout(loadingTimer.current);
      if (loadingFrame.current !== null) cancelAnimationFrame(loadingFrame.current);
    },
    [],
  );

  function loadBar() {
    if (loading !== undefined) return;
    setInternalLoading(false);
    if (loadingFrame.current !== null) cancelAnimationFrame(loadingFrame.current);
    loadingFrame.current = requestAnimationFrame(() => {
      loadingFrame.current = null;
      setInternalLoading(true);
    });
    if (loadingTimer.current) clearTimeout(loadingTimer.current);
    loadingTimer.current = setTimeout(() => setInternalLoading(false), 950);
  }

  function updateTabs(nextTabs: BrowserFrameTab[]) {
    if (!isTabsControlled) setInternalTabs(nextTabs);
    onTabsChange?.(nextTabs);
  }

  function pushHistory(nextUrl: string) {
    if (historyRef.current[historyIndexRef.current] === nextUrl) return;
    const nextHistory = [
      ...historyRef.current.slice(0, historyIndexRef.current + 1),
      nextUrl,
    ];
    historyRef.current = nextHistory;
    historyIndexRef.current = nextHistory.length - 1;
    setHistory(nextHistory);
    setHistoryIndex(nextHistory.length - 1);
  }

  function selectTab(index: number, nextTabs = tabList) {
    const next = nextTabs[index];
    if (!next) return;
    if (nextTabs === tabList) pendingNewTab.current = null;
    const changed = index !== active || nextTabs !== tabList;
    const nextUrl = tabUrl(next, url);
    if (activeTab === undefined) {
      setInternalActive(index);
      if (address !== nextUrl) {
        setAddress(nextUrl);
        onUrlChange?.(nextUrl);
      }
    }
    // With a controlled activeTab this is a request: the address bar
    // follows once the parent applies the new index.
    if (changed) {
      onTabChange?.(index, next);
      onTabSelect?.(next);
    }
  }

  function navigate(rawUrl: string, recordHistory = true) {
    const scheme = /^(https?):\/\//i.exec(rawUrl.trim())?.[1].toLowerCase();
    const nextUrl = cleanUrl(rawUrl) || currentUrl;
    const host = nextUrl.split(/[/?#]/)[0];
    const currentHost = currentUrl.split(/[/?#]/)[0];
    const nextSecure = scheme
      ? scheme === "https"
      : (secureByUrl[nextUrl] ?? (host === currentHost ? isSecure : true));
    setSecureByUrl((current) => ({ ...current, [nextUrl]: nextSecure }));
    const nextTabs = tabList.map((tab, index) => {
      if (index !== active) return tab;
      const explicitTitle = tab.title?.trim() || tab.label?.trim();
      return {
        ...tab,
        url: nextUrl,
        title:
          explicitTitle ??
          (nextUrl.includes("oru") ? "ORU - Stackdio" : nextUrl || "New tab"),
      };
    });
    updateTabs(nextTabs);
    setAddress(nextUrl);
    if (recordHistory) pushHistory(nextUrl);
    loadBar();
    onNavigate?.(nextUrl);
    onUrlChange?.(nextUrl);
  }

  function submitAddress(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    navigate(address);
  }

  function goBack() {
    if (onBack?.(currentUrl) === false) return;
    if (historyIndex <= 0) {
      if (onBack) loadBar();
      return;
    }
    const nextIndex = historyIndex - 1;
    historyIndexRef.current = nextIndex;
    setHistoryIndex(nextIndex);
    navigate(history[nextIndex], false);
  }

  function goForward() {
    if (onForward?.(currentUrl) === false) return;
    if (historyIndex >= history.length - 1) {
      if (onForward) loadBar();
      return;
    }
    const nextIndex = historyIndex + 1;
    historyIndexRef.current = nextIndex;
    setHistoryIndex(nextIndex);
    navigate(history[nextIndex], false);
  }

  function closeTab(index: number) {
    if (tabList.length === 1) return;
    pendingNewTab.current = null;
    const closedTab = tabList[index];
    const nextTabs = tabList.filter((_, tabIndex) => tabIndex !== index);
    updateTabs(nextTabs);
    onTabClose?.(index, closedTab);
    // Controlled lists reconcile selection once the parent renders
    // the shorter list; selecting from the requested list here would
    // report a tab that may never exist. A controlled activeTab
    // still gets the index request alongside onTabsChange.
    if (isTabsControlled) {
      if (activeTab !== undefined && index <= active) {
        const nextIndex =
          index < active ? active - 1 : Math.min(active, nextTabs.length - 1);
        onTabChange?.(nextIndex, nextTabs[nextIndex]);
      }
      return;
    }
    if (index < active) {
      // Same tab stays selected, one position earlier.
      if (activeTab === undefined) setInternalActive(active - 1);
      onTabChange?.(active - 1, currentTab);
    } else if (index === active) {
      selectTab(Math.min(active, nextTabs.length - 1), nextTabs);
      loadBar();
    }
  }

  function newTab() {
    if (onNewTab?.() === false) return;
    const nextTabs = [
      ...tabList,
      { title: "New tab - Stackdio", url: "stackdio.id" },
    ];
    updateTabs(nextTabs);
    if (isTabsControlled) {
      pendingNewTab.current = {
        expectedLength: nextTabs.length,
        fromActive: active,
        fromUrl: currentUrl,
      };
      if (activeTab === undefined) {
        setInternalActive(nextTabs.length - 1);
      }
      return;
    }
    selectTab(nextTabs.length - 1, nextTabs);
    pushHistory("stackdio.id");
    loadBar();
  }

  function toggleBookmark() {
    const next = !isBookmarked;
    if (bookmarked === undefined) {
      setInternalBookmarks((current) => ({ ...current, [currentUrl]: next }));
    }
    onBookmarkChange?.(next, currentUrl);
  }

  function closeWindow() {
    if (closed === undefined) setInternalClosed(true);
    onClose?.();
  }

  function reopenWindow() {
    if (closed === undefined) setInternalClosed(false);
    onReopen?.();
  }

  function toggleMinimized() {
    const next = !isMinimized;
    if (minimized === undefined) setInternalMinimized(next);
    onMinimize?.(next);
  }

  function toggleMaximized() {
    const next = !isMaximized;
    if (maximized === undefined) setInternalMaximized(next);
    onMaximize?.(next);
  }

  function tabKeyDown(event: KeyboardEvent<HTMLSpanElement>, index: number) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectTab(index);
      loadBar();
      return;
    }
    const last = tabList.length - 1;
    const next =
      event.key === "ArrowRight"
        ? (index + 1) % tabList.length
        : event.key === "ArrowLeft"
          ? (index + last) % tabList.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : -1;
    if (next < 0) return;
    event.preventDefault();
    selectTab(next);
    loadBar();
    const tabEls =
      event.currentTarget.parentElement?.querySelectorAll<HTMLElement>(
        '[role="tab"]',
      );
    tabEls?.[next]?.focus();
  }

  const frameBackground = gradient
    ? safeGradient(`linear-gradient(${Number.isFinite(gradientAngle) ? gradientAngle : 120}deg, ${safeColor(gradientFrom, "#ff5a5f")}, ${safeColor(gradientTo, "#ff8a47")})`)
    : background;
  // Inner sections stay transparent under a custom frame background or
  // gradient so it is actually visible; specific backgrounds still win.
  const sectionBackground = (specific?: string) =>
    specific ?? (frameBackground ? "transparent" : undefined);
  const {
    className: attributesClassName,
    style: attributesStyle,
    onClick: attributesOnClick,
    ...restAttributes
  } = attributes ?? {};
  const handleClick =
    attributesOnClick || onClick
      ? (event: MouseEvent<HTMLDivElement>) => {
          attributesOnClick?.(event);
          onClick?.(event);
        }
      : undefined;
  const textColor = color ?? "var(--stackdiorama-text)";
  const mutedColor = color
    ? `color-mix(in srgb, ${color} 65%, transparent)`
    : "var(--stackdiorama-muted)";
  const presetWidth =
    size === "sm" || size === "md" || size === "lg"
      ? sizeWidths[size as "sm" | "md" | "lg"]
      : undefined;
  const effectiveWidth = isMaximized
    ? "100%"
    : (width ?? (presetWidth ? "100%" : (size ?? "100%")));
  // An explicit width beats a size preset: the preset only caps the
  // frame when no width was given. An explicit maxWidth always caps.
  const effectiveMaxWidth = isMaximized
    ? "none"
    : (maxWidth ??
      (width !== undefined
        ? undefined
        : (presetWidth ??
          (size !== undefined ? undefined : viewportWidths[viewport]))));
  const explicitSize =
    width !== undefined || size !== undefined || maxWidth !== undefined;
  const effectiveShowDots = showDots ?? variant !== "minimal";
  const showAddress = showAddressBar && !(isMinimized && showTabs) && !isClosed;
  const chrome = variantChrome[variant];
  const controlsInTabs =
    effectiveShowDots &&
    showTabs &&
    !isClosed &&
    (chrome.controls === "tab-left" || !showAddress);
  const controlsInBar = effectiveShowDots && showAddress && !controlsInTabs;
  const controlsVisible =
    effectiveShowDots && !isClosed && (showTabs || showAddress);
  const showRestoreBar = isMinimized && !isClosed && !controlsVisible;
  const contentHidden = isMinimized || isClosed;

  function windowControls(inTabs: boolean) {
    const glyphs = chrome.controls === "right";
    const controls: Array<{
      kind: "close" | "minimize" | "maximize";
      label: string;
      background: string;
      icon?: ReactNode;
      glyph: ReactNode;
      onClick: () => void;
      pressed?: boolean;
    }> = [
      {
        kind: "close",
        label: "Close window",
        background: "#ff5a5f",
        icon: closeIcon,
        glyph: <CloseIcon size={14} />,
        onClick: closeWindow,
      },
      {
        kind: "minimize",
        label: isMinimized ? "Restore window" : "Minimize window",
        background: "#ffc145",
        icon: isMinimized ? (restoreIcon ?? minimizeIcon) : minimizeIcon,
        glyph: <MinusIcon size={14} />,
        onClick: toggleMinimized,
        pressed: isMinimized,
      },
      {
        kind: "maximize",
        label: isMaximized ? "Restore window size" : "Maximize window",
        background: "#1b9c88",
        icon: isMaximized ? (restoreIcon ?? maximizeIcon) : maximizeIcon,
        glyph: <MaximizeIcon size={13} />,
        onClick: toggleMaximized,
        pressed: isMaximized,
      },
    ];
    const ordered = glyphs
      ? [controls[1], controls[2], controls[0]]
      : controls;
    return (
      <span
        className="stackdiorama-browser__dots"
        style={{
          display: "inline-flex",
          gap: glyphs ? "0.125rem" : "0.25rem",
          marginRight: glyphs ? undefined : "0.25rem",
          marginLeft: glyphs && inTabs ? "auto" : undefined,
          flex: "none",
          alignSelf: inTabs ? "center" : undefined,
          paddingBottom: inTabs ? "0.375rem" : undefined,
        }}
      >
        {ordered.map((control) => (
          <button
            key={control.kind}
            type="button"
            aria-label={control.label}
            aria-pressed={control.pressed}
            onClick={control.onClick}
            style={{
              border: "none",
              background: "transparent",
              color: optionalColor(mutedColor),
              borderRadius: control.icon || glyphs ? "0.5rem" : "50%",
              width: control.icon ? "1.75rem" : glyphs ? "2.25rem" : "0.9375rem",
              height: control.icon ? "1.75rem" : glyphs ? "1.75rem" : "0.9375rem",
              minHeight: control.icon ? "1.75rem" : glyphs ? "1.75rem" : "0.9375rem",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 0,
              cursor: "pointer",
            }}
          >
            {control.icon ??
              (glyphs ? (
                control.glyph
              ) : (
                <i
                  aria-hidden="true"
                  style={{
                    width: "0.6875rem",
                    height: "0.6875rem",
                    borderRadius: "50%",
                    background: safeBackground(control.background),
                    display: "block",
                  }}
                />
              ))}
          </button>
        ))}
      </span>
    );
  }

  // A controlled closed frame is the parent's to reopen, so it
  // renders nothing. An uncontrolled close falls through to the
  // reopen bar below and keeps the children mounted but hidden.
  if (isClosed && closed !== undefined) return null;

  return (
    <div
      {...restAttributes}
      data-viewport={restAttributes["data-viewport"] ?? viewport}
      data-variant={restAttributes["data-variant"] ?? variant}
      data-minimized={isMinimized || undefined}
      data-maximized={isMaximized || undefined}
      data-closed={isClosed || undefined}
      onClick={handleClick}
      className={`stackdiorama-browser-frame stackdiorama-browser-frame--${variant} ${attributesClassName ?? ""} ${className}`.trim()}
      style={{
        width: effectiveWidth,
        maxWidth: effectiveMaxWidth,
        height: contentHidden ? undefined : height,
        aspectRatio: contentHidden ? undefined : aspectRatio,
        display: "flex",
        flexDirection: "column",
        marginInline: "auto",
        border: "1px solid var(--stackdiorama-border-2)",
        borderRadius: radius ?? (isMaximized ? 0 : chrome.frameRadius),
        overflow: "hidden",
        background: safeBackground(frameBackground ?? "var(--stackdiorama-surface)"),
        color: optionalColor(textColor),
        boxShadow: "var(--stackdiorama-shadow-lg)",
        transition: "max-width .45s cubic-bezier(.25,1,.3,1)",
        boxSizing: "border-box",
        fontFamily: "var(--stackdiorama-font)",
        ...attributesStyle,
        ...(explicitSize || isMaximized
          ? { width: effectiveWidth, maxWidth: effectiveMaxWidth }
          : null),
        ...(height !== undefined || contentHidden
          ? { height: contentHidden ? undefined : height }
          : null),
        ...(aspectRatio !== undefined || contentHidden
          ? { aspectRatio: contentHidden ? undefined : aspectRatio }
          : null),
        ...(radius !== undefined ? { borderRadius: radius } : null),
        ...(color !== undefined ? { color: optionalColor(color) } : null),
        ...(frameBackground !== undefined
          ? { background: safeBackground(frameBackground) }
          : null),
        ...style,
      }}
    >
      {isClosed ? (
        <div
          key="reopen"
          className="stackdiorama-browser__closed"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.625rem",
            padding: "0.5625rem 0.75rem",
            background:
              safeBackground(sectionBackground(chromeBackground) ??
              "var(--stackdiorama-surface-2)"),
            flex: "none",
          }}
        >
          <span
            style={{
              flex: 1,
              minWidth: 0,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              fontSize: "0.75rem",
              fontWeight: 600,
              color: optionalColor(mutedColor),
            }}
          >
            {tabTitle(currentTab)}
          </span>
          <button
            type="button"
            onClick={reopenWindow}
            style={{
              border: "1px solid var(--stackdiorama-border)",
              background: "var(--stackdiorama-surface)",
              color: optionalColor(textColor),
              borderRadius: "0.5rem",
              minHeight: "1.875rem",
              padding: "0 0.75rem",
              font: "inherit",
              fontSize: "0.75rem",
              fontWeight: 600,
              cursor: "pointer",
              flex: "none",
            }}
          >
            Reopen window
          </button>
        </div>
      ) : null}

      {showTabs && !isClosed ? (
        <div
          key="tabs"
          role="tablist"
          aria-label="Browser tabs"
          className="stackdiorama-browser__tabs"
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: "0.375rem",
            padding: "0.5rem 0.625rem 0",
            background: safeBackground(sectionBackground(chromeBackground) ?? "var(--stackdiorama-surface-2)"),
            borderBottom: "1px solid var(--stackdiorama-border)",
            overflowX: "auto",
            scrollbarWidth: "none",
            flex: "none",
          }}
        >
          {controlsInTabs && chrome.controls !== "right"
            ? windowControls(true)
            : null}
          {tabList.map((tab, index) => {
            const selected = index === active;
            const label = tabTitle(tab);
            return (
              <span
                key={tab.id ?? `${label}-${index}`}
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => {
                  selectTab(index);
                  loadBar();
                }}
                onKeyDown={(event) => tabKeyDown(event, index)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4375rem",
                  flex: "none",
                  maxWidth: "13.125rem",
                  border: "1px solid var(--stackdiorama-border)",
                  borderBottom: safeStyleValue(chrome.tabMarginBottom
                    ? "1px solid var(--stackdiorama-border)"
                    : "none"),
                  marginBottom: chrome.tabMarginBottom,
                  background: safeBackground(frameBackground
                    ? selected
                      ? "color-mix(in srgb, var(--stackdiorama-surface) 65%, transparent)"
                      : "color-mix(in srgb, var(--stackdiorama-surface) 35%, transparent)"
                    : selected
                      ? "var(--stackdiorama-surface)"
                      : "color-mix(in srgb, var(--stackdiorama-surface) 55%, var(--stackdiorama-surface-2))"),
                  color: optionalColor(selected ? textColor : mutedColor),
                  borderRadius: chrome.tabRadius,
                  padding: chrome.tabPadding,
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  minHeight: "2.125rem",
                  boxSizing: "border-box",
                  cursor: "pointer",
                }}
              >
                {tab.favicon ?? icon ?? (
                  <span
                    aria-hidden="true"
                    style={{
                      width: "0.875rem",
                      height: "0.875rem",
                      borderRadius: "0.25rem",
                      flex: "none",
                      background: "var(--stackdiorama-grad)",
                    }}
                  />
                )}
                <span
                  style={{
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {label}
                </span>
                <button
                  type="button"
                  aria-label={`Close tab ${label}`}
                  disabled={tabList.length === 1}
                  onClick={(event) => {
                    event.stopPropagation();
                    closeTab(index);
                  }}
                  style={{
                    border: "none",
                    background: "transparent",
                    color: "inherit",
                    borderRadius: "50%",
                    width: "1.25rem",
                    height: "1.25rem",
                    minHeight: "1.25rem",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 0,
                    flex: "none",
                    cursor: safeStyleValue(tabList.length === 1 ? "default" : "pointer"),
                    opacity: tabList.length === 1 ? 0.35 : 1,
                  }}
                >
                  {tabCloseIcon ?? <CloseIcon size={11} />}
                </button>
              </span>
            );
          })}
          <button
            type="button"
            aria-label="New tab"
            onClick={newTab}
            style={{
              border: "none",
              background: "transparent",
              color: optionalColor(mutedColor),
              borderRadius: "0.5rem",
              width: "2rem",
              height: "2rem",
              minHeight: "2rem",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flex: "none",
              marginBottom: "0.125rem",
              padding: 0,
              cursor: "pointer",
            }}
          >
            {newTabIcon ?? <PlusIcon size={16} />}
          </button>
          {controlsInTabs && chrome.controls === "right"
            ? windowControls(true)
            : null}
        </div>
      ) : null}

      {showAddress ? (
        <div
          key="address"
          className="stackdiorama-browser__bar"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.375rem",
            padding: "0.5625rem 0.625rem",
            background: safeBackground(sectionBackground(toolbarBackground) ?? "var(--stackdiorama-surface)"),
            borderBottom: "1px solid var(--stackdiorama-border)",
            flexWrap: "nowrap",
            flex: "none",
          }}
        >
          {controlsInBar && chrome.controls !== "right"
            ? windowControls(false)
            : null}
          {showControls ? (
            <>
              <button
                type="button"
                aria-label="Back"
                disabled={!onBack && historyIndex <= 0}
                onClick={goBack}
                style={{
                  ...navButtonStyle,
                  color: optionalColor(mutedColor),
                  opacity: !onBack && historyIndex <= 0 ? 0.35 : 1,
                  cursor:
                    safeStyleValue(!onBack && historyIndex <= 0 ? "not-allowed" : "pointer"),
                }}
              >
                {backIcon ?? <ChevronLeftIcon size={16} />}
              </button>
              <button
                type="button"
                aria-label="Forward"
                disabled={!onForward && historyIndex >= history.length - 1}
                onClick={goForward}
                style={{
                  ...navButtonStyle,
                  color: optionalColor(mutedColor),
                  opacity:
                    !onForward && historyIndex >= history.length - 1 ? 0.35 : 1,
                  cursor:
                    safeStyleValue(!onForward && historyIndex >= history.length - 1
                      ? "not-allowed"
                      : "pointer"),
                }}
              >
                {forwardIcon ?? <ChevronRightIcon size={16} />}
              </button>
              <button
                type="button"
                aria-label="Reload"
                onClick={() => {
                  loadBar();
                  onReload?.(currentUrl);
                }}
                style={{ ...navButtonStyle, color: optionalColor(mutedColor), cursor: "pointer" }}
              >
                {reloadIcon ?? <RepeatIcon size={16} />}
              </button>
            </>
          ) : null}
          <form
            onSubmit={submitAddress}
            className="stackdiorama-browser__address"
            style={{
              flex: chrome.addressAlign === "center" ? "0 1 35rem" : 1,
              marginInline:
                chrome.addressAlign === "center" ? "auto" : undefined,
              minWidth: 0,
              display: "flex",
              alignItems: "center",
              gap: "0.4375rem",
              background: safeBackground(frameBackground
                ? "color-mix(in srgb, var(--stackdiorama-surface) 55%, transparent)"
                : "var(--stackdiorama-surface-2)"),
              border: "1px solid var(--stackdiorama-border)",
              borderRadius: chrome.addressRadius,
              padding: "0 0.375rem 0 0.8125rem",
              height: "2.375rem",
              boxSizing: "border-box",
            }}
          >
            {currentUrl ? (
              isSecure ? (
                (lockIcon ?? (
                  <LockIcon
                    size={14}
                    style={{ color: "var(--stackdiorama-teal)", flex: "none" }}
                  />
                ))
              ) : (
                (insecureIcon ?? (
                  <LockOpenIcon
                    size={14}
                    style={{ color: optionalColor(mutedColor), flex: "none" }}
                  />
                ))
              )
            ) : null}
            <input
              aria-label={addressLabel}
              placeholder={placeholder}
              value={address}
              readOnly={!editableUrl}
              autoComplete="off"
              spellCheck={false}
              onChange={(event) => {
                setAddress(event.target.value);
                onUrlChange?.(event.target.value);
              }}
              onKeyDown={(event) => {
                if (event.key !== "Escape" || address === currentUrl) return;
                setAddress(currentUrl);
                onUrlChange?.(currentUrl);
              }}
              style={{
                flex: 1,
                minWidth: 0,
                border: "none",
                background: "transparent",
                textAlign: chrome.addressAlign,
                fontFamily: "var(--stackdiorama-font-mono)",
                fontSize: "0.78125rem",
                color: optionalColor(textColor),
                height: "100%",
                padding: 0,
                outline: "none",
              }}
            />
            {showBookmark ? (
            <button
              type="button"
              aria-label="Bookmark this page"
              aria-pressed={isBookmarked}
              onClick={toggleBookmark}
              style={{
                ...navButtonStyle,
                color: optionalColor(isBookmarked
                  ? "var(--stackdiorama-gold)"
                  : mutedColor),
                cursor: "pointer",
              }}
            >
              {bookmarkIcon ?? (
                <StarIcon
                  size={16}
                  fill={isBookmarked ? "currentColor" : "none"}
                />
              )}
            </button>
            ) : null}
          </form>
          {actions}
          {showMenu ? (
            <button
              type="button"
              aria-label="Browser menu"
              onClick={onMenu}
              style={{
                ...navButtonStyle,
                color: optionalColor(mutedColor),
                cursor: safeStyleValue(onMenu ? "pointer" : "default"),
              }}
            >
              {menuIcon ?? <MoreIcon size={16} />}
            </button>
          ) : null}
          {controlsInBar && chrome.controls === "right"
            ? windowControls(false)
            : null}
        </div>
      ) : null}

      {showRestoreBar ? (
        <div
          key="restore"
          className="stackdiorama-browser__minimized"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.625rem",
            padding: "0.5625rem 0.75rem",
            background:
              safeBackground(sectionBackground(chromeBackground) ??
              "var(--stackdiorama-surface-2)"),
            borderBottom: "1px solid var(--stackdiorama-border)",
            flex: "none",
          }}
        >
          <span
            style={{
              flex: 1,
              minWidth: 0,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              fontSize: "0.75rem",
              fontWeight: 600,
              color: optionalColor(mutedColor),
            }}
          >
            {tabTitle(currentTab)}
          </span>
          <button
            type="button"
            aria-label="Restore window"
            onClick={toggleMinimized}
            style={{
              border: "1px solid var(--stackdiorama-border)",
              background: "var(--stackdiorama-surface)",
              color: optionalColor(textColor),
              borderRadius: "0.5rem",
              minHeight: "1.875rem",
              padding: "0 0.75rem",
              font: "inherit",
              fontSize: "0.75rem",
              fontWeight: 600,
              cursor: "pointer",
              flex: "none",
            }}
          >
            Restore window
          </button>
        </div>
      ) : null}

      {!contentHidden ? (
      <div
        key="loading"
        role={isLoading ? "progressbar" : undefined}
        aria-label={isLoading ? "Loading page" : undefined}
        aria-hidden={isLoading ? undefined : true}
        className={`stackdiorama-browser__loading${isLoading ? " is-loading" : ""}`}
        style={{
          height: "0.1875rem",
          background: "transparent",
          position: "relative",
          overflow: "hidden",
          flex: "none",
        }}
      >
        <i
          style={{
            position: "absolute",
            inset: "0 auto 0 0",
            width: isLoading ? undefined : 0,
            background: "var(--stackdiorama-grad)",
            display: "block",
            animation: isLoading
              ? "stackdiorama-browser-load .9s ease forwards"
              : undefined,
          }}
        />
      </div>
      ) : null}

      {/* Children stay mounted while minimized or closed so their
          state survives; the page is hidden and inert instead. */}
      <div
        key="page"
        aria-hidden={contentHidden || undefined}
        inert={contentHidden || undefined}
        className={`stackdiorama-browser__page ${contentClassName}`.trim()}
        style={{
          background: safeBackground(sectionBackground(contentBackground) ?? "var(--stackdiorama-surface)"),
          color: optionalColor(textColor),
          flex: 1,
          minHeight:
            minContentHeight ??
            (height !== undefined || aspectRatio !== undefined ? 0 : "20rem"),
          overflowY:
            height !== undefined || aspectRatio !== undefined
              ? "auto"
              : undefined,
          ...contentStyle,
          ...(contentHidden ? { display: "none" } : null),
        }}
      >
        {children}
      </div>

      {showStatusBar && !contentHidden ? (
        <div
          key="status"
          className="stackdiorama-browser__status"
          style={{
            display: "flex",
            gap: "0.75rem",
            flexWrap: "wrap",
            padding: "0.5rem 0.75rem",
            borderTop: "1px solid var(--stackdiorama-border)",
            background: safeBackground(sectionBackground(chromeBackground) ?? "var(--stackdiorama-surface-2)"),
            fontFamily: "var(--stackdiorama-font-mono)",
            fontSize: "0.6875rem",
            color: optionalColor(mutedColor),
            flex: "none",
          }}
        >
          <span>
            {currentUrl
              ? `${isSecure ? "https://" : "http://"}${currentUrl}`
              : placeholder}
          </span>
          <span>viewport: {viewport}</span>
          <span>
            {tabList.length} {tabList.length === 1 ? "tab" : "tabs"}
          </span>
        </div>
      ) : null}
    </div>
  );
}

export default BrowserFrame;
