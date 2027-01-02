import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import type { CSSProperties, FocusEvent, HTMLAttributes, KeyboardEvent, MouseEvent as ReactMouseEvent, ReactNode } from "react";
import { ChevronDownIcon } from "./Icons/ChevronDownIcon";
import { CloseIcon } from "./Icons/CloseIcon";
import { SearchIcon } from "./Icons/SearchIcon";

import { customStyle, safeBackground, safeGradient } from "./customize";

export interface ComboboxOption {
  value: string;
  label: string;
  disabled?: boolean;
  icon?: ReactNode;
  description?: string;
}

export type ComboboxVariant = "outline" | "filled" | "ghost";
export type ComboboxSize = "sm" | "md" | "lg";

export interface ComboboxProps {
  options: ComboboxOption[];
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null, option: ComboboxOption | null) => void;
  /** Fires on every keystroke with the raw input text. */
  onInputChange?: (text: string) => void;
  /** Fires debounced by `debounceMs` while typing, for async option loading. */
  onSearch?: (text: string) => void;
  /** Fires when a listed option is chosen, in addition to onChange. A custom value committed with allowCustomValue fires onChange only. */
  onSelect?: (option: ComboboxOption) => void;
  /** Fires when the options list opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** Fires when the clear button clears the selection, in addition to onChange. */
  onClear?: () => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
  onFocus?: (event: FocusEvent<HTMLInputElement>) => void;
  /** Fires when focus leaves the whole component, not between its controls. */
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
  /** Runs before the built-in keys; call `preventDefault()` to take over. */
  onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
  /** Fires for clicks anywhere in the component, after `attributes.onClick`. */
  onClick?: (event: ReactMouseEvent<HTMLElement>) => void;
  label?: ReactNode;
  hint?: ReactNode;
  /** Space name for hint. */
  helper?: ReactNode;
  error?: ReactNode;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  autoFocus?: boolean;
  name?: string;
  id?: string;
  "aria-label"?: string;
  variant?: ComboboxVariant;
  size?: ComboboxSize;
  /** Accent color: focus ring and the active option background. */
  color?: string;
  /** Corner radius. Numbers are converted to rem. */
  radius?: number | string;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  className?: string;
  style?: CSSProperties;
  listClassName?: string;
  /** Delay before typed text filters the list. */
  debounceMs?: number;
  emptyText?: string;
  loading?: boolean;
  loadingText?: string;
  clearable?: boolean;
  /** Commit typed text with Enter even when no option matches. */
  allowCustomValue?: boolean;
  icon?: ReactNode;
  clearIcon?: ReactNode;
  chevronIcon?: ReactNode;
  filter?: (option: ComboboxOption, query: string) => boolean;
  renderOption?: (
    option: ComboboxOption,
    state: { active: boolean; selected: boolean },
  ) => ReactNode;
  /** Field background, used while the gradient is disabled. */
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  gradientAngle?: number;
}

const variantClasses: Record<ComboboxVariant, string> = {
  outline: "[border:0.09375rem_solid_var(--stackdiorama-border-2)] [background:var(--stackdiorama-surface)]",
  filled: "[border:0.09375rem_solid_transparent] [background:var(--stackdiorama-surface-2)]",
  ghost: "[border:0.09375rem_solid_transparent] [background:transparent]",
};

const sizeClasses: Record<ComboboxSize, string> = {
  sm: "h-[2.375rem] [padding:0_0.75rem] text-[0.84375rem]",
  md: "h-[2.875rem] [padding:0_0.875rem] text-[0.90625rem]",
  lg: "h-[3.25rem] [padding:0_1rem] text-[1rem]",
};

const optionSizeClasses: Record<ComboboxSize, string> = {
  sm: "p-[0.5rem] min-h-[2.25rem] text-[0.8125rem]",
  md: "p-[0.625rem] min-h-[2.625rem] text-[0.875rem]",
  lg: "p-[0.75rem] min-h-[3rem] text-[0.9375rem]",
};

const iconSizes: Record<ComboboxSize, string> = {
  sm: "1rem",
  md: "1.125rem",
  lg: "1.25rem",
};

function defaultFilter(option: ComboboxOption, query: string) {
  const haystack = `${option.label} ${option.description ?? ""}`.toLowerCase();
  return haystack.includes(query.trim().toLowerCase());
}

