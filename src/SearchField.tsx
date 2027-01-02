import { useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, FocusEvent, HTMLAttributes, KeyboardEvent, ReactNode } from "react";
import { CloseIcon } from "./Icons/CloseIcon";
import { SearchIcon } from "./Icons/SearchIcon";

import { customStyle, optionalColor, safeBackground, safeGradient } from "./customize";

export interface SearchFieldProps {
  value?: string;
  defaultValue?: string;
  /** Fires on every keystroke. */
  onChange?: (value: string) => void;
  /** Fires debounced, and immediately on Enter. */
  onSearch?: (value: string) => void;
  onClear?: () => void;
  onSubmit?: (value: string) => void;
  onFocus?: (event: FocusEvent<HTMLInputElement>) => void;
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
  /** Runs before the built-in Enter/Escape handling; call preventDefault to replace it. */
  onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
  label?: ReactNode;
  hint?: ReactNode;
  /** Space name for hint. */
  helper?: ReactNode;
  error?: ReactNode;
  /** Success message, or true for the success border only. */
  success?: ReactNode;
  placeholder?: string;
  disabled?: boolean;
  name?: string;
  id?: string;
  "aria-label"?: string;
  autoFocus?: boolean;
  color?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  /**
   * Delay in milliseconds before onSearch fires after typing stops.
   * Each keystroke cancels the pending search, so only the latest
   * text is searched. Defaults to 300. onChange still fires on
   * every keystroke.
   */
  debounceMs?: number;
  clearable?: boolean;
  /** Shows a spinner. Never disables the input or steals focus. */
  loading?: boolean;
  /**
   * Key used with Ctrl (or Cmd on macOS) to focus the field, for
   * example "k" for Ctrl+K. Set to false to disable the shortcut.
   */
  shortcutKey?: string | false;
  /** Custom shortcut hint text. Defaults to "Ctrl K" / "Cmd K". */
  shortcutLabel?: string;
  showShortcut?: boolean;
  icon?: ReactNode;
  clearIcon?: ReactNode;
  trailing?: ReactNode;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  gradientVia?: string;
  gradientAngle?: number;
}

/**
 * Search input with debounced onSearch, a clear button, Escape to
 * clear, Enter to search now, and an optional Ctrl/Cmd+K shortcut.
 */
