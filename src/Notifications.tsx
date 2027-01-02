import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, MouseEvent as ReactMouseEvent, ReactNode } from "react";
import { BellIcon } from "./Icons/BellIcon";

import { customStyle, optionalColor, safeBackground } from "./customize";
import { safeHref } from "./safeHref";

export interface NotificationItem {
  id: string;
  title: string;
  description?: string;
  time?: string;
  unread?: boolean;
  icon?: ReactNode;
  /** Icon tile background; Space uses a soft tint of the icon color. */
  iconBackground?: string;
  /** Icon tile foreground color. */
  iconColor?: string;
  href?: string;
  onClick?: (event: ReactMouseEvent<HTMLElement>) => void;
}
export interface NotificationBellProps {
  notifications?: NotificationItem[];
  label?: string;
  icon?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onMarkAllRead?: () => void;
  emptyLabel?: string;
  markAllReadLabel?: string;
  /** Unread count pill text; defaults to the Space "N new" label. */
  newLabel?: (unread: number) => string;
  className?: string;
  style?: CSSProperties;
  color?: string;
  background?: string;
  radius?: number | string;
  size?: number;
  /** Extra content rendered at the end of the open panel. */
  children?: ReactNode;
  /** Custom attributes spread on the root element. */
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

export function NotificationBell({
  notifications = [], label = "Notifications", icon, open, defaultOpen = false,
  onOpenChange, onMarkAllRead, emptyLabel = "No notifications", markAllReadLabel = "Mark all read",
  newLabel = (unread) => `${unread} new`,
  className = "", style, color, background, radius, size = 38, children, attributes, gradient, gradientFrom, gradientTo,
}: NotificationBellProps) {
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const [readIds, setReadIds] = useState<ReadonlySet<string>>(new Set());
  const isOpen = open ?? innerOpen;
  const rootRef = useRef<HTMLSpanElement>(null);
  const bellRef = useRef<HTMLButtonElement>(null);
  const isUnread = (item: NotificationItem) => Boolean(item.unread) && !readIds.has(item.id);
  const unread = notifications.filter(isUnread).length;
  const safeSize = Number.isFinite(size) && size > 0 ? size : 38;
  const setOpen = useCallback((next: boolean) => {
    if (open === undefined) setInnerOpen(next);
    onOpenChange?.(next);
  }, [open, onOpenChange]);
  function markRead(id: string) {
    setReadIds((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));
  }
  function markAllRead() {
    setReadIds((prev) => new Set([...prev, ...notifications.map((item) => item.id)]));
    onMarkAllRead?.();
  }
  useEffect(() => {
    if (!isOpen) return;
    function onPointer(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") { setOpen(false); bellRef.current?.focus(); }
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, setOpen]);
  const itemClass = "stackdiorama-notifications__item flex gap-[0.625rem] items-start w-full text-left [padding:0.625rem] rounded-[0.75rem] text-inherit no-underline hover:[background:var(--stackdiorama-surface-2)]";
  return (
    <span ref={rootRef} {...attributes} className={`relative inline-flex flex-none [font-family:var(--stackdiorama-font)] ${className} ${attributes?.className ?? ""}`.trim()}
      style={{ ...attributes?.style, ...style }}>
      <button ref={bellRef} type="button" className="stackdiorama-icon-btn inline-flex items-center justify-center w-[2.375rem] h-[2.375rem] [border:1px_solid_var(--stackdiorama-border)] rounded-[0.625rem] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] cursor-pointer [font:inherit] flex-none [aspect-ratio:1] [font-size:var(--stackdiorama-icon-md)] [font-family:var(--stackdiorama-font)] stackdiorama-notifications__bell relative flex-none shrink-0 p-0"
        aria-label={unread ? `${label}, ${unread} unread` : label}
        style={customStyle({ width: `${safeSize / 16}rem`, height: `${safeSize / 16}rem`, minWidth: `${safeSize / 16}rem`, minHeight: `${safeSize / 16}rem`, flex: "none", aspectRatio: "1", padding: 0 }, { color: optionalColor(color), background: safeBackground(background), radius, gradient, gradientFrom, gradientTo })}
        aria-haspopup="menu" aria-expanded={isOpen} onClick={() => setOpen(!isOpen)}>
        {icon ?? <BellIcon />}
        {unread ? (
          <span aria-hidden="true" className="absolute [top:0.5rem] [right:0.5rem] w-[0.5rem] h-[0.5rem] rounded-full [background:var(--stackdiorama-coral)] [border:2px_solid_var(--stackdiorama-surface)]" />
        ) : null}
      </button>
      {isOpen ? (
        <span className="absolute [top:calc(100%_+_0.625rem)] right-[0] z-[40] [width:min(21.25rem,calc(100vw_-_2rem))] flex flex-col gap-[0.125rem] [padding:0.5rem] [border:1px_solid_var(--stackdiorama-border)] rounded-[1rem] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [box-shadow:var(--stackdiorama-shadow-lg)] text-left" role="menu" aria-label={label}
          style={customStyle(undefined, { color: optionalColor(color), background: safeBackground(background), radius, gradient, gradientFrom, gradientTo })}>
          <span className="stackdiorama-notifications__head flex items-center gap-[0.5rem] [padding:0.5rem_0.625rem_0.625rem]">
            <strong className="[font-size:0.875rem]">{label}</strong>
            {unread ? (
              <span className="whitespace-nowrap [font-size:0.6875rem] font-extrabold [color:var(--stackdiorama-coral-text)] [background:rgba(255,90,95,.12)] [padding:0.125rem_0.5rem] rounded-[6.1875rem]">{newLabel(unread)}</span>
            ) : null}
            <button type="button" className="whitespace-nowrap [margin-left:auto] border-0 bg-transparent [color:var(--stackdiorama-muted)] [font:inherit] [font-size:0.75rem] font-bold cursor-pointer [padding:0.25rem_0.375rem] rounded-[0.5rem] hover:[color:var(--stackdiorama-text)] hover:[background:var(--stackdiorama-surface-2)]"
              onClick={markAllRead}>{markAllReadLabel}</button>
          </span>
          {notifications.length ? notifications.map((item) => {
            const itemUnread = isUnread(item);
            const content = <>
              {item.icon ? (
                <span className="stackdiorama-notifications__icon grid place-items-center w-[2.125rem] h-[2.125rem] rounded-[0.625rem] flex-none"
                  style={{ background: safeBackground(item.iconBackground ?? "rgba(104,112,125,.16)"), color: optionalColor(item.iconColor ?? "var(--stackdiorama-muted)") }}>
                  {item.icon}
                </span>
              ) : null}
              <span className="stackdiorama-notifications__meta flex flex-col gap-[0.0625rem] min-w-[0] flex-1">
                <strong className="[font-size:0.8125rem] [line-height:1.35]">
                  {item.title}
                  {itemUnread ? (
                    <i aria-label="Unread" className="inline-block w-[0.4375rem] h-[0.4375rem] rounded-full [background:var(--stackdiorama-coral)] [margin-left:0.375rem] [vertical-align:0.0625rem]" />
                  ) : null}
                </strong>
                {item.description ? <small className="[font-size:0.75rem] [color:var(--stackdiorama-muted)] [line-height:1.35]">{item.description}</small> : null}
              </span>
              {item.time ? <span className="[font-size:0.6875rem] [color:var(--stackdiorama-faint)] flex-none [padding-top:0.125rem]">{item.time}</span> : null}
            </>;
            const handleClick = (event: ReactMouseEvent<HTMLElement>) => { markRead(item.id); item.onClick?.(event); };
            const href = safeHref(item.href);
            if (href) {
              return <a key={item.id} href={href} role="menuitem" className={itemClass} onClick={handleClick}>{content}</a>;
            }
            return (
              <button key={item.id} type="button" role="menuitem"
                className={`${itemClass} border-0 bg-transparent [font:inherit] cursor-pointer`} onClick={handleClick}>
                {content}
              </button>
            );
          }) : <span className="[padding:1.125rem_0.625rem] [color:var(--stackdiorama-muted)] [font-size:0.8125rem]">{emptyLabel}</span>}
          {children}
        </span>
      ) : null}
    </span>
  );
}

export default NotificationBell;
