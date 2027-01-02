import { useEffect, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode } from "react";
import { CheckIcon } from "./Icons/CheckIcon";

import { customStyle, optionalColor, safeBackground, safeStyleValue } from "./customize";

export type DescriptionSelectHandler = (
  item: DescriptionItem,
  index: number,
  event: MouseEvent<HTMLDivElement> | KeyboardEvent<HTMLDivElement>,
) => void;

export interface DescriptionItem {
  id?: string;
  label: ReactNode;
  value: ReactNode;
  icon?: ReactNode;
  /** Grid columns this item spans. */
  span?: number;
  /** Plain text used by the copy button; defaults to a string value. */
  copyText?: string;
  hint?: ReactNode;
  /** Blocks item click and keyboard activation; the copy button stays usable. */
  disabled?: boolean;
  /** Makes this item clickable; fires alongside onSelect and onItemClick. */
  onClick?: DescriptionSelectHandler;
  className?: string;
  style?: CSSProperties;
  /**
   * Custom attributes spread on the item element. An onClick here also
   * makes the item clickable and fires on mouse activation, after
   * onSelect, onItemClick, and the item onClick; keyboard activation
   * fires those three handlers only. className and style merge with the
   * item className and style, which win.
   */
  attributes?: HTMLAttributes<HTMLDivElement> & Record<`data-${string}`, string | number | boolean | undefined>;
}

export interface DescriptionListProps {
  /** Defaults to the Space album details; pass [] for the empty state. */
  items?: DescriptionItem[];
  title?: ReactNode;
  /** Icon shown beside the title, or alone when no title is set. */
  icon?: ReactNode;
  /** Fires for clicks anywhere on the list, after attributes.onClick. */
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  /** Number of grid columns on wide layouts. */
  columns?: number;
  layout?: "stacked" | "inline";
  /** Row treatment; the bordered and striped booleans still apply. */
  variant?: "plain" | "bordered" | "striped";
  bordered?: boolean;
  striped?: boolean;
  size?: "sm" | "md" | "lg";
  copyable?: boolean;
  onCopy?: (item: DescriptionItem, text: string, index: number) => void;
  onCopyError?: (item: DescriptionItem, index: number) => void;
  /** Makes items clickable; both handlers fire when both are supplied. */
  onSelect?: DescriptionSelectHandler;
  onItemClick?: DescriptionSelectHandler;
  emptyLabel?: ReactNode;
  footer?: ReactNode;
  color?: string;
  background?: string;
  radius?: number | string;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  className?: string;
  style?: CSSProperties;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

export function DescriptionList({
  items = [
    { label: "Album", value: "Mada Ikiteiru" },
    { label: "Artist", value: "ORU" },
    { label: "Format", value: "OGG Opus - 112 kbps" },
    { label: "Status", value: "Live" },
  ],
  title, icon, onClick, columns = 2, layout = "stacked", variant = "plain", bordered = false, striped = false,
  size = "md", copyable = false, onCopy, onCopyError, onSelect, onItemClick, emptyLabel = "No details", footer,
  color, background, radius = "0.75rem", children, attributes, className = "", style, gradient, gradientFrom, gradientTo,
}: DescriptionListProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimer = useRef<number | undefined>(undefined);
  const cols = Number.isFinite(columns) ? Math.max(1, Math.min(6, Math.floor(columns))) : 2;
  const isBordered = bordered || variant === "bordered";
  const isStriped = striped || variant === "striped";
  const scale = {
    sm: { label: "0.75rem", value: "0.8125rem", hint: "0.75rem", copy: "0.6875rem", copyMinWidth: "4.6875rem", gap: "0.625rem 1rem", itemPadding: "0.5rem 0.625rem" },
    md: { label: "0.8125rem", value: undefined, hint: "0.8125rem", copy: "0.75rem", copyMinWidth: "4.75rem", gap: "0.875rem 1.5rem", itemPadding: undefined },
    lg: { label: "0.875rem", value: "0.9375rem", hint: "0.875rem", copy: "0.8125rem", copyMinWidth: "4.8125rem", gap: "1.125rem 2rem", itemPadding: "0.875rem 1rem" },
  }[size];

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const copy = async (item: DescriptionItem, key: string, index: number) => {
    const text = item.copyText ?? (typeof item.value === "string" || typeof item.value === "number" ? String(item.value) : "");
    if (!text) {
      onCopyError?.(item, index);
      return;
    }
    let copied: boolean;
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.readOnly = true;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      area.remove();
    }
    if (!copied) {
      onCopyError?.(item, index);
      return;
    }
    setCopiedId(key);
    onCopy?.(item, text, index);
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(
      () => setCopiedId((current) => (current === key ? null : current)), 1600,
    );
  };

