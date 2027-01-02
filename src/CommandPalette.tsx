import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, KeyboardEvent, MouseEventHandler, ReactNode } from "react";
import { KeyArrowDownIcon } from "./Icons/KeyArrowDownIcon";
import { KeyArrowUpIcon } from "./Icons/KeyArrowUpIcon";
import { KeyCMDIcon } from "./Icons/KeyCMDIcon";
import { KeyCtrlIcon } from "./Icons/KeyCtrlIcon";
import { KeyEnterIcon } from "./Icons/KeyEnterIcon";
import { KeyEscIcon } from "./Icons/KeyEscIcon";
import { KeyTabIcon } from "./Icons/KeyTabIcon";
import { SearchIcon } from "./Icons/SearchIcon";
import { customStyle, optionalColor, safeBackground, safeGradient } from "./customize";
import { useOverlayFocus } from "./overlayFocus";

export interface CommandItem {
  id: string;
  label: string;
  hint?: string;
  group?: string;
  icon?: ReactNode;
  keywords?: string;
  disabled?: boolean;
  onSelect?: () => void;
}

export interface CommandPaletteProps {
  open?: boolean;
  defaultOpen?: boolean;
  /** Fires on every open or close request, including controlled use. */
  onOpenChange?: (open: boolean) => void;
  /** Fires after the palette actually opens. */
  onOpen?: () => void;
  /** Fires after the palette actually closes. */
  onClose?: () => void;
  items: CommandItem[];
  onSelect?: (item: CommandItem) => void;
  /** Controlled search text. Uncontrolled when omitted. */
  query?: string;
  defaultQuery?: string;
  /** Fires on every search text change, and with "" when closing resets it. */
  onChange?: (query: string) => void;
  /** Fires with the debounced search text once typing settles. */
  onSearch?: (query: string) => void;
  /** Fires when the highlighted item changes. Item is null when nothing matches. */
  onActiveChange?: (item: CommandItem | null, index: number) => void;
  /** Visual variant. "gradient" enables the gradient unless gradient={false}. */
  variant?: "solid" | "soft" | "outline" | "gradient";
  size?: "sm" | "md" | "lg";
  /** Search icon. Pass null to hide it. */
  icon?: ReactNode;
  /** Fires on clicks inside the panel, composed with attributes.onClick. */
  onClick?: MouseEventHandler<HTMLDivElement>;
  placeholder?: string;
  emptyLabel?: string;
  /** Accessible name of the dialog. */
  label?: string;
  /** Accessible name of the search input. */
  searchLabel?: string;
  footer?: ReactNode;
  /** Footer content, used when `footer` is not given. */
  children?: ReactNode;
  /** Cmd/Ctrl+K toggle. True (default), false, or "cmd+k" / "ctrl+k". */
  shortcut?: boolean | string;
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
  debounceMs?: number;
  maxResults?: number;
  recentLimit?: number;
  /** Ids shown first under the Recent group. Uncontrolled when omitted. */
  recentIds?: string[];
  onRecentChange?: (ids: string[]) => void;
  /** Fires when the clear button empties the recent group. */
  onClearRecent?: () => void;
  recentLabel?: string;
  clearLabel?: string;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  gradientAngle?: number;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
}

function score(item: CommandItem, tokens: string[]): number {
  const title = item.label.toLowerCase();
  const keywords = `${item.hint ?? ""} ${item.group ?? ""} ${item.keywords ?? ""}`.toLowerCase();
  let total = 0;
  for (const token of tokens) {
    if (title.startsWith(token)) total += 4;
    else if (title.includes(token)) total += 2;
    else if (keywords.includes(token)) total += 1;
    else return -1;
  }
  return total;
}

function cap(value: number): number {
  if (value === Infinity) return Infinity;
  return Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
}