/**
 * Searchable select with debounced filtering and full keyboard support:
 * ArrowUp/ArrowDown move, Enter selects, Escape closes, Home/End jump.
 * Colors come from the stackdiorama tokens, so dark mode follows
 * prefers-color-scheme unless the app sets an explicit theme.
 */
export function Combobox({
  options, value, defaultValue = null, onChange, onInputChange, onSearch, onSelect, onOpenChange, onClear,
  open: openProp, defaultOpen = false, onOpen, onClose, onFocus, onBlur, onKeyDown: onKeyDownProp, onClick,
  label, hint, helper, error, placeholder = "Select or search", disabled = false,
  required, autoFocus, name, id, variant = "outline", size = "md", color, radius, className = "", style, listClassName = "",
  debounceMs = 70, emptyText = "No results", loading = false,
  loadingText = "Loading...", clearable = false, allowCustomValue = false,
  icon, clearIcon, chevronIcon, filter = defaultFilter, renderOption,
  children, attributes, background, gradient, gradientFrom, gradientVia, gradientTo, gradientAngle = 135, ...rest
}: ComboboxProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const listId = `${inputId}-listbox`;
  const hintText = hint ?? helper;
  const hintId = hintText ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const radiusValue = typeof radius === "number" ? `${radius / 16}rem` : radius;
  const gradientBackground = gradient
    ? safeGradient(`linear-gradient(${gradientAngle}deg, ${gradientFrom ?? "var(--stackdiorama-coral, #ff5a5f)"}${gradientVia ? `, ${gradientVia}` : ""}, ${gradientTo ?? "var(--stackdiorama-orange, #ff8a47)"})`)
    : undefined;

  const [internalValue, setInternalValue] = useState<string | null>(defaultValue);
  const selectedValue = value !== undefined ? value : internalValue;
  const selectedOption = options.find((option) => option.value === selectedValue) ?? null;
  const committedText = selectedOption?.label ?? (allowCustomValue ? selectedValue ?? "" : "");

  const [text, setText] = useState(
    () => options.find((option) => option.value === (value ?? defaultValue))?.label
      ?? (allowCustomValue ? value ?? defaultValue ?? "" : ""),
  );
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const open = openProp ?? internalOpen;
  const [activeIndex, setActiveIndex] = useState(-1);

  const updateOpen = useCallback((next: boolean) => {
    if (next === open || (next && disabled)) return;
    if (openProp === undefined) setInternalOpen(next);
    onOpenChange?.(next);
    if (next) onOpen?.();
    else onClose?.();
  }, [open, openProp, disabled, onOpenChange, onOpen, onClose]);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const searchTimerRef = useRef<number | undefined>(undefined);
  // Focusing after select/clear/chevron must not reopen the list.
  const suppressFocusOpenRef = useRef(false);

  const onSearchRef = useRef(onSearch);
  onSearchRef.current = onSearch;
  const searchGenerationRef = useRef(0);
  const scheduleSearch = useCallback((nextText: string) => {
    window.clearTimeout(searchTimerRef.current);
    const generation = ++searchGenerationRef.current;
    if (!onSearchRef.current) return;
    searchTimerRef.current = window.setTimeout(() => {
      if (searchGenerationRef.current !== generation) return;
      onSearchRef.current?.(nextText);
    }, debounceMs);
  }, [debounceMs]);

  useEffect(() => () => window.clearTimeout(searchTimerRef.current), []);

  function focusInput() {
    suppressFocusOpenRef.current = true;
    inputRef.current?.focus();
    suppressFocusOpenRef.current = false;
  }

  const query = selectedOption && text === selectedOption.label ? "" : text;
  const [debouncedQuery, setDebouncedQuery] = useState(query);
  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(query), debounceMs);
    return () => window.clearTimeout(timer);
  }, [query, debounceMs]);

  const filtered = useMemo(
    () => (debouncedQuery ? options.filter((option) => filter(option, debouncedQuery)) : options),
    [options, debouncedQuery, filter],
  );

  // Keep the text in sync when the value changes from outside, and when the
  // selected option only arrives later (async options) or is relabelled,
  // without overwriting text the user is typing.
  const lastValueRef = useRef(selectedValue);
  const lastLabelRef = useRef(selectedOption?.label);
  useEffect(() => {
    const labelText = selectedOption?.label;
    if (lastValueRef.current !== selectedValue) {
      lastValueRef.current = selectedValue;
      lastLabelRef.current = labelText;
      setText(committedText);
      return;
    }
    if (labelText !== lastLabelRef.current) {
      const previousLabel = lastLabelRef.current;
      lastLabelRef.current = labelText;
      if (labelText && (text === "" || text === previousLabel || text === selectedValue)) {
        setText(labelText);
      }
    }
  }, [selectedValue, selectedOption, committedText, text]);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        updateOpen(false);
        setText(committedText);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open, committedText, updateOpen]);

  // Close once when disabled; a controlled parent that keeps `open` true
  // must not get onClose spammed on every render.
  const disabledCloseRef = useRef(false);
  useEffect(() => {
    if (!disabled) {
      disabledCloseRef.current = false;
      return;
    }
    if (open && !disabledCloseRef.current) {
      disabledCloseRef.current = true;
      updateOpen(false);
    }
  }, [disabled, open, updateOpen]);

  // The active option must not point past a list that shrank under it.
  useEffect(() => {
    if (activeIndex >= filtered.length || (activeIndex >= 0 && filtered[activeIndex]?.disabled)) {
      setActiveIndex(-1);
    }
  }, [filtered, activeIndex]);

  useEffect(() => {
    if (activeIndex < 0) return;
    listRef.current
      ?.querySelector(`[data-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  function firstEnabled(from: number, step: 1 | -1) {
    for (let i = from; i >= 0 && i < filtered.length; i += step) {
      if (!filtered[i].disabled) return i;
    }
    return -1;
  }

  function moveActive(step: 1 | -1) {
    if (!filtered.length) return;
    const start = activeIndex < 0
      ? (step === 1 ? 0 : filtered.length - 1)
      : (activeIndex + step + filtered.length) % filtered.length;
    let next = firstEnabled(start, step);
    if (next < 0) next = firstEnabled(step === 1 ? 0 : filtered.length - 1, step);
    if (next >= 0) setActiveIndex(next);
  }

  function select(option: ComboboxOption) {
    if (option.disabled) return;
    lastValueRef.current = option.value;
    lastLabelRef.current = option.label;
    if (value === undefined) setInternalValue(option.value);
    setText(option.label);
    setActiveIndex(-1);
    window.clearTimeout(searchTimerRef.current);
    onInputChange?.(option.label);
    onChange?.(option.value, option);
    onSelect?.(option);
    updateOpen(false);
    focusInput();
  }

  function clear() {
    lastValueRef.current = null;
    lastLabelRef.current = undefined;
    if (value === undefined) setInternalValue(null);
    setText("");
    setActiveIndex(-1);
    window.clearTimeout(searchTimerRef.current);
    onInputChange?.("");
    onSearch?.("");
    onChange?.(null, null);
    onClear?.();
    focusInput();
  }

  function commitCustom() {
    const custom = text.trim();
    if (!custom) return;
    lastValueRef.current = custom;
    lastLabelRef.current = undefined;
    if (value === undefined) setInternalValue(custom);
    setText(custom);
    window.clearTimeout(searchTimerRef.current);
    if (custom !== text) onInputChange?.(custom);
    onChange?.(custom, null);
    updateOpen(false);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    onKeyDownProp?.(event);
    if (event.defaultPrevented) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!open) {
        updateOpen(true);
        setActiveIndex(firstEnabled(0, 1));
      } else {
        moveActive(1);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        updateOpen(true);
        setActiveIndex(firstEnabled(filtered.length - 1, -1));
      } else {
        moveActive(-1);
      }
    } else if (event.key === "Home" && open) {
      event.preventDefault();
      setActiveIndex(firstEnabled(0, 1));
    } else if (event.key === "End" && open) {
      event.preventDefault();
      setActiveIndex(firstEnabled(filtered.length - 1, -1));
    } else if (event.key === "Enter" && open) {
      event.preventDefault();
      // Filter with the current text, not the debounced query, so a
      // fast typist pressing Enter never selects a stale option.
      const immediate = query ? options.filter((option) => filter(option, query)) : options;
      const option = immediate[activeIndex] ?? immediate.find((entry) => !entry.disabled);
      if (option && (activeIndex >= 0 || immediate.length === 1)) select(option);
      else if (allowCustomValue) commitCustom();
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      updateOpen(false);
      setText(committedText);
    } else if (event.key === "Tab") {
      updateOpen(false);
    }
  }

  const activeId = open && activeIndex >= 0 ? `${inputId}-option-${activeIndex}` : undefined;

  return (
    <div
      {...attributes}
      ref={rootRef}
      className={`stackdiorama-combobox stackdiorama-combobox--${variant} stackdiorama-combobox--${size} relative grid gap-[0.375rem] [font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] ${open ? "stackdiorama-combobox--open" : ""} ${attributes?.className ?? ""} ${className}`.trim()}
      data-open={open || undefined}
      data-variant={variant}
      data-size={size}
      style={{ ...(color ? { ["--stackdiorama-accent" as string]: safeBackground(color) } : null), ...attributes?.style, ...style }}
      onClick={(event) => {
        attributes?.onClick?.(event);
        onClick?.(event);
      }}
      onBlur={(event) => {
        attributes?.onBlur?.(event);
        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
          updateOpen(false);
          setText(committedText);
          onBlur?.(event as FocusEvent<HTMLInputElement>);
        }
      }}
    >
      {label ? <label className="stackdiorama-combobox__label text-[0.8125rem] font-bold [color:var(--stackdiorama-text)]" htmlFor={inputId}>{label}</label> : null}
      <div className={`stackdiorama-combobox__field relative flex items-center gap-[0.625rem] ${sizeClasses[size]} [border-radius:0.5625rem] [transition:border-color_.15s,box-shadow_.15s] focus-within:[border-color:var(--stackdiorama-accent,var(--stackdiorama-orange))] focus-within:[box-shadow:0_0_0_0.1875rem_color-mix(in_srgb,var(--stackdiorama-accent,var(--stackdiorama-orange))_22%,transparent)] ${variantClasses[variant]}${error ? " [border-color:var(--stackdiorama-danger)] focus-within:[border-color:var(--stackdiorama-danger)] focus-within:[box-shadow:0_0_0_0.1875rem_color-mix(in_srgb,var(--stackdiorama-danger)_16%,transparent)]" : ""}${disabled ? " [background:var(--stackdiorama-surface-2)] [color:var(--stackdiorama-faint)] cursor-not-allowed" : ""}`} style={customStyle(undefined, { background: safeBackground(gradientBackground ?? background), gradient: false, radius: radiusValue })}>
        {icon !== null ? <span className="stackdiorama-combobox__icon flex-none [color:var(--stackdiorama-faint)] [&>svg]:block" aria-hidden="true">{icon ?? <SearchIcon size={iconSizes[size]} />}</span> : null}
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open && !disabled}
          aria-controls={listId}
          aria-activedescendant={activeId}
          aria-autocomplete="list"
          aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
          aria-invalid={error ? true : undefined}
          aria-label={label ? undefined : rest["aria-label"]}
          className="stackdiorama-combobox__input min-w-0 flex-1 h-full border-0 bg-transparent p-0 [font-size:inherit] max-[45rem]:text-[1rem] [font-family:inherit] [color:var(--stackdiorama-text)] placeholder:[color:var(--stackdiorama-faint)] outline-none disabled:cursor-not-allowed"
          style={{ width: "100%", boxSizing: "border-box" }}
          value={text}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          autoFocus={autoFocus}
          autoComplete="off"
          onChange={(event) => {
            setText(event.target.value);
            if ((event.nativeEvent as InputEvent).isComposing) return;
            updateOpen(true);
            setActiveIndex(-1);
            onInputChange?.(event.target.value);
            scheduleSearch(event.target.value);
          }}
          onFocus={(event) => {
            onFocus?.(event);
            if (!disabled && !suppressFocusOpenRef.current) updateOpen(true);
          }}
          onClick={() => { if (!disabled) updateOpen(true); }}
          onKeyDown={onKeyDown}
          onCompositionEnd={(event) => {
            setText(event.currentTarget.value);
            updateOpen(true);
            onInputChange?.(event.currentTarget.value);
            scheduleSearch(event.currentTarget.value);
          }}
        />
        {clearable && (text || selectedValue) && !disabled ? (
          <button
            type="button"
            className="stackdiorama-combobox__clear flex-none border-0 bg-transparent p-0 text-inherit cursor-pointer"
            aria-label="Clear selection"
            tabIndex={-1}
            onMouseDown={(event) => event.preventDefault()}
            onClick={clear}
          >
            {clearIcon ?? <CloseIcon size={size === "lg" ? "1.125rem" : size === "sm" ? "0.875rem" : "1rem"} />}
          </button>
        ) : null}
        {chevronIcon !== null ? (
        <button
          type="button"
          className={`stackdiorama-combobox__chevron flex-none border-0 bg-transparent p-0 [color:var(--stackdiorama-faint)] cursor-pointer [&>svg]:block [&>svg]:[transition:transform_.15s]${open ? " [&>svg]:rotate-180" : ""}`}
          aria-label={open ? "Close options" : "Open options"}
          aria-haspopup="listbox"
          aria-expanded={open && !disabled}
          aria-controls={listId}
          tabIndex={-1}
          disabled={disabled}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => { updateOpen(!open); focusInput(); }}
        >
          {chevronIcon ?? <ChevronDownIcon size={iconSizes[size]} />}
        </button>
        ) : null}
        {open && !disabled ? (
          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-label={(typeof label === "string" ? label : undefined) ?? rest["aria-label"] ?? "Options"}
            className={`stackdiorama-combobox__list absolute left-0 right-0 top-[calc(100%+0.375rem)] z-40 m-0 max-h-[15rem] list-none overflow-y-auto p-[0.375rem] [border:0.0625rem_solid_var(--stackdiorama-border)] [border-radius:0.6875rem] [background:var(--stackdiorama-surface)] [box-shadow:var(--stackdiorama-shadow-lg)] ${listClassName}`.trim()}
            style={{ borderRadius: radiusValue }}
          >
            {loading ? (
              <li className="stackdiorama-combobox__status p-[0.75rem] [color:var(--stackdiorama-muted)] text-[0.84375rem]" aria-live="polite">
                {loadingText}
              </li>
            ) : filtered.length === 0 ? (
              <li className="stackdiorama-combobox__status p-[0.75rem] [color:var(--stackdiorama-muted)] text-[0.84375rem]" aria-live="polite">{emptyText}</li>
            ) : filtered.map((option, index) => {
              const active = index === activeIndex;
              const selected = option.value === selectedValue;
              return (
                <li
                  key={option.value}
                  id={`${inputId}-option-${index}`}
                  data-index={index}
                  role="option"
                  aria-selected={selected}
                  aria-disabled={option.disabled || undefined}
                  className={[
                    `stackdiorama-combobox__option flex items-center gap-[0.625rem] w-full ${optionSizeClasses[size]} border-0 [border-radius:0.5rem] bg-transparent font-semibold [color:var(--stackdiorama-text)] text-left cursor-pointer hover:[background:var(--stackdiorama-surface-2)]`,
                    active ? "stackdiorama-combobox__option--active is-active [background:var(--stackdiorama-surface-2)]" : "",
                    selected ? "stackdiorama-combobox__option--selected is-selected [background:color-mix(in_srgb,var(--stackdiorama-accent,var(--stackdiorama-orange))_12%,transparent)]" : "",
                    option.disabled ? "stackdiorama-combobox__option--disabled is-disabled opacity-40 cursor-not-allowed" : "",
                  ].filter(Boolean).join(" ")}
                  style={active && color ? { background: safeBackground(color), color: "#fff" } : undefined}
                  onMouseEnter={() => { if (!option.disabled) setActiveIndex(index); }}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => select(option)}
                >
                  {renderOption ? renderOption(option, { active, selected }) : (
                    <>
                      {option.icon ? (
                        <span className="stackdiorama-combobox__option-icon" aria-hidden="true">{option.icon}</span>
                      ) : null}
                      <span className="stackdiorama-combobox__option-text flex items-center gap-[0.625rem] flex-1 min-w-0">
                        <span className="stackdiorama-combobox__option-label truncate">{option.label}</span>
                        {option.description ? (
                          <span className={`stackdiorama-combobox__option-description ml-auto flex-none font-medium ${active && color ? "[color:inherit]" : "[color:var(--stackdiorama-muted)]"}`}>{option.description}</span>
                        ) : null}
                      </span>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>
      {name ? <input type="hidden" name={name} value={selectedValue ?? ""} disabled={disabled} /> : null}
      {hintText && !error ? <p className="stackdiorama-combobox__hint m-0 [color:var(--stackdiorama-muted)] text-[0.75rem] font-medium" id={hintId}>{hintText}</p> : null}
      {error ? <p className="stackdiorama-combobox__error m-0 [color:var(--stackdiorama-danger)] text-[0.75rem] font-medium" id={errorId} role="alert">{error}</p> : null}
      {children}
    </div>
  );
}

/** Space name for Combobox. */
export const Autocomplete = Combobox;
export type AutocompleteProps = ComboboxProps;

export default Combobox;