export function SearchField({
  value, defaultValue = "", onChange, onSearch, onClear, onSubmit, onFocus, onBlur, onKeyDown: onKeyDownProp,
  label, hint, helper, error, success, placeholder = "Search", disabled = false, name, id,
  autoFocus, color, radius, className = "", style, debounceMs = 300,
  clearable = true, loading = false, shortcutKey = "k", shortcutLabel,
  showShortcut = true, icon, clearIcon, trailing, children, attributes, background, gradient, gradientFrom, gradientVia, gradientTo, gradientAngle = 135, ...rest
}: SearchFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintText = hint ?? helper;
  const hintId = hintText ? `${inputId}-hint` : undefined;
  const successId = success && success !== true ? `${inputId}-success` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  const [internalValue, setInternalValue] = useState(defaultValue);
  const text = value !== undefined ? value : internalValue;
  const inputRef = useRef<HTMLInputElement>(null);
  const suffixRef = useRef<HTMLSpanElement>(null);
  const [suffixWidth, setSuffixWidth] = useState(() =>
    (value ?? defaultValue) && clearable && !loading ? 36 : showShortcut && shortcutKey && !disabled ? 54 : 0,
  );
  const lastSearchedRef = useRef<string | null>(null);
  const mountedRef = useRef(false);
  const generationRef = useRef(0);
  // True while an IME composition is in progress. The debounced
  // search waits for compositionend so it never fires half-typed
  // text, and typing itself never blurs the field.
  const [composing, setComposing] = useState(false);
  // Set when disabling the field is what blurred it, so focus and
  // the caret can come back when it is enabled again instead of
  // leaving the user unfocused after a loading state.
  const restoreFocusRef = useRef<{ start: number | null; end: number | null } | null>(null);
  const clearFocusedRef = useRef(false);
  // Always call the latest onSearch, even if the parent swaps the
  // callback while a debounced search is still pending.
  const onSearchRef = useRef(onSearch);
  onSearchRef.current = onSearch;
  const normalizedShortcutKey = shortcutKey ? shortcutKey.toLowerCase() : false;

  const [isMac] = useState(
    () => typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform),
  );
  const shortcutText = shortcutLabel
    ?? (normalizedShortcutKey ? `${isMac ? "Cmd" : "Ctrl"} ${normalizedShortcutKey.toUpperCase()}` : undefined);

  // Debounced search. Skips the initial value so mounting stays
  // quiet. Every keystroke, clear, Enter, Escape, disable, and
  // unmount cancels the pending timer through the generation
  // counter, so a stale search can never fire after a newer one.
  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      lastSearchedRef.current = text;
      return;
    }
    if (disabled || composing || lastSearchedRef.current === text) return;
    const generation = ++generationRef.current;
    const delay = Number.isFinite(debounceMs) ? Math.max(0, debounceMs) : 300;
    const timer = window.setTimeout(() => {
      if (generationRef.current !== generation) return;
      if (lastSearchedRef.current === text) return;
      lastSearchedRef.current = text;
      onSearchRef.current?.(text);
    }, delay);
    return () => {
      generationRef.current += 1;
      window.clearTimeout(timer);
    };
  }, [text, debounceMs, disabled, composing]);

  // Give focus back after a disabled spell that blurred the field
  // (for example a parent disabling it while loading), restoring
  // the caret where typing left off. If the user has since moved
  // focus to another control, leave their focus alone.
  useEffect(() => {
    if (disabled || !restoreFocusRef.current) return;
    const restore = restoreFocusRef.current;
    restoreFocusRef.current = null;
    const input = inputRef.current;
    if (!input) return;
    const active = document.activeElement;
    if (active && active !== document.body && active !== input) return;
    input.focus();
    if (restore.start !== null && restore.end !== null) {
      try {
        input.setSelectionRange(restore.start, restore.end);
      } catch {
        // Some input types reject selection ranges; focus is enough.
      }
    }
  }, [disabled]);

  // The clear button unmounts while loading, when the text is
  // cleared from outside, or when the field is disabled. If it
  // held keyboard focus, hand focus to the input instead of
  // dropping it to the page body.
  const clearVisible = !loading && clearable && Boolean(text) && !disabled;
  useEffect(() => {
    if (clearVisible || !clearFocusedRef.current) return;
    clearFocusedRef.current = false;
    if (disabled) {
      restoreFocusRef.current = { start: null, end: null };
    } else {
      inputRef.current?.focus();
    }
  }, [clearVisible, disabled]);

  // Reserve exactly the suffix width (clear button, shortcut hint,
  // spinner, trailing node) so typed text never slides underneath it.
  useEffect(() => {
    const node = suffixRef.current;
    if (!node) {
      setSuffixWidth(0);
      return;
    }
    const measure = () =>
      setSuffixWidth((current) => (current === node.offsetWidth ? current : node.offsetWidth));
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [loading, trailing, clearable, disabled, showShortcut, shortcutText, Boolean(text)]);

  useEffect(() => {
    if (!normalizedShortcutKey || disabled) return;
    function onKeyDown(event: globalThis.KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === normalizedShortcutKey) {
        event.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [normalizedShortcutKey, disabled]);

  function update(next: string) {
    if (value === undefined) setInternalValue(next);
    onChange?.(next);
  }

  function clear() {
    // Invalidate any pending debounced search so it cannot fire with
    // the pre-clear text after the immediate empty search below. This
    // matters for controlled fields whose parent keeps the old value,
    // where no re-render would cancel the timer.
    generationRef.current += 1;
    update("");
    lastSearchedRef.current = "";
    onClear?.();
    onSearchRef.current?.("");
    inputRef.current?.focus();
  }

  function searchNow() {
    // Same invalidation: Enter must not be followed by a duplicate
    // debounced onSearch for the same text.
    generationRef.current += 1;
    lastSearchedRef.current = text;
    onSearchRef.current?.(text);
    onSubmit?.(text);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    onKeyDownProp?.(event);
    if (event.defaultPrevented || event.nativeEvent.isComposing) return;
    if (event.key === "Enter") {
      event.preventDefault();
      searchNow();
    } else if (event.key === "Escape") {
      if (text) {
        event.preventDefault();
        clear();
      } else {
        // Cancel any pending debounced search so nothing fires
        // after the field loses focus.
        generationRef.current += 1;
        inputRef.current?.blur();
      }
    }
  }

  function handleFocus(event: FocusEvent<HTMLInputElement>) {
    restoreFocusRef.current = null;
    onFocus?.(event);
  }

  function handleBlur(event: FocusEvent<HTMLInputElement>) {
    // A blur with no related target while the input is disabled
    // means disabling took the focus, not the user. Remember the
    // caret so it can be restored on re-enable. A blur towards
    // another control is the user moving on: never steal it back.
    if (event.currentTarget.disabled && !event.relatedTarget) {
      restoreFocusRef.current = {
        start: event.currentTarget.selectionStart,
        end: event.currentTarget.selectionEnd,
      };
    }
    onBlur?.(event);
  }

  const gradientBackground = gradient ? safeGradient(`linear-gradient(${gradientAngle}deg, ${gradientFrom ?? "#ff5a5f"}${gradientVia ? `, ${gradientVia}` : ""}, ${gradientTo ?? "#ff8a47"})`) : undefined;
  const hasSuffix = loading || trailing || (clearable && text && !disabled) || (showShortcut && shortcutText && !disabled);

  return (
    <div
      {...attributes}
      className={`block [font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] ${attributes?.className ?? ""} ${className}`.trim()}
      style={{ ...attributes?.style, ...style }}
    >
      {label ? <label className="mb-[0.375rem] block text-[0.8125rem] font-bold [color:var(--stackdiorama-text)]" htmlFor={inputId}>{label}</label> : null}
      <div className="relative" role="search">
          <span className="pointer-events-none absolute left-[0.8125rem] top-1/2 z-[1] flex h-[1.125rem] w-[1.125rem] -translate-y-1/2 items-center justify-center [color:var(--stackdiorama-faint)] [&>svg]:block [&>svg]:h-full [&>svg]:w-full" style={{ left: "0.8125rem", width: "1.125rem", height: "1.125rem" }} aria-hidden="true">
            {icon ?? <SearchIcon size="1.125rem" />}
        </span>
        <input
          ref={inputRef}
          id={inputId}
          name={name}
          type="search"
          className={`stackdiorama-input stackdiorama-search-field__input${error ? " stackdiorama-input--error" : success ? " stackdiorama-input--success" : ""} box-border block h-[2.875rem] w-full min-w-0 [border:0.09375rem_solid_var(--stackdiorama-border-2)] [border-radius:0.5625rem] [padding:0_0.875rem_0_2.625rem] placeholder:[color:var(--stackdiorama-faint)] text-[0.90625rem] max-[45rem]:text-[1rem] [font-family:inherit] [color:var(--stackdiorama-text)] [background:var(--stackdiorama-surface)] [transition:border-color_0.15s,box-shadow_0.15s] disabled:cursor-not-allowed [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden`.trim()}
          style={customStyle(
            { height: "2.875rem", borderRadius: radius ?? "0.5625rem", paddingLeft: "2.625rem", paddingRight: hasSuffix ? `calc(${suffixWidth / 16}rem + 0.75rem)` : "0.875rem", ...(error ? { borderColor: "var(--stackdiorama-danger)" } : success ? { borderColor: "var(--stackdiorama-teal)" } : null) },
            { color: optionalColor(color), background: safeBackground(gradientBackground ?? background), gradient: false },
          )}
          value={text}
          placeholder={placeholder}
          disabled={disabled}
          autoFocus={autoFocus}
          autoComplete="off"
          aria-label={label ? undefined : rest["aria-label"] ?? placeholder}
          aria-describedby={[hintId, errorId, successId].filter(Boolean).join(" ") || undefined}
          aria-invalid={error ? true : undefined}
          aria-busy={loading || undefined}
          aria-keyshortcuts={normalizedShortcutKey && !disabled ? `${isMac ? "Meta" : "Control"}+${normalizedShortcutKey}` : undefined}
          onChange={(event) => update(event.target.value)}
          onKeyDown={onKeyDown}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onCompositionStart={() => setComposing(true)}
          onCompositionEnd={() => setComposing(false)}
        />
        {hasSuffix ? (
            <span ref={suffixRef} className="absolute right-[0.375rem] top-1/2 flex max-w-[calc(100%-3.5rem)] -translate-y-1/2 items-center gap-[0.125rem]" style={{ right: "0.375rem" }}>
            {loading ? <span className="stackdiorama-search-field__loading stackdiorama-spinner pointer-events-none block h-[1rem] w-[1rem] flex-none rounded-full [border:0.125rem_solid_var(--stackdiorama-border-2)] [border-top-color:var(--stackdiorama-orange)] [animation:stackdiorama-spin_.7s_linear_infinite]" aria-hidden="true" /> : null}
            {clearVisible ? (
              <button
                type="button"
                className="stackdiorama-search-field__clear inline-flex h-[2.25rem] w-[2.25rem] flex-none items-center justify-center rounded-[0.5625rem] border-none bg-transparent [color:var(--stackdiorama-muted)] hover:[background:var(--stackdiorama-surface-2)] hover:[color:var(--stackdiorama-text)]"
                aria-label="Clear search"
                onMouseDown={(event) => event.preventDefault()}
                onFocus={() => { clearFocusedRef.current = true; }}
                onBlur={() => { clearFocusedRef.current = false; }}
                onClick={clear}
              >
                {clearIcon ?? <CloseIcon size="1rem" />}
              </button>
            ) : !loading && showShortcut && shortcutText && !disabled ? (
              <kbd className="stackdiorama-search-field__shortcut flex-none whitespace-nowrap [font-family:var(--stackdiorama-font-mono)] text-[0.6875rem] leading-[1.25] [color:var(--stackdiorama-muted)] [background:var(--stackdiorama-surface-2)] [border:0.0625rem_solid_var(--stackdiorama-border)] [border-bottom-width:0.125rem] [border-radius:0.375rem] [padding:0.0625rem_0.375rem]" style={{ flex: "none", whiteSpace: "nowrap" }} aria-hidden="true">{shortcutText}</kbd>
            ) : null}
            {trailing ? <span className="stackdiorama-search-field__trailing flex flex-none items-center">{trailing}</span> : null}
          </span>
        ) : null}
      </div>
      {error ? <span className="mt-[0.375rem] block text-[0.75rem] font-medium [color:var(--stackdiorama-danger)]" id={errorId} role="alert">{error}</span> : success && success !== true ? <span className="mt-[0.375rem] block text-[0.75rem] font-medium [color:var(--stackdiorama-ok)]" id={successId}>{success}</span> : hintText ? <span className="mt-[0.375rem] block text-[0.75rem] font-medium [color:var(--stackdiorama-muted)]" id={hintId}>{hintText}</span> : null}
      {children}
    </div>
  );
}

export default SearchField;