const sizeClasses = {
  sm: {
    panel: "[width:min(28rem,100%)]",
    input: "[padding:0.75rem_0] text-[0.875rem]",
    item: "[padding:0.5rem_0.625rem] text-[0.8125rem] [min-height:2.25rem]",
    list: "[max-height:min(46vh,21rem)]",
  },
  md: {
    panel: "[width:min(35rem,100%)]",
    input: "[padding:1rem_0] text-[1rem]",
    item: "[padding:0.6875rem_0.75rem] text-[0.875rem] [min-height:2.75rem]",
    list: "[max-height:min(46vh,26.25rem)]",
  },
  lg: {
    panel: "[width:min(42rem,100%)]",
    input: "[padding:1.25rem_0] text-[1.125rem]",
    item: "[padding:0.875rem_1rem] text-[1rem] [min-height:3.25rem]",
    list: "[max-height:min(46vh,32rem)]",
  },
} as const;

const variantClasses = {
  solid: "[border:0.0625rem_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)]",
  soft: "[border:0.0625rem_solid_transparent] [background:var(--stackdiorama-surface-2)]",
  outline: "[border:0.0625rem_solid_var(--stackdiorama-border-2)] [background:transparent]",
  gradient: "[border:0.0625rem_solid_transparent] [background:var(--stackdiorama-surface)]",
} as const;

