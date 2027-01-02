import { useEffect, useId, useRef, useState } from "react";
import type {
  ChangeEvent,
  CSSProperties,
  KeyboardEvent,
  ReactNode,
  SelectHTMLAttributes,
} from "react";
import { customStyle, optionalColor, safeBackground } from "./customize";
import { useEscapeLayer } from "./overlayFocus";
import { CheckIcon } from "./Icons/CheckIcon";
import { ChevronDownIcon } from "./Icons/ChevronDownIcon";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
  icon?: ReactNode;
  description?: string;
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> {
  label?: string;
  hint?: string;
  error?: string;
  radius?: number | string;
  options: Array<string | SelectOption>;
  onValueChange?: (value: string) => void;
  /** Fires when the custom variant menu opens or closes. The native variant does not fire this. */
  onOpenChange?: (open: boolean) => void;
  placeholder?: string;
  children?: ReactNode;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  /** Space provides a custom select and a native select variant. */
  variant?: "native" | "custom";
  chevronIcon?: ReactNode;
  listClassName?: string;
  attributes?: Record<`data-${string}`, string | number | boolean | undefined>;
}

const chevronDataUri =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2368707D' stroke-width='2.4' stroke-linecap='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")";

function normalize(raw: string | SelectOption): SelectOption {
  return typeof raw === "string" ? { value: raw, label: raw } : raw;
}

/**
 * Select matching the Space: native `select.input` (2.875rem, 1.5px border,
 * radius 0.5625rem, chevron at right 0.875rem) or the custom `.selectbtn` + `.dd-menu`
 * (menu top +0.5rem, radius 0.6875rem, shadow-lg; items min-height 2.625rem, radius 0.4375rem,
 * selected #FFF4F4 / coral-dark, check icon on the selected item).
 */