  return (
    <section
      {...attributes}
      className={`[font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] stackdiorama-description-list stackdiorama-description-list--${layout} stackdiorama-description-list--${size} stackdiorama-description-list--${variant}${bordered && variant !== "bordered" ? " stackdiorama-description-list--bordered" : ""}${striped && variant !== "striped" ? " stackdiorama-description-list--striped" : ""} ${attributes?.className ?? ""} ${className}`.trim()}
      style={customStyle({
        color: "var(--stackdiorama-text, light-dark(#282d35, #f2f4f7))",
        ...(isBordered ? { border: "0.0625rem solid var(--stackdiorama-border, light-dark(#e4e7ec, #2e343f))", padding: "1rem" } : null),
        ...attributes?.style,
      }, { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius }, style)}
      onClick={attributes?.onClick || onClick
        ? (event) => { attributes?.onClick?.(event); onClick?.(event); }
        : undefined}
    >
      {title || icon ? (
        <div className="stackdiorama-description-list__header"
          style={{ display: "flex", alignItems: "center", gap: "0.5rem", margin: "0 0 0.75rem" }}>
          {icon ? <span className="stackdiorama-description-list__header-icon" aria-hidden="true" style={{ display: "inline-flex", flex: "none" }}>{icon}</span> : null}
          {title ? <h3 className="stackdiorama-description-list__title" style={{ margin: 0 }}>{title}</h3> : null}
        </div>
      ) : null}
      {items.length === 0 ? (
        <p className="stackdiorama-description-list__empty" style={{ margin: 0, color: optionalColor(color ?? "var(--stackdiorama-muted, light-dark(#667085, #a6aebb))") }}>{emptyLabel}</p>
      ) : (
        <dl
          className="stackdiorama-description-list__list grid [gap:var(--stackdiorama-space-3,0.75rem)] m-0"
          style={{
            display: "grid", margin: 0, gap: isBordered || isStriped ? 0 : scale.gap,
            gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          }}
          data-columns={cols}
        >
          {items.map((item, index) => {
            const key = `${index}:${item.id ?? ""}`;
            const copyText = item.copyText ?? (typeof item.value === "string" || typeof item.value === "number" ? String(item.value) : undefined);
            const clickable = Boolean(
              onSelect || onItemClick || item.onClick || item.attributes?.onClick,
            ) && !item.disabled;
            const activate = (event: MouseEvent<HTMLDivElement> | KeyboardEvent<HTMLDivElement>) => {
              if ("button" in event && event.target !== event.currentTarget
                && (event.target as HTMLElement).closest("a, button, input, select, textarea, [role='button']")) return;
              onSelect?.(item, index, event);
              onItemClick?.(item, index, event);
              item.onClick?.(item, index, event);
              if (event.type === "click") {
                item.attributes?.onClick?.(event as MouseEvent<HTMLDivElement>);
              }
            };
            const handleClick = (event: MouseEvent<HTMLDivElement>) => {
              // Interactive descendants (links, buttons, fields) handle
              // their own clicks; only plain item content selects.
              const inner = (event.target as HTMLElement).closest(
                "a, button, input, select, textarea, [role='button']",
              );
              if (inner && inner !== event.currentTarget) return;
              activate(event);
            };
            const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
              if (!item.disabled) item.attributes?.onKeyDown?.(event);
              if (!clickable || event.defaultPrevented) return;
              if (event.target !== event.currentTarget) return;
              if (event.key !== "Enter" && event.key !== " ") return;
              event.preventDefault();
              activate(event);
            };
            const span = item.span && Number.isFinite(item.span) ? Math.floor(item.span) : 1;
            return (
              <div
                key={key}
                {...item.attributes}
                className={`stackdiorama-description-list__item${clickable ? " stackdiorama-description-list__item--clickable" : ""}${item.disabled ? " stackdiorama-description-list__item--disabled" : ""} grid [gap:var(--stackdiorama-space-1,0.25rem)] [padding:var(--stackdiorama-space-3,0.75rem)] [border-radius:var(--stackdiorama-radius,0.5625rem)] focus-visible:[outline:0.125rem_solid_var(--stackdiorama-teal,#147a6b)] focus-visible:[outline-offset:0.125rem] ${item.attributes?.className ?? ""} ${item.className ?? ""}`.trim()}
                role={clickable ? "button" : item.attributes?.role}
                tabIndex={clickable ? 0 : item.attributes?.tabIndex}
                aria-disabled={item.disabled || undefined}
                onClick={clickable ? handleClick : undefined}
                onKeyDown={clickable || item.attributes?.onKeyDown ? handleKeyDown : undefined}
                style={{
                  gridColumn: span > 1 ? `span ${Math.min(span, cols)}` : undefined,
                  display: layout === "inline" ? "flex" : "grid",
                  gap: layout === "inline" ? "1rem" : "0.1875rem",
                  alignItems: layout === "inline" ? "baseline" : undefined,
                  justifyContent: layout === "inline" ? "space-between" : undefined,
                  padding: isBordered || isStriped ? (scale.itemPadding ?? "0.625rem 0.75rem") : scale.itemPadding,
                  border: safeStyleValue(isBordered || isStriped ? "none" : "0.0625rem solid var(--stackdiorama-border, light-dark(#e4e7ec, #2e343f))"),
                  flexWrap: layout === "inline" ? "wrap" : undefined,
                  borderTop: safeStyleValue(isBordered ? "0.0625rem solid var(--stackdiorama-border, light-dark(#e4e7ec, #2e343f))" : undefined),
                  background: safeBackground(isStriped && index % 2 === 1
                    ? "color-mix(in srgb, var(--stackdiorama-border, light-dark(#e4e7ec, #2e343f)) 35%, transparent)" : undefined),
                  borderRadius: isStriped ? "0.5rem" : undefined,
                  cursor: safeStyleValue(item.disabled ? "not-allowed" : clickable ? "pointer" : undefined),
                  minWidth: 0,
                  ...item.attributes?.style,
                  ...item.style,
                }}
              >
                <dt className="stackdiorama-description-list__label m-0"
                  style={{
                    display: "inline-flex", alignItems: "center", gap: "0.5rem", flex: "none",
                    color: optionalColor(color ?? "var(--stackdiorama-muted, light-dark(#667085, #a6aebb))"), fontSize: scale.label, fontWeight: 600,
                  }}>
                  {item.icon ? <span className="stackdiorama-description-list__icon" aria-hidden="true" style={{ display: "inline-flex" }}>{item.icon}</span> : null}
                  {item.label}
                </dt>
                <dd className="stackdiorama-description-list__value m-0"
                  style={{
                    margin: 0, minWidth: 0, overflowWrap: "anywhere", fontSize: scale.value,
                    display: "flex", alignItems: "center", gap: "0.5rem",
                    justifyContent: layout === "inline" ? "flex-end" : undefined,
                    textAlign: layout === "inline" ? "right" : undefined,
                  }}>
                  <span>{item.value}</span>
                  {copyable && copyText ? (
                    <button type="button" className="stackdiorama-description-list__copy"
                      aria-label={`Copy ${typeof item.label === "string" ? item.label : "value"}`}
                      onClick={(event) => { event.stopPropagation(); void copy(item, key, index); }}
                      style={{
                        flex: "none", border: "0.0625rem solid var(--stackdiorama-border, light-dark(#e4e7ec, #2e343f))", cursor: "pointer",
                        background: "var(--stackdiorama-surface, light-dark(#ffffff, #1d2129))", color: "inherit", font: "inherit",
                        fontSize: scale.copy, borderRadius: "0.375rem", padding: "0.125rem 0.5rem",
                        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "0.25rem",
                        minWidth: scale.copyMinWidth,
                      }}>
                      {copiedId === key ? <><CheckIcon /> Copied</> : "Copy"}
                    </button>
                  ) : null}
                </dd>
                {item.hint ? (
                  <dd className="stackdiorama-description-list__hint"
                    style={{
                      margin: 0, color: optionalColor(color ?? "var(--stackdiorama-muted, light-dark(#667085, #a6aebb))"), fontSize: scale.hint,
                      flexBasis: layout === "inline" ? "100%" : undefined,
                      textAlign: layout === "inline" ? "right" : undefined,
                    }}>{item.hint}</dd>
                ) : null}
              </div>
            );
          })}
        </dl>
      )}
      {footer ? <div className="stackdiorama-description-list__footer" style={{ marginTop: "1rem" }}>{footer}</div> : null}
      {children}
    </section>
  );
}

export default DescriptionList;
