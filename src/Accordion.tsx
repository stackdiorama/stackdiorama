import { useId, useState } from "react";
import { ChevronDownIcon } from "./Icons/ChevronDownIcon";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { customStyle, optionalColor, safeBackground } from "./customize";

export interface AccordionItem {
  /** Stable key and id suffix for the header/panel pair. */
  id?: string;
  title: ReactNode;
  content: ReactNode;
  /** Disabled items cannot be toggled; an open disabled item stays open. */
  disabled?: boolean;
}
export interface AccordionProps {
  items: AccordionItem[];
  defaultOpen?: number;
  defaultOpenIndexes?: number[];
  openIndex?: number;
  openIndexes?: number[];
  onOpenChange?: (index: number) => void;
  onChange?: (openIndexes: number[]) => void;
  onToggle?: (index: number, open: boolean) => void;
  allowMultiple?: boolean;
  expandIcon?: ReactNode;
  collapseIcon?: ReactNode;
  background?: string;
  color?: string;
  radius?: number | string;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  className?: string;
  style?: CSSProperties;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

function AccordionPanel({ id, labelledBy, open, color, children }: {
  id: string; labelledBy: string; open: boolean; color?: string; children: ReactNode;
}) {
  // Grid-row animation instead of a measured max-height: the panel always
  // fits its content, so reflow (narrower container, late fonts/images)
  // never clips it and no resize listener is needed. `inert` keeps links
  // and controls inside a closed panel out of the tab order.
  return (
    <div id={id} role="region" aria-labelledby={labelledBy} aria-hidden={!open} inert={!open}
      className={`grid overflow-hidden [transition:grid-template-rows_.35s_ease] motion-reduce:transition-none ${open ? "[grid-template-rows:1fr]" : "[grid-template-rows:0fr]"}`}>
      <div className="min-h-0 overflow-hidden">
        <div style={{ color: optionalColor(color) }}
          className="stackdiorama-accordion__panel [padding:0_18px_18px] [color:var(--stackdiorama-muted)] [font-size:14px] [line-height:1.65]">
          {children}
        </div>
      </div>
    </div>
  );
}

export function Accordion({
  items, defaultOpen = 0, defaultOpenIndexes, openIndex, openIndexes, onOpenChange, onChange, onToggle, allowMultiple = false,
  expandIcon, collapseIcon, background, color, radius, children, attributes, className = "", style, gradient, gradientFrom, gradientTo,
}: AccordionProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [innerOpen, setInnerOpen] = useState<number[]>(
    defaultOpenIndexes ?? (defaultOpen >= 0 ? [defaultOpen] : []),
  );
  const requested = openIndexes ?? (openIndex !== undefined ? (openIndex >= 0 ? [openIndex] : []) : innerOpen);
  // Drop duplicates and indexes that no longer exist (items shrank), and
  // honour single-open mode even if a caller passes several indexes.
  const valid = [...new Set(requested)].filter((index) => index >= 0 && index < items.length);
  const open = allowMultiple ? valid : valid.slice(0, 1);
  const { className: attributesClassName, style: attributesStyle, ...restAttributes } = attributes ?? {};
  function toggle(index: number) {
    if (items[index]?.disabled) return;
    const isOpen = open.includes(index);
    const next = allowMultiple
      ? (isOpen ? open.filter((value) => value !== index) : [...open, index])
      : (isOpen ? [] : [index]);
    if (openIndexes === undefined && openIndex === undefined) setInnerOpen(next);
    onToggle?.(index, !isOpen);
    onChange?.(next);
    onOpenChange?.(next[0] ?? -1);
  }
  return (
    <div {...restAttributes}
      className={`stackdiorama-accordion [border:1px_solid_var(--stackdiorama-border)] rounded-[11px] overflow-hidden [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [font-family:var(--stackdiorama-font)] ${attributesClassName ?? ""} ${className}`.trim()}
      style={customStyle(attributesStyle, { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius }, style)}>
      {items.map((item, index) => {
        const isOpen = open.includes(index);
        // A lone custom icon serves both states (rotated while open, like
        // the default chevron) instead of swapping to the default chevron.
        const customIcon = (isOpen ? collapseIcon : expandIcon) ?? expandIcon ?? collapseIcon;
        const rotateIcon = customIcon === undefined
          ? isOpen
          : expandIcon !== undefined && collapseIcon === undefined
            ? isOpen
            : collapseIcon !== undefined && expandIcon === undefined
              ? !isOpen
              : false;
        const itemId = item.id ?? String(index);
        const headerId = `${uid}-accordion-header-${itemId}`;
        const panelId = `${uid}-accordion-panel-${itemId}`;
        return (
          <section key={item.id ?? index}
            className={`stackdiorama-accordion__item ${index > 0 ? "[border-top:1px_solid_var(--stackdiorama-border)]" : ""}`.trim()}>
            <button type="button" id={headerId} aria-expanded={isOpen} aria-controls={panelId}
              disabled={item.disabled} onClick={() => toggle(index)}
              className={`stackdiorama-accordion__header flex w-full items-center gap-[12px] border-0 bg-transparent text-left [padding:16px_18px] [min-height:54px] [font:inherit] [font-size:14.5px] [font-weight:700] [color:inherit] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:[outline-color:var(--stackdiorama-orange)] ${item.disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:[background:var(--stackdiorama-surface-2)]"}`}>
              <span className="stackdiorama-accordion__title">{item.title}</span>
              <span aria-hidden="true" style={{ transition: "transform .25s, color .25s" }}
                className={`stackdiorama-accordion__icon ml-auto inline-flex flex-none [color:var(--stackdiorama-muted)] motion-reduce:transition-none ${rotateIcon ? "rotate-180" : ""} ${isOpen && customIcon === undefined ? "[color:var(--stackdiorama-coral)]" : ""}`.trim()}>
                {customIcon ?? <ChevronDownIcon size={20} strokeWidth={1.8} />}
              </span>
            </button>
            <AccordionPanel id={panelId} labelledBy={headerId} open={isOpen} color={color}>{item.content}</AccordionPanel>
          </section>
        );
      })}
      {children}
    </div>
  );
}

export default Accordion;