export function Select({
  label,
  hint,
  error,
  radius,
  options,
  placeholder,
  children,
  id,
  className = "",
  style,
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  variant = "native",
  chevronIcon,
  listClassName = "",
  attributes,
  onValueChange,
  onOpenChange,
  onChange,
  value,
  defaultValue,
  disabled,
  name,
  autoFocus,
  required,
  title,
  onFocus,
  onBlur,
  "aria-label": ariaLabel,
  ...props
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const hintId = hint ? `${selectId}-hint` : undefined;
  const errorId = error ? `${selectId}-error` : undefined;
  const items = options.map(normalize);

  const [internalValue, setInternalValue] = useState<string>(
    String(defaultValue ?? ""),
  );
  const currentValue = value !== undefined ? String(value) : internalValue;
  const selected = items.find((option) => option.value === currentValue);

  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const rootRef = useRef<HTMLSpanElement>(null);
  // Escape reaches both the button handler and the document listener in
  // one event, so the transition guard must read a synchronous ref, not
  // the state closure, or onOpenChange fires twice for one close.
  const openRef = useRef(false);

  function updateOpen(next: boolean) {
    if (next === openRef.current) return;
    openRef.current = next;
    setOpen(next);
    onOpenChange?.(next);
  }

  useEffect(() => {
    if (disabled && open) updateOpen(false);
    // updateOpen reads the latest open/onOpenChange through closure.
  }, [disabled, open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        updateOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
    };
    // updateOpen reads the latest open/onOpenChange through closure.
  }, [open, onOpenChange]);

  // Escape closes only this menu while it is the topmost layer, so a
  // modal around the select survives the same press.
  useEscapeLayer(open, () => updateOpen(false));

  function emit(next: string) {
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
    const target = { value: next, name: name ?? "", id: selectId, type: "select-one" };
    onChange?.({
      target,
      currentTarget: target,
    } as ChangeEvent<HTMLSelectElement>);
  }

  function pick(option: SelectOption) {
    if (option.disabled) return;
    emit(option.value);
    updateOpen(false);
  }

  function initialActiveIndex() {
    const selectedIndex = items.findIndex(
      (option) => option.value === currentValue && !option.disabled,
    );
    return selectedIndex >= 0
      ? selectedIndex
      : items.findIndex((option) => !option.disabled);
  }

  const typeahead = useRef<{ text: string; at: number }>({ text: "", at: 0 });
  function onCustomKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Tab") {
      if (open) updateOpen(false);
      return;
    }
    if (event.key === "PageDown" || event.key === "PageUp") {
      event.preventDefault();
      if (!items.some((option) => !option.disabled)) return;
      if (!open) { updateOpen(true); setActiveIndex(initialActiveIndex()); return; }
      const step = (event.key === "PageDown" ? 1 : -1) * 5;
      let next = activeIndex < 0 ? initialActiveIndex() : activeIndex;
      for (let moved = 0; moved < Math.abs(step); moved += 1) {
        let candidate = next;
        for (let i = 0; i < items.length; i += 1) {
          candidate = Math.min(items.length - 1, Math.max(0, candidate + Math.sign(step)));
          if (!items[candidate].disabled) break;
        }
        if (candidate === next) break;
        next = candidate;
      }
      setActiveIndex(next);
      return;
    }
    if (event.key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey && event.key !== " ") {
      const now = Date.now();
      const text = (now - typeahead.current.at < 700 ? typeahead.current.text : "") + event.key.toLowerCase();
      typeahead.current = { text, at: now };
      const start = open && activeIndex >= 0 ? activeIndex + (text.length === 1 ? 1 : 0) : 0;
      for (let i = 0; i < items.length; i += 1) {
        const index = (start + i) % items.length;
        if (!items[index].disabled && items[index].label.toLowerCase().startsWith(text)) {
          event.preventDefault();
          if (!open) updateOpen(true);
          setActiveIndex(index);
          return;
        }
      }
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Home" || event.key === "End") {
      event.preventDefault();
      if (!items.some((option) => !option.disabled)) return;
      if (!open) {
        updateOpen(true);
        setActiveIndex(initialActiveIndex());
        return;
      }
      if (event.key === "Home" || event.key === "End") {
        const indexes = items.flatMap((option, index) => (option.disabled ? [] : [index]));
        setActiveIndex(event.key === "Home" ? indexes[0] : indexes[indexes.length - 1]);
        return;
      }
      const step = event.key === "ArrowDown" ? 1 : -1;
      let next = activeIndex;
      for (let i = 0; i < items.length; i += 1) {
        next = (next + step + items.length) % items.length;
        if (!items[next].disabled) break;
      }
      setActiveIndex(next);
    } else if ((event.key === "Enter" || event.key === " ") && open) {
      event.preventDefault();
      const option = items[activeIndex];
      if (option) pick(option);
    } else if (event.key === "Escape" && open) {
      // Consume the press here; letting it bubble to the document
      // would also close a modal around the select in the same press.
      event.stopPropagation();
      updateOpen(false);
    }
  }

  const fieldStyle = customStyle(
    { borderRadius: radius, ...style },
    { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo },
    style,
  ) as CSSProperties;

  const nativeField = (
    <select
      {...props}
      {...attributes}
      id={selectId}
      name={name}
      disabled={disabled}
      required={required}
      autoFocus={autoFocus}
      title={title}
      onFocus={onFocus}
      onBlur={onBlur}
      value={value}
      defaultValue={value === undefined ? defaultValue : undefined}
      aria-label={label ? undefined : ariaLabel}
      aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
      aria-invalid={error ? true : undefined}
        className={`stackdiorama-input stackdiorama-select w-full h-[2.875rem] [border:0.09375rem_solid_var(--stackdiorama-border-2)] [border-radius:0.5625rem] [background:var(--stackdiorama-surface)] [padding:0_2.625rem_0_0.875rem] text-[0.90625rem] max-[45rem]:text-[1rem] [font-family:inherit] [color:var(--stackdiorama-text)] appearance-none bg-no-repeat [background-position:right_0.875rem_center] cursor-pointer [transition:border-color_.15s,box-shadow_.15s] focus:outline-none focus:[border-color:var(--stackdiorama-orange)] focus:[box-shadow:0_0_0_0.1875rem_rgba(255,138,71,.22)] disabled:[background:var(--stackdiorama-surface-2)] disabled:[color:var(--stackdiorama-faint)] disabled:cursor-not-allowed${error ? " [border-color:var(--stackdiorama-danger)] focus:[border-color:var(--stackdiorama-danger)] focus:[box-shadow:0_0_0_0.1875rem_rgba(217,45,32,.16)]" : ""} ${className}`.trim()}
        style={{
          ...fieldStyle,
          // Inline, not a utility class: without Tailwind the chevron
          // must still paint once at the right edge, never tile.
          backgroundImage: safeBackground(fieldStyle.backgroundImage
            ? `${chevronDataUri}, ${fieldStyle.backgroundImage}`
            : fieldStyle.background && String(fieldStyle.background).includes("linear-gradient")
              ? `${chevronDataUri}, ${fieldStyle.background}`
              : chevronDataUri),
          backgroundRepeat: "no-repeat",
          backgroundSize: "1rem 1rem",
          backgroundPosition: "right 0.875rem center",
          ...(fieldStyle.background && String(fieldStyle.background).includes("linear-gradient")
            ? { background: undefined }
            : null),
      }}
      onChange={(event) => {
        if (value === undefined) setInternalValue(event.target.value);
        onChange?.(event);
        onValueChange?.(event.target.value);
      }}
    >
      {placeholder ? (
        <option value="" disabled hidden>
          {placeholder}
        </option>
      ) : null}
      {items.map((option, index) => (
        <option key={`${option.value}-${index}`} value={option.value} disabled={option.disabled}>
          {option.label}
        </option>
      ))}
      {children}
    </select>
  );

  const customField = (
    <span ref={rootRef} className="relative block" {...attributes}>
      <button
        type="button"
        id={selectId}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${selectId}-listbox`}
        aria-activedescendant={
          open && activeIndex >= 0 ? `${selectId}-option-${activeIndex}` : undefined
        }
        aria-required={required || undefined}
        autoFocus={autoFocus}
        title={title}
        onFocus={onFocus as never}
        onBlur={onBlur as never}
        aria-label={label ? undefined : ariaLabel}
        aria-labelledby={label ? `${selectId}-label` : undefined}
        aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
        aria-invalid={error ? true : undefined}
        className={`stackdiorama-selectbtn w-full h-[2.875rem] [border:0.09375rem_solid_var(--stackdiorama-border-2)] [border-radius:0.5625rem] [background:var(--stackdiorama-surface)] [padding:0_0.875rem] flex items-center gap-[0.625rem] text-[0.90625rem] max-[45rem]:text-[1rem] font-semibold text-left [font-family:inherit] [color:var(--stackdiorama-text)] cursor-pointer hover:[border-color:var(--stackdiorama-orange)] disabled:[background:var(--stackdiorama-surface-2)] disabled:[color:var(--stackdiorama-faint)] disabled:cursor-not-allowed${error ? " [border-color:var(--stackdiorama-danger)]" : ""} ${className}`.trim()}
        style={fieldStyle}
        onClick={(event) => {
          props.onClick?.(event as never);
          if (disabled || event.defaultPrevented) return;
          updateOpen(!open);
          setActiveIndex(initialActiveIndex());
        }}
        onKeyDown={(event) => {
          props.onKeyDown?.(event as never);
          if (!event.defaultPrevented) onCustomKeyDown(event);
        }}
      >
        <span className={selected ? "truncate" : "truncate [color:var(--stackdiorama-faint)] font-medium"}>
          {selected ? selected.label : placeholder ?? ""}
        </span>
        <span
          className="ml-auto flex-none [color:var(--stackdiorama-muted)] [&>svg]:block"
          aria-hidden="true"
        >
          {chevronIcon ?? <ChevronDownIcon size={17} />}
        </span>
      </button>
      {open && !disabled ? (
        <span
          role="listbox"
          id={`${selectId}-listbox`}
          aria-label={label ?? ariaLabel ?? "Options"}
          className={`absolute left-0 top-[calc(100%+0.5rem)] z-40 block max-h-[20rem] overflow-y-auto w-full min-w-[min(14.375rem,100%)] max-w-[calc(100vw-2rem)] p-[0.375rem] [background:var(--stackdiorama-surface)] [border:1px_solid_var(--stackdiorama-border)] [border-radius:0.6875rem] [box-shadow:var(--stackdiorama-shadow-lg)] ${listClassName}`.trim()}
          style={{ borderRadius: radius }}
        >
          {items.map((option, index) => {
            const isSelected = option.value === currentValue;
            return (
              <button
                key={`${option.value}-${index}`}
                id={`${selectId}-option-${index}`}
                tabIndex={-1}
                type="button"
                role="option"
                aria-selected={isSelected}
                disabled={option.disabled}
                className={`flex items-center gap-[0.625rem] w-full [padding:0.625rem_0.6875rem] min-h-[2.625rem] border-0 [border-radius:0.4375rem] bg-transparent text-left text-[0.875rem] font-semibold [font-family:inherit] [color:var(--stackdiorama-text)] cursor-pointer hover:[background:var(--stackdiorama-surface-2)] disabled:opacity-40 disabled:cursor-not-allowed${index === activeIndex ? " [background:var(--stackdiorama-surface-2)]" : ""}${isSelected ? " [background:color-mix(in_srgb,var(--stackdiorama-coral)_7%,var(--stackdiorama-surface))] [color:var(--stackdiorama-coral-text)]" : ""}`}
                onMouseEnter={() => { if (!option.disabled) setActiveIndex(index); }}
                onClick={() => pick(option)}
              >
                <span
                  className="flex-none [color:var(--stackdiorama-muted)] [&>svg]:block"
                  aria-hidden="true"
                >
                  {option.icon ?? (isSelected ? <CheckIcon size={17} /> : <span className="block h-[1.0625rem] w-[1.0625rem]" />)}
                </span>
                <span className="truncate">{option.label}</span>
                {option.description ? (
                  <span className="ml-auto flex-none [color:var(--stackdiorama-muted)] font-medium">
                    {option.description}
                  </span>
                ) : null}
              </button>
            );
          })}
          {children}
        </span>
      ) : null}
      {name ? <input type="hidden" name={name} value={currentValue} disabled={disabled} /> : null}
    </span>
  );

  const field = variant === "custom" ? customField : nativeField;
  const note = error ? (
    <span
      className="m-0 [color:var(--stackdiorama-danger)] text-[0.75rem] font-medium"
      id={errorId}
      role="alert"
    >
      {error}
    </span>
  ) : hint ? (
    <span
      className="m-0 [color:var(--stackdiorama-muted)] text-[0.75rem] font-medium"
      id={hintId}
    >
      {hint}
    </span>
  ) : null;

  if (!label) {
    return note ? (
      <span className="grid gap-[0.375rem] [font-family:var(--stackdiorama-font)]">
        {field}
        {note}
      </span>
    ) : (
      field
    );
  }
  return (
    <span className="grid gap-[0.375rem] [font-family:var(--stackdiorama-font)]">
      <label
        id={`${selectId}-label`}
        className="text-[0.8125rem] font-bold [color:var(--stackdiorama-text)]"
        htmlFor={variant === "custom" ? undefined : selectId}
        onClick={variant === "custom" ? () => document.getElementById(selectId)?.focus() : undefined}
      >
        {label}
      </label>
      {field}
      {note}
    </span>
  );
}

export default Select;
