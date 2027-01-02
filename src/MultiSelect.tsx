import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, KeyboardEvent, ReactNode } from "react";
import { CheckIcon } from "./Icons/CheckIcon";
import { ChevronDownIcon } from "./Icons/ChevronDownIcon";
import { CloseIcon } from "./Icons/CloseIcon";
import { customStyle, optionalColor, safeBackground } from "./customize";

export interface MultiSelectOption {
  value: string;
  label: string;
  description?: string;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface MultiSelectProps {
  options: Array<string | MultiSelectOption>;
  value?: string[];
  defaultValue?: string[];
  onChange?: (values: string[], selected: MultiSelectOption[]) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  label?: string;
  hint?: string;
  error?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  id?: string;
  "aria-label"?: string;
  /** Maximum number of values that can be selected. */
  maxSelected?: number;
  clearable?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  emptyText?: string;
  children?: ReactNode;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  className?: string;
  listClassName?: string;
  style?: CSSProperties;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
}

function normalize(options: Array<string | MultiSelectOption>): MultiSelectOption[] {
  return options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option,
  );
}

/**
 * Select multiple values. Selected values show as removable chips,
 * options toggle in a dropdown list. Controlled with `value` +
 * `onChange`, or uncontrolled with `defaultValue`.
 */
export function MultiSelect({
  options, value, defaultValue = [], onChange, open, defaultOpen = false, onOpenChange,
  label, hint, error, placeholder = "Select options", disabled = false, required, name, id,
  maxSelected, clearable = true, searchable = true, searchPlaceholder = "Search options",
  emptyText = "No options", children, color, background, gradient, gradientFrom, gradientTo,
  radius, className = "", listClassName = "", style, attributes, ...rest
}: MultiSelectProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const listId = `${fieldId}-listbox`;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;

  const allOptions = useMemo(() => normalize(options), [options]);
  const [internalValue, setInternalValue] = useState<string[]>(defaultValue);
  const selectedValues = value ?? internalValue;
  const selectedOptions = selectedValues
    .map((item) => allOptions.find((option) => option.value === item))
    .filter((option): option is MultiSelectOption => Boolean(option));

  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = open ?? internalOpen;
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const visible = useMemo(() => {
    const text = query.trim().toLowerCase();
    if (!text) return allOptions;
    return allOptions.filter((option) =>
      `${option.label} ${option.description ?? ""}`.toLowerCase().includes(text),
    );
  }, [allOptions, query]);

  const setOpen = useCallback((next: boolean) => {
    if (disabled && next) return;
    if (next === isOpen) return;
    if (open === undefined) setInternalOpen(next);
    if (!next) {
      setQuery("");
      setActiveIndex(-1);
    }
    onOpenChange?.(next);
  }, [disabled, open, isOpen, onOpenChange]);

  useEffect(() => {
    if (!isOpen) return;
    if (searchable) searchRef.current?.focus();
    function onPointerDown(event: globalThis.MouseEvent | TouchEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [isOpen, searchable, setOpen]);

  useEffect(() => {
    // External close or disable bypasses setOpen, so reset the same
    // transient state here; a shrinking option list must not leave
    // aria-activedescendant pointing at a removed option.
    if (!isOpen || disabled) {
      setActiveIndex(-1);
      setQuery("");
    } else if (activeIndex >= visible.length) {
      setActiveIndex(-1);
    }
  }, [isOpen, disabled, activeIndex, visible.length]);

  useEffect(() => {
    if (activeIndex < 0) return;
    listRef.current
      ?.querySelector(`[data-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  function commit(next: string[]) {
    if (value === undefined) setInternalValue(next);
    onChange?.(
      next,
      next
        .map((item) => allOptions.find((option) => option.value === item))
        .filter((option): option is MultiSelectOption => Boolean(option)),
    );
  }

  function toggle(option: MultiSelectOption) {
    if (disabled || option.disabled) return;
    if (selectedValues.includes(option.value)) {
      commit(selectedValues.filter((item) => item !== option.value));
    } else {
      if (maxSelected !== undefined && selectedValues.length >= maxSelected) return;
      commit([...selectedValues, option.value]);
    }
  }

  function remove(item: string) {
    if (disabled) return;
    commit(selectedValues.filter((entry) => entry !== item));
  }

  function firstEnabled(from: number, step: 1 | -1) {
    for (let i = from; i >= 0 && i < visible.length; i += step) {
      if (!visible[i].disabled) return i;
    }
    return -1;
  }

  function moveActive(step: 1 | -1) {
    const start = activeIndex < 0
      ? (step === 1 ? 0 : visible.length - 1)
      : activeIndex + step;
    const next = firstEnabled(start, step);
    if (next >= 0) setActiveIndex(next);
    else if (visible.length > 0) setActiveIndex(firstEnabled(step === 1 ? 0 : visible.length - 1, step));
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    attributes?.onKeyDown?.(event);
    if (event.defaultPrevented || disabled) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!isOpen) {
        setOpen(true);
        setActiveIndex(firstEnabled(0, 1));
      } else {
        moveActive(1);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) {
        setOpen(true);
        setActiveIndex(firstEnabled(visible.length - 1, -1));
      } else {
        moveActive(-1);
      }
    } else if (event.key === "Home" && isOpen && event.target !== searchRef.current) {
      event.preventDefault();
      setActiveIndex(firstEnabled(0, 1));
    } else if (event.key === "End" && isOpen && event.target !== searchRef.current) {
      event.preventDefault();
      setActiveIndex(firstEnabled(visible.length - 1, -1));
    } else if (event.key === "Enter" && isOpen && event.target === searchRef.current && activeIndex < 0) {
      event.preventDefault();
      const first = visible.find((option) => !option.disabled && !(limitReached && !selectedValues.includes(option.value)));
      if (first) { toggle(first); setQuery(""); }
    } else if ((event.key === "Enter" || event.key === " ") && isOpen && activeIndex >= 0) {
      // Let the search field keep Space for typing, and let chip or
      // clear buttons keep their native Enter/Space activation.
      if (event.key === " " && event.target === searchRef.current) return;
      if (event.target !== triggerRef.current && event.target !== searchRef.current) return;
      event.preventDefault();
      const option = visible[activeIndex];
      if (option) { toggle(option); if (event.target === searchRef.current) setQuery(""); }
    } else if (event.key === "Enter" && isOpen && event.target === searchRef.current) {
      event.preventDefault();
    } else if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      setOpen(false);
      (searchable ? searchRef.current : triggerRef.current)?.focus();
    } else if (event.key === "Tab") {
      setOpen(false);
    }
  }

  const limitReached = maxSelected !== undefined && selectedValues.length >= maxSelected;
  const activeId = isOpen && activeIndex >= 0 ? `${fieldId}-option-${activeIndex}` : undefined;

  return (
    <div
      {...attributes}
      ref={rootRef}
      className={`stackdiorama-multi-select relative grid gap-[0.375rem] [font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] ${isOpen ? "stackdiorama-multi-select--open" : ""} ${attributes?.className ?? ""} ${className}`.trim()}
      data-open={isOpen || undefined}
      style={customStyle(
        { ["--stackdiorama-accent" as string]: safeBackground(color), ...attributes?.style },
        { background: safeBackground(background), gradient, gradientFrom, gradientTo, radius },
        style,
      )}
      onKeyDown={onKeyDown}
    >
      {label ? (
        <span className="font-semibold [color:var(--stackdiorama-text)]" id={`${fieldId}-label`}>
          {label}
        </span>
      ) : null}
      <div
        className={`stackdiorama-multi-select__box relative flex flex-wrap items-center gap-[0.4375rem] p-[0.5rem] [border:1.5px_solid_var(--stackdiorama-border-2)] [border-radius:0.5625rem] [background:var(--stackdiorama-surface)] [transition:border-color_.15s,box-shadow_.15s]${error ? " [border-color:var(--stackdiorama-danger)]" : ""}${disabled ? " opacity-50" : " cursor-text"}`}
        style={{ borderRadius: radius }}
        onClick={(event) => {
          if (disabled) return;
          if ((event.target as HTMLElement).closest("button")) return;
          if (!isOpen) setOpen(true);
          if (searchable) searchRef.current?.focus();
          else triggerRef.current?.focus();
        }}
      >
        {selectedOptions.map((option) => (
          <span
            key={option.value}
            className="stackdiorama-multi-select__chip inline-flex min-h-[2.125rem] items-center gap-[0.375rem] [padding:0.375rem_0.5rem_0.375rem_0.8125rem] [border:1px_solid_var(--stackdiorama-border)] [border-radius:62.4375rem] [background:var(--stackdiorama-surface-2)] [color:var(--stackdiorama-text)] text-[0.8125rem] font-bold"
          >
            {option.label}
            <button
              type="button"
              disabled={disabled}
              aria-label={`Remove ${option.label}`}
              className="flex h-[1.25rem] w-[1.25rem] min-h-[1.25rem] flex-none items-center justify-center rounded-full border-0 [background:var(--stackdiorama-border)] p-0 [color:var(--stackdiorama-muted)] cursor-pointer hover:[background:var(--stackdiorama-coral)] hover:text-white disabled:cursor-not-allowed"
              onClick={() => remove(option.value)}
            >
              <CloseIcon size={11} />
            </button>
          </span>
        ))}
        {searchable ? (
          <input
            ref={searchRef}
            id={fieldId}
            type="text"
            value={query}
            disabled={disabled}
            placeholder={selectedOptions.length === 0 ? placeholder : searchPlaceholder}
            aria-label={label ? undefined : rest["aria-label"] ?? placeholder}
            aria-labelledby={label ? `${fieldId}-label` : undefined}
            aria-haspopup="listbox"
            aria-expanded={isOpen && !disabled}
            aria-controls={listId}
            aria-activedescendant={activeId}
            aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
            aria-invalid={error ? true : undefined}
            aria-required={required || undefined}
            autoComplete="off"
            className="stackdiorama-multi-select__search h-[2.125rem] min-w-[7.5rem] flex-1 border-0 bg-transparent p-0 text-[0.875rem] max-[45rem]:text-[1rem] [font:inherit] [color:var(--stackdiorama-text)] outline-none placeholder:[color:var(--stackdiorama-faint)] disabled:cursor-not-allowed"
            onFocus={() => { if (!disabled) setOpen(true); }}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(-1);
              if (!isOpen) setOpen(true);
            }}
            onKeyDown={(event) => {
              if (event.key === "Backspace" && query === "" && selectedValues.length > 0) {
                remove(selectedValues[selectedValues.length - 1]);
              }
            }}
          />
        ) : (
          <button
            ref={triggerRef}
            id={fieldId}
            type="button"
            disabled={disabled}
            aria-haspopup="listbox"
            aria-expanded={isOpen && !disabled}
            aria-controls={listId}
            aria-activedescendant={activeId}
            aria-labelledby={label ? `${fieldId}-label` : undefined}
            aria-label={label ? undefined : rest["aria-label"] ?? placeholder}
            aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
            aria-invalid={error ? true : undefined}
            aria-required={required || undefined}
            className="stackdiorama-multi-select__trigger min-h-[2.125rem] min-w-[7.5rem] flex-1 border-0 bg-transparent p-0 text-left [font:inherit] cursor-pointer disabled:cursor-not-allowed"
            onClick={() => setOpen(!isOpen)}
          >
            {selectedOptions.length === 0 ? (
              <span className="[color:var(--stackdiorama-faint)]">{placeholder}</span>
            ) : (
              <span className="text-[0.8125rem] [color:var(--stackdiorama-muted)]">
                {selectedOptions.length} selected
              </span>
            )}
          </button>
        )}
        {clearable && selectedValues.length > 0 && !disabled ? (
          <button
            type="button"
            aria-label="Clear all selections"
            className="flex-none border-0 bg-transparent p-0 text-inherit cursor-pointer"
            onClick={() => commit([])}
          >
            <CloseIcon size={16} />
          </button>
        ) : null}
        <button
          type="button"
          tabIndex={-1}
          aria-label="Toggle options"
          disabled={disabled}
          className="flex-none border-0 bg-transparent p-0 text-inherit cursor-pointer disabled:cursor-not-allowed"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            setOpen(!isOpen);
            (searchable ? searchRef.current : triggerRef.current)?.focus();
          }}
        >
          <ChevronDownIcon size={16} />
        </button>
        {isOpen && !disabled ? (
          <div
            className={`absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 max-w-[calc(100vw-2rem)] p-[0.375rem] [border:1px_solid_var(--stackdiorama-border)] [border-radius:0.6875rem] [background:var(--stackdiorama-surface)] [box-shadow:var(--stackdiorama-shadow-lg)] ${listClassName}`.trim()}
            style={{ borderRadius: radius }}
          >
            <ul
              ref={listRef}
              id={listId}
              role="listbox"
              aria-multiselectable="true"
              aria-label={label ?? rest["aria-label"] ?? "Options"}
              className="m-0 max-h-[17.5rem] list-none overflow-auto p-0"
            >
              {visible.length === 0 ? (
                <li role="presentation" className="[padding:var(--stackdiorama-space-2)_var(--stackdiorama-space-3)] [color:var(--stackdiorama-muted)]">
                  {emptyText}
                </li>
              ) : visible.map((option, index) => {
                const selected = selectedValues.includes(option.value);
                const active = index === activeIndex;
                const blocked = option.disabled || (!selected && limitReached);
                return (
                  <li
                    key={option.value}
                    id={`${fieldId}-option-${index}`}
                    data-index={index}
                    role="option"
                    aria-selected={selected}
                    aria-disabled={blocked || undefined}
                    className={[
                      "stackdiorama-multi-select__option flex items-center [gap:var(--stackdiorama-space-2)] [padding:var(--stackdiorama-space-2)_var(--stackdiorama-space-3)] [border-radius:var(--stackdiorama-radius-sm)]",
                      blocked ? "cursor-not-allowed opacity-50" : "cursor-pointer",
                      active ? "[background:var(--stackdiorama-surface-2)]" : "",
                      selected ? "is-selected" : "",
                    ].filter(Boolean).join(" ")}
                    onMouseEnter={() => { if (!blocked) setActiveIndex(index); }}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => toggle(option)}
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-[1.125rem] w-[1.125rem] flex-none items-center justify-center [border:1px_solid_var(--stackdiorama-border)] [border-radius:0.25rem] text-white"
                      style={selected ? { background: safeBackground(color ?? "var(--stackdiorama-coral)"), borderColor: optionalColor(color ?? "var(--stackdiorama-coral)") } : undefined}
                    >
                      {selected ? <CheckIcon size={13} /> : null}
                    </span>
                    {option.icon ? <span className="flex-none" aria-hidden="true">{option.icon}</span> : null}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate">{option.label}</span>
                      {option.description ? (
                        <span className="block truncate text-[0.8125rem] [color:var(--stackdiorama-muted)]">
                          {option.description}
                        </span>
                      ) : null}
                    </span>
                  </li>
                );
              })}
            </ul>
            {limitReached ? (
              <p className="m-0 [padding:var(--stackdiorama-space-2)_var(--stackdiorama-space-3)_0] text-[0.8125rem] [color:var(--stackdiorama-muted)]" role="status">
                Maximum of {maxSelected} selected
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
      {name ? selectedValues.map((item) => (
        <input key={item} type="hidden" name={name} value={item} disabled={disabled} />
      )) : null}
      {hint && !error ? (
        <p className="m-0 text-[0.8125rem] [color:var(--stackdiorama-muted)]" id={hintId}>{hint}</p>
      ) : null}
      {error ? (
        <p className="m-0 text-[0.8125rem] [color:var(--stackdiorama-danger)]" id={errorId} role="alert">{error}</p>
      ) : null}
      {children}
    </div>
  );
}

export default MultiSelect;
