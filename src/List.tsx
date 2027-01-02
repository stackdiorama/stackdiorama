import { useState } from "react";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { ArrowRightIcon } from "./Icons/ArrowRightIcon";
import { CheckIcon } from "./Icons/CheckIcon";

import { customStyle, safeBackground, safeStyleValue } from "./customize";
import { safeHref } from "./safeHref";

export interface ListItem {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  /** Leading slot: avatar, icon, thumbnail. */
  media?: ReactNode;
  image?: string;
  imageAlt?: string;
  meta?: ReactNode;
  badge?: ReactNode;
  href?: string;
  disabled?: boolean;
}

export interface ListProps {
  items: ListItem[];
  variant?: "plain" | "divided" | "card";
  density?: "comfortable" | "compact";
  /** "single" picks one row, "multiple" toggles rows with checkboxes. */
  selectable?: false | "single" | "multiple";
  selectedIds?: string[];
  defaultSelectedIds?: string[];
  onSelectionChange?: (selectedIds: string[], items: ListItem[]) => void;
  onItemClick?: (item: ListItem) => void;
  showChevron?: boolean;
  /** Trailing actions per row; clicks there do not select the row. */
  renderActions?: (item: ListItem) => ReactNode;
  /** Fully custom row content, replacing media/title/description. */
  renderItem?: (item: ListItem, state: { selected: boolean; index: number }) => ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  /** Extra content rendered after the items, before the footer. */
  children?: ReactNode;
  /** Custom attributes spread on the root element. */
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  emptyLabel?: ReactNode;
  color?: string;
  background?: string;
  radius?: number;
  className?: string;
  style?: CSSProperties;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

export function List({
  items, variant = "divided", density = "comfortable", selectable = false,
  selectedIds, defaultSelectedIds = [], onSelectionChange, onItemClick,
  showChevron = false, renderActions, renderItem, header, footer, children, attributes,
  emptyLabel = "Nothing here yet", color = "#FF5A5F", background,
  radius = 13, className = "", style, gradient, gradientFrom, gradientTo,
}: ListProps) {
  const [internalSelected, setInternalSelected] = useState<string[]>(defaultSelectedIds);
  const selected = selectedIds ?? internalSelected;
  const compact = density === "compact";

  const activate = (item: ListItem) => {
    if (item.disabled) return;
    onItemClick?.(item);
    if (!selectable) return;
    const next = selectable === "single"
      ? [item.id]
      : selected.includes(item.id)
        ? selected.filter((id) => id !== item.id)
        : [...selected, item.id];
    if (selectedIds === undefined) setInternalSelected(next);
    onSelectionChange?.(next, items.filter((entry) => next.includes(entry.id)));
  };

  return (
    <div {...attributes} className={`[font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] stackdiorama-list--${variant} stackdiorama-list--${density} ${className} ${attributes?.className ?? ""}`.trim()}
      style={customStyle({
        background: safeBackground(background), borderRadius: radius, color: "var(--stackdiorama-text, #282D35)",
        ...(variant === "card"
          ? { border: "1px solid var(--stackdiorama-border, #e4e7ec)", overflow: "hidden" } : null),
        ...style, ...attributes?.style,
      }, { gradient, gradientFrom, gradientTo }, style)}>
      {header ? (
        <div className="stackdiorama-list__header"
          style={{
            padding: compact ? "10px 14px" : "14px 16px", fontWeight: 700,
            borderBottom: safeStyleValue(variant === "plain" ? undefined : "1px solid var(--stackdiorama-border, #e4e7ec)"),
          }}>
          {header}
        </div>
      ) : null}
      {items.length === 0 ? (
        <p className="stackdiorama-list__empty"
          style={{ margin: 0, padding: "24px 16px", textAlign: "center", color: "var(--stackdiorama-muted, #667085)" }}>
          {emptyLabel}
        </p>
      ) : (
        <ul className="list-none [margin:var(--stackdiorama-space-3)_0_0] p-0 grid [gap:var(--stackdiorama-space-2)]"
          role={selectable ? "listbox" : undefined}
          aria-multiselectable={selectable === "multiple" || undefined}
          style={{ listStyle: "none", margin: 0, padding: variant === "card" ? 0 : undefined, display: "grid", gap: 8 }}>
          {items.map((item, index) => {
            const isSelected = selected.includes(item.id);
            const rowStyle: CSSProperties = {
              display: "flex", alignItems: "center", gap: 12, minWidth: 0,
              width: "100%", boxSizing: "border-box", textAlign: "left",
              padding: compact ? "8px 14px" : "11px 14px",
              border: safeStyleValue(`1.5px solid ${isSelected ? color : "var(--stackdiorama-border, #e4e7ec)"}`),
              borderRadius: radius,
              background: safeBackground(isSelected
                ? `color-mix(in srgb, ${color} 9%, var(--stackdiorama-surface, #fff))`
                : "var(--stackdiorama-surface, #fff)"),
              color: "inherit", font: "inherit", textDecoration: "none",
              cursor: safeStyleValue(item.disabled ? "not-allowed" : selectable || onItemClick || item.href ? "pointer" : "default"),
              opacity: item.disabled ? 0.5 : 1,
            };
            const content = renderItem ? renderItem(item, { selected: isSelected, index }) : (
              <>
                {selectable === "multiple" ? (
                  <span className="stackdiorama-list__check" aria-hidden="true"
                    style={{
                      flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center",
                      width: 22, height: 22, borderRadius: 6,
                      border: safeStyleValue(`1.5px solid ${isSelected ? color : "var(--stackdiorama-border, #e4e7ec)"}`),
                      background: safeBackground(isSelected ? color : "transparent"), color: "#fff",
                    }}>
                    {isSelected ? <CheckIcon /> : null}
                  </span>
                ) : null}
                {item.media ?? (item.image ? (
                  <img className="stackdiorama-list__image" src={item.image} alt={item.imageAlt ?? ""} loading="lazy"
                    style={{
                      width: compact ? 36 : 46, height: compact ? 36 : 46, flex: "none",
                      objectFit: "cover", borderRadius: Math.min(radius, 10),
                    }} />
                ) : null)}
                <span className="flex-1 min-w-[0] grid [gap:var(--stackdiorama-space-1)]" style={{ flex: "1 1 auto", minWidth: 0 }}>
                  <span className="m-0"
                    style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{item.title}</span>
                    {item.badge ? <span className="stackdiorama-list__badge" style={{ flex: "none" }}>{item.badge}</span> : null}
                  </span>
                  {item.description ? (
                    <span className="m-0"
                      style={{ display: "block", color: "var(--stackdiorama-muted, #667085)", fontSize: 12, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {item.description}
                    </span>
                  ) : null}
                </span>
                {item.meta ? (
                  <span className="stackdiorama-list__meta"
                    style={{ flex: "none", color: "var(--stackdiorama-muted, #667085)", fontSize: 13 }}>
                    {item.meta}
                  </span>
                ) : null}
                {renderActions ? (
                  <span className="stackdiorama-list__actions" style={{ flex: "none", display: "inline-flex", gap: 4 }}
                    onClick={(event) => event.stopPropagation()}>
                    {renderActions(item)}
                  </span>
                ) : null}
                {showChevron ? (
                  <span className="stackdiorama-list__chevron" aria-hidden="true"
                    style={{ flex: "none", display: "inline-flex", color: "var(--stackdiorama-muted, #667085)" }}>
                    <ArrowRightIcon />
                  </span>
                ) : null}
              </>
            );
            const interactive = Boolean(selectable || onItemClick);
            return (
              <li key={item.id} className={`stackdiorama-list__item${isSelected ? " is-selected" : ""}${item.disabled ? " is-disabled" : ""}`}
                style={{ display: "block" }}>
                {safeHref(item.href) && !item.disabled ? (
                  <a className="stackdiorama-list__row flex items-center [gap:var(--stackdiorama-space-3)] [padding:var(--stackdiorama-space-3)] [border:1px_solid_var(--stackdiorama-border)] [border-radius:var(--stackdiorama-radius-lg)] [background:var(--stackdiorama-surface)]" href={safeHref(item.href)} style={rowStyle}
                    aria-current={isSelected || undefined}
                    onClick={() => activate(item)}>
                    {content}
                  </a>
                ) : interactive ? (
                  <button type="button" className="stackdiorama-list__row flex items-center [gap:var(--stackdiorama-space-3)] [padding:var(--stackdiorama-space-3)] [border:1px_solid_var(--stackdiorama-border)] [border-radius:var(--stackdiorama-radius-lg)] [background:var(--stackdiorama-surface)]" style={rowStyle}
                    role={selectable ? "option" : undefined}
                    aria-selected={selectable ? isSelected : undefined}
                    aria-pressed={selectable === "multiple" ? isSelected : undefined}
                    disabled={item.disabled} onClick={() => activate(item)}>
                    {content}
                  </button>
                ) : (
                  <div className="stackdiorama-list__row flex items-center [gap:var(--stackdiorama-space-3)] [padding:var(--stackdiorama-space-3)] [border:1px_solid_var(--stackdiorama-border)] [border-radius:var(--stackdiorama-radius-lg)] [background:var(--stackdiorama-surface)]" style={rowStyle} aria-disabled={item.disabled || undefined}>
                    {content}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
      {children}
      {footer ? (
        <div className="stackdiorama-list__footer"
          style={{
            padding: compact ? "10px 14px" : "14px 16px",
            borderTop: safeStyleValue(variant === "plain" ? undefined : "1px solid var(--stackdiorama-border, #e4e7ec)"),
          }}>
          {footer}
        </div>
      ) : null}
    </div>
  );
}

export default List;