export function CommandPalette({
  open, defaultOpen = false, onOpenChange, onOpen, onClose, items = [], onSelect,
  query: queryProp, defaultQuery = "", onChange, onSearch, onActiveChange,
  placeholder = "Search components, categories, actions...",
  emptyLabel = "No component, category, or action matches.",
  label = "Command palette", searchLabel = "Search commands",
  variant = "solid", size = "md", icon, onClick,
  footer, children, shortcut = true, closeOnBackdrop = true, closeOnEscape = true,
  debounceMs = 90, maxResults = 48, recentLimit = 6,
  recentIds, onRecentChange, onClearRecent, recentLabel = "Recent", clearLabel = "Clear",
  color, background, gradient, gradientFrom, gradientVia, gradientTo, gradientAngle = 135,
  radius = "0.875rem", className = "", style, attributes,
}: CommandPaletteProps) {
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const isOpen = open ?? innerOpen;
  const [innerQuery, setInnerQuery] = useState(defaultQuery);
  const query = queryProp ?? innerQuery;
  const [debounced, setDebounced] = useState(query);
  const [active, setActive] = useState(0);
  const [innerRecent, setInnerRecent] = useState<string[]>([]);
  const recent = recentIds ?? innerRecent;
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const keyboardNav = useRef(false);
  const backdropPress = useRef(false);
  const previousOpen = useRef(false);
  const previousFocus = useRef<HTMLElement | null>(null);
  const lastSearched = useRef(query);
  const lastQuery = useRef(query);
  const pendingQuery = useRef<string | null>(null);
  const lastActive = useRef<string | null>(null);
  const listId = `stackdiorama-command-palette-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  function updateQuery(next: string) {
    if (queryProp === undefined) setInnerQuery(next);
    if (next !== query) onChange?.(next);
  }

  function resetSearch() {
    updateQuery("");
    setDebounced("");
    lastSearched.current = "";
    setActive(0);
  }

  function setOpen(next: boolean) {
    if (next === isOpen) return;
    if (open === undefined) setInnerOpen(next);
    onOpenChange?.(next);
    if (!next) resetSearch();
  }

  const setOpenRef = useRef(setOpen);
  setOpenRef.current = setOpen;
  const onSearchRef = useRef(onSearch);
  onSearchRef.current = onSearch;
  const isOpenRef = useRef(isOpen);
  isOpenRef.current = isOpen;

  function setRecent(ids: string[]) {
    if (ids.length === recent.length && ids.every((id, index) => id === recent[index])) return;
    if (recentIds === undefined) setInnerRecent(ids);
    onRecentChange?.(ids);
  }

  useEffect(() => {
    if (previousOpen.current === isOpen) return;
    previousOpen.current = isOpen;
    if (isOpen) {
      previousFocus.current = document.activeElement instanceof HTMLElement
        && document.activeElement !== document.body
        ? document.activeElement : null;
      keyboardNav.current = false;
      setActive(0);
      onOpen?.();
    } else {
      if (query) resetSearch();
      const focused = document.activeElement;
      if ((!focused || focused === document.body)
        && previousFocus.current?.isConnected) previousFocus.current.focus();
      previousFocus.current = null;
      onClose?.();
    }
    // An external close still holds the old text here, while an internal
    // close already reset it, so the reset above only fires once.
  }, [isOpen, onOpen, onClose, query]);

  useEffect(() => {
    if (!shortcut) return;
    const wantMeta = shortcut === true || (typeof shortcut === "string" && /cmd|meta/i.test(shortcut));
    const wantCtrl = shortcut === true || (typeof shortcut === "string" && /ctrl|control/i.test(shortcut));
    function onKey(event: globalThis.KeyboardEvent) {
      if (!event.repeat && !event.altKey && !event.shiftKey
        && ((wantMeta && event.metaKey) || (wantCtrl && event.ctrlKey))
        && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpenRef.current(!isOpenRef.current);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [shortcut]);

  // Register in the overlay stack so Escape closes only the palette
  // when it sits over a dialog, and the dialog trap stays out of the way.
  useOverlayFocus(isOpen, panelRef, {
    trap: false,
    initialFocus: false,
    onEscape: () => { if (closeOnEscape) setOpenRef.current(false); },
  });

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 30);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (query === lastQuery.current && pendingQuery.current !== query) return;
    lastQuery.current = query;
    pendingQuery.current = query;
    setActive(0);
    keyboardNav.current = true;
    const delay = Number.isFinite(debounceMs) ? Math.max(0, debounceMs) : 0;
    const timer = setTimeout(() => {
      pendingQuery.current = null;
      setDebounced(query);
      if (isOpenRef.current && lastSearched.current !== query) {
        lastSearched.current = query;
        onSearchRef.current?.(query);
      } else if (!isOpenRef.current) {
        lastSearched.current = query;
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [query, debounceMs]);

  const results = useMemo(() => {
    const byId = new Map(items.map((item) => [item.id, item]));
    const recentItems: CommandItem[] = [];
    const recentSeen = new Set<string>();
    for (const id of recent) {
      if (recentItems.length >= cap(recentLimit)) break;
      const item = byId.get(id);
      if (item && !recentSeen.has(id)) {
        recentSeen.add(id);
        recentItems.push(item);
      }
    }
    type Entry = { item: CommandItem; group?: string; recent: boolean };
    const regroup = (entries: Entry[]): Entry[] => {
      const order = new Map<string, number>();
      entries.forEach((entry, index) => {
        const key = `${entry.recent ? "recent" : "group"}:${entry.group ?? ""}`;
        if (!order.has(key)) order.set(key, index);
      });
      return [...entries].sort((a, b) =>
        (order.get(`${a.recent ? "recent" : "group"}:${a.group ?? ""}`) ?? 0)
        - (order.get(`${b.recent ? "recent" : "group"}:${b.group ?? ""}`) ?? 0));
    };
    const needle = debounced.trim().toLowerCase();
    if (!needle) {
      const seen = new Set(recentItems.map((item) => item.id));
      return regroup([
        ...recentItems.map((item) => ({ item, group: recentLabel, recent: true })),
        ...items.filter((item) => !seen.has(item.id))
          .map((item) => ({ item, group: item.group, recent: false })),
      ].slice(0, cap(maxResults)));
    }
    const tokens = needle.split(/\s+/);
    const seen = new Set<string>();
    const out: Entry[] = [];
    for (const item of recentItems) {
      if (score(item, tokens) >= 0 && !seen.has(item.id)) {
        seen.add(item.id);
        out.push({ item, group: recentLabel, recent: true });
      }
    }
    items
      .map((item, index) => ({ item, index, value: score(item, tokens) }))
      .filter((entry) => entry.value >= 0 && !seen.has(entry.item.id))
      .sort((a, b) => b.value - a.value || a.index - b.index)
      .forEach((entry) => out.push({ item: entry.item, group: entry.item.group, recent: false }));
    return regroup(out.slice(0, cap(maxResults)));
  }, [items, debounced, recent, recentLabel, recentLimit, maxResults]);

  const enabledIndexes = results
    .map((entry, index) => (entry.item.disabled ? -1 : index))
    .filter((index) => index >= 0);
  const safeActive = enabledIndexes.includes(active)
    ? active
    : enabledIndexes.find((index) => index > active) ?? enabledIndexes[0] ?? -1;

  useEffect(() => {
    if (!isOpen) { lastActive.current = null; return; }
    const item = safeActive >= 0 ? results[safeActive].item : null;
    const key = item ? `${safeActive}:${item.id}` : "none";
    if (lastActive.current === key) return;
    lastActive.current = key;
    onActiveChange?.(item, item ? safeActive : -1);
  }, [isOpen, results, safeActive, onActiveChange]);

  useEffect(() => {
    if (!isOpen || safeActive < 0 || !keyboardNav.current) return;
    const list = listRef.current;
    const element = document.getElementById(`${listId}-item-${safeActive}`);
    if (!list || !element) return;
    const listBox = list.getBoundingClientRect();
    const itemBox = element.getBoundingClientRect();
    if (itemBox.top < listBox.top) list.scrollTop -= listBox.top - itemBox.top;
    else if (itemBox.bottom > listBox.bottom) list.scrollTop += itemBox.bottom - listBox.bottom;
  }, [safeActive, isOpen, listId, results]);

  if (!isOpen) return null;

  function choose(item: CommandItem) {
    if (item.disabled) return;
    setRecent([item.id, ...recent.filter((id) => id !== item.id)].slice(0, cap(recentLimit)));
    item.onSelect?.();
    onSelect?.(item);
    setOpen(false);
  }

  function move(delta: number) {
    if (enabledIndexes.length === 0) return;
    keyboardNav.current = true;
    const position = enabledIndexes.indexOf(safeActive);
    const next = (position + delta + enabledIndexes.length) % enabledIndexes.length;
    setActive(enabledIndexes[next]);
  }

  function onInputKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "ArrowDown") { event.preventDefault(); move(1); }
    else if (event.key === "ArrowUp") { event.preventDefault(); move(-1); }
    else if (event.key === "Tab") { event.preventDefault(); move(event.shiftKey ? -1 : 1); }
    else if (event.key === "Home" && enabledIndexes.length) {
      event.preventDefault(); keyboardNav.current = true; setActive(enabledIndexes[0]);
    } else if (event.key === "End" && enabledIndexes.length) {
      event.preventDefault(); keyboardNav.current = true;
      setActive(enabledIndexes[enabledIndexes.length - 1]);
    } else if (event.key === "Enter" && safeActive >= 0) {
      event.preventDefault(); choose(results[safeActive].item);
    }
  }

  const explicitStyle = { ...attributes?.style, ...style };
  const stylePaintsBackground = explicitStyle.background !== undefined
    || explicitStyle.backgroundColor !== undefined
    || explicitStyle.backgroundImage !== undefined;
  const effectiveGradient = gradient ?? variant === "gradient";
  const panelStyle = customStyle(
    effectiveGradient && !stylePaintsBackground
      ? { background: safeGradient(`linear-gradient(${gradientAngle}deg, ${gradientFrom ?? "var(--stackdiorama-coral)"}, ${gradientVia ?? "var(--stackdiorama-orange)"} 55%, ${gradientTo ?? "var(--stackdiorama-gold)"})`) }
      : undefined,
    { color: optionalColor(color), background: safeBackground(effectiveGradient && !stylePaintsBackground ? undefined : background), radius },
    explicitStyle,
  );

  const defaultFooter = (
    <>
      <span className="inline-flex items-center gap-[0.125rem]"><KeyArrowUpIcon size="1.125rem" /><KeyArrowDownIcon size="1.125rem" /> navigate</span>
      <span className="inline-flex items-center gap-[0.25rem]"><KeyEnterIcon size="1.125rem" /> run</span>
      <span className="inline-flex items-center gap-[0.25rem]"><KeyTabIcon size="1.125rem" /> next</span>
      {closeOnEscape ? (
        <span className="inline-flex items-center gap-[0.25rem]"><KeyEscIcon size="1.125rem" /> close</span>
      ) : null}
      {shortcut ? (
        <span className="inline-flex items-center gap-[0.125rem] [margin-left:auto]"><KeyCMDIcon size="1.125rem" />/<KeyCtrlIcon size="1.125rem" /> + K</span>
      ) : null}
    </>
  );
  const footerContent = footer !== undefined ? footer
    : children !== undefined ? children : defaultFooter;

  let lastGroup: string | undefined;
  return (
    <div className="stackdiorama-command-palette__backdrop fixed inset-[0] z-[120] flex items-start justify-center [padding:12vh_1rem_1rem] max-[40rem]:[padding-top:8vh] [background:rgba(20,23,28,.52)] [backdrop-filter:blur(0.25rem)]"
      role="presentation"
      onMouseDown={(event) => { backdropPress.current = event.target === event.currentTarget; }}
      onClick={(event) => {
        const pressedBackdrop = backdropPress.current;
        backdropPress.current = false;
        if (closeOnBackdrop && pressedBackdrop && event.target === event.currentTarget) setOpen(false);
      }}>
      <div ref={panelRef} role="dialog" aria-modal="true" aria-label={label} {...attributes}
        className={`stackdiorama-command-palette stackdiorama-command-palette--${variant} stackdiorama-command-palette--${size} ${sizeClasses[size].panel} overflow-hidden ${variantClasses[variant]} [color:var(--stackdiorama-text)] [box-shadow:var(--stackdiorama-shadow-lg)] [font-family:var(--stackdiorama-font)] ${className} ${attributes?.className ?? ""}`.trim()}
        style={panelStyle}
        onMouseDown={(event) => {
          attributes?.onMouseDown?.(event);
          if (!event.defaultPrevented && event.target !== listRef.current
            && !(event.target instanceof HTMLInputElement)) event.preventDefault();
        }}
        onMouseUp={(event) => {
          attributes?.onMouseUp?.(event);
          if (event.target === listRef.current) inputRef.current?.focus();
        }}
        onClick={(event) => { event.stopPropagation(); attributes?.onClick?.(event); onClick?.(event); }}
        onKeyDown={(event) => {
          attributes?.onKeyDown?.(event);
          if (event.defaultPrevented) return;
          if (event.key === "Tab" && event.target !== inputRef.current) {
            event.preventDefault();
            inputRef.current?.focus();
          }
        }}>
        <div className="stackdiorama-command-palette__search flex items-center gap-[0.625rem] [padding:0_0.875rem_0_1rem] [border-bottom:0.0625rem_solid_var(--stackdiorama-border)]">
          {icon !== null ? (
            <span aria-hidden="true" className="stackdiorama-command-palette__icon inline-flex flex-none [color:var(--stackdiorama-faint)]">
              {icon ?? <SearchIcon size="1.25rem" />}
            </span>
          ) : null}
          <input ref={inputRef} type="text" value={query} placeholder={placeholder}
            aria-label={searchLabel} role="combobox" aria-expanded="true"
            aria-controls={listId} aria-autocomplete="list" autoComplete="off"
            autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="search"
            aria-activedescendant={safeActive >= 0 ? `${listId}-item-${safeActive}` : undefined}
            className={`stackdiorama-command-palette__input flex-1 min-w-0 border-0 bg-transparent ${sizeClasses[size].input} [font-family:inherit] [color:inherit] outline-none`}
            onChange={(event) => updateQuery(event.target.value)} onKeyDown={onInputKey} />
          {closeOnEscape ? (
            <span className="[font-family:var(--stackdiorama-font-mono)] text-[0.6875rem] [background:var(--stackdiorama-surface-2)] [border:0.0625rem_solid_var(--stackdiorama-border)] [border-bottom-width:0.125rem] rounded-[0.375rem] [padding:0.0625rem_0.375rem] [color:var(--stackdiorama-muted)]">esc</span>
          ) : null}
        </div>
        <div ref={listRef} id={listId} role="listbox" aria-label="Commands"
          className={`stackdiorama-command-palette__list ${sizeClasses[size].list} overflow-y-auto p-[0.5rem]`}>
          {results.length === 0 ? (
            <p className="stackdiorama-command-palette__empty m-0 [padding:1.125rem_1rem] [color:var(--stackdiorama-muted)] text-[0.875rem]">{emptyLabel}</p>
          ) : results.map(({ item, group, recent: isRecent }, index) => {
            const heading = group && group !== lastGroup ? group : null;
            lastGroup = group;
            return (
              <span key={`${group ?? ""}-${item.id}`} className="block">
                {heading ? (
                  <span className="stackdiorama-command-palette__group flex items-center gap-[0.5rem] [padding:0.75rem_0.75rem_0.25rem] text-[0.6875rem] [font-weight:800] [letter-spacing:.06em] [text-transform:uppercase] [color:var(--stackdiorama-faint)]">
                    {heading}
                    {isRecent ? (
                      <button type="button"
                        className="stackdiorama-command-palette__clear [margin-left:auto] border-0 bg-transparent [color:var(--stackdiorama-faint)] text-[0.6875rem] [font-weight:700] cursor-pointer [padding:0.125rem_0.25rem] [text-transform:none] [letter-spacing:0] hover:[color:var(--stackdiorama-coral-text)]"
                        onClick={(event) => {
                          event.stopPropagation();
                          setRecent([]);
                          onClearRecent?.();
                          setActive(0);
                          inputRef.current?.focus();
                        }}>
                        {clearLabel}
                      </button>
                    ) : null}
                  </span>
                ) : null}
                <button type="button" role="option" id={`${listId}-item-${index}`} aria-selected={index === safeActive}
                  tabIndex={-1} disabled={item.disabled}
                  className={`stackdiorama-command-palette__item${index === safeActive ? " is-active" : ""} w-full flex items-center gap-[0.6875rem] border-0 bg-transparent rounded-[0.5625rem] [font-family:inherit] [font-weight:600] [color:inherit] text-left cursor-pointer ${sizeClasses[size].item} disabled:opacity-40 disabled:cursor-not-allowed ${index === safeActive ? "[background:var(--stackdiorama-surface-2)]" : ""}`}
                  onMouseEnter={() => {
                    if (!item.disabled) { keyboardNav.current = false; setActive(index); }
                  }}
                  onClick={() => choose(item)}>
                  {item.icon ? <span aria-hidden="true" className="inline-flex flex-none">{item.icon}</span> : null}
                  <span className="flex-1 min-w-0 overflow-hidden [text-overflow:ellipsis] whitespace-nowrap">{item.label}</span>
                  {item.hint ? <small className="[color:var(--stackdiorama-muted)] [margin-left:auto] [font-weight:500] flex-none">{item.hint}</small> : null}
                </button>
              </span>
            );
          })}
        </div>
        {footerContent !== null && footerContent !== false ? (
          <div className="stackdiorama-command-palette__footer flex flex-wrap items-center gap-[0.875rem] [padding:0.625rem_0.875rem] [border-top:0.0625rem_solid_var(--stackdiorama-border)] [color:var(--stackdiorama-faint)] text-[0.75rem]">
            {footerContent}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default CommandPalette;
