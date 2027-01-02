import { safeColor, optionalColor, safeBackground, safeGradient } from "./customize";
import { useId, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode } from "react";


export interface ToggleOption {
  value: string;
  label: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
  /**
   * Fired on every pointer or Space/Enter activation of this option,
   * including re-clicking the already selected option in single mode,
   * where onChange does not fire. Arrow-key selection does not fire it.
   */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
}

export type ToggleGroupVariant = "segmented" | "outline" | "solid";

export interface ToggleGroupProps {
  options: ToggleOption[];
  /** "single" behaves like a radio group, "multiple" like checkboxes. */
  selectionMode?: "single" | "multiple";
  /** String or null in single mode, string array in multiple mode. */
  value?: string | string[] | null;
  defaultValue?: string | string[] | null;
  onChange?: (value: string | string[] | null) => void;
  /** Alias of onChange, fired with the same value on every change. */
  onValueChange?: (value: string | string[] | null) => void;
  /** Single mode only: clicking the active option clears it. */
  allowEmpty?: boolean;
  label?: string;
  /** Icon shown beside the label, or above the group without a label. */
  icon?: ReactNode;
  hint?: string;
  error?: string;
  disabled?: boolean;
  orientation?: "horizontal" | "vertical";
  /**
   * "segmented" is the tray with a raised active pill, "solid" fills
   * the active option with the accent color, and "outline" drops the
   * tray and borders each option, accenting the active one.
   */
  variant?: ToggleGroupVariant;
  size?: "sm" | "md" | "lg";
  /** Accent color: fills the active option (segmented/solid) or accents its border and text (outline). */
  color?: string;
  /** Background of the active option, overriding color. */
  activeBackground?: string;
  /** Text color of the active option. */
  activeColor?: string;
  /** Tray radius; the active pill follows it. A string is used as-is. */
  radius?: number | string;
  /** Class for the outer wrapper (label, group, hint and error). */
  className?: string;
  /** Style for the outer wrapper. */
  style?: CSSProperties;
  optionClassName?: string;
  /** Id of the group element itself. */
  id?: string;
  "aria-label"?: string;
  /** Extra content rendered inside the group after the options. */
  children?: ReactNode;
  /**
   * Attributes for the outer wrapper. An id or aria-label passed here
   * is forwarded to the group element instead, unless the matching
   * prop is set.
   */
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  /** Tray background, used while the gradient is off. */
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
}

/**
 * Toggle button group with roving tabindex. Arrow keys move between
 * options with wrap-around (and select in single mode), Home/End jump
 * to the ends.
 */
export function ToggleGroup({
  options, selectionMode = "single", value, defaultValue, onChange, onValueChange,
  allowEmpty = false, label, icon, hint, error, disabled = false,
  orientation = "horizontal", variant = "segmented", size = "md", color, activeBackground,
  activeColor, radius, className = "", style, optionClassName = "",
  id, children, attributes, background, gradient, gradientFrom, gradientVia, gradientTo, "aria-label": ariaLabel
}: ToggleGroupProps) {
  const generatedId = useId();
  const {
    className: attributesClassName,
    style: attributesStyle,
    id: attributesId,
    "aria-label": attributesAriaLabel,
    ...wrapperAttributes
  } = attributes ?? {};
  const baseId = id ?? attributesId ?? generatedId;
  const labelId = label ? `${baseId}-label` : undefined;
  const hintId = hint && !error ? `${baseId}-hint` : undefined;
  const errorId = error ? `${baseId}-error` : undefined;
  const multiple = selectionMode === "multiple";

  const [internalValue, setInternalValue] = useState<string | string[] | null>(
    () => defaultValue ?? (multiple ? [] : null),
  );
  const current = value !== undefined ? value : internalValue;
  const selected: string[] = Array.isArray(current)
    ? current
    : current ? [current] : [];

  const [focusedIndex, setFocusedIndex] = useState(0);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  // The tab stop follows the checked option in single mode, then the
  // last focused option, then the first enabled one, so options that
  // become disabled or disappear never leave the group unreachable.
  const enabled = (index: number) =>
    index >= 0 && index < options.length && !disabled && !options[index].disabled;
  const selectedIndex = options.findIndex(
    (option, index) => enabled(index) && selected.includes(option.value),
  );
  const firstEnabled = options.findIndex((option, index) => enabled(index));
  const tabIndex = !multiple && selectedIndex >= 0
    ? selectedIndex
    : enabled(focusedIndex) ? focusedIndex : firstEnabled;

  function emit(next: string | string[] | null) {
    if (value === undefined) setInternalValue(next);
    onChange?.(next);
    onValueChange?.(next);
  }

  function toggle(option: ToggleOption) {
    if (disabled || option.disabled) return;
    if (multiple) {
      emit(selected.includes(option.value)
        ? selected.filter((entry) => entry !== option.value)
        : [...selected, option.value]);
    } else if (selected.includes(option.value)) {
      if (allowEmpty) emit(null);
    } else {
      emit(option.value);
    }
  }

  // Keyboard movement selects in single mode but never clears the
  // active option, even when allowEmpty is on.
  function focusOption(index: number) {
    setFocusedIndex(index);
    buttonRefs.current[index]?.focus();
    if (!multiple && !selected.includes(options[index].value)) {
      emit(options[index].value);
    }
  }

  function moveFocus(from: number, step: 1 | -1) {
    for (let count = 1; count <= options.length; count += 1) {
      const index = (from + step * count + options.length) % options.length;
      if (enabled(index)) {
        focusOption(index);
        return;
      }
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      moveFocus(index, 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      moveFocus(index, -1);
    } else if (event.key === "Home") {
      event.preventDefault();
      if (firstEnabled >= 0) focusOption(firstEnabled);
    } else if (event.key === "End") {
      event.preventDefault();
      for (let end = options.length - 1; end >= 0; end -= 1) {
        if (enabled(end)) {
          focusOption(end);
          break;
        }
      }
    }
  }

  const outline = variant === "outline";
  // The pill sits inside the tray's 4px padding, so its radius is the
  // tray radius minus 3px; a plain length string gets the same inset
  // through calc() instead of copying the tray radius verbatim.
  const optionRadius = radius === undefined
    ? undefined
    : typeof radius === "number"
      ? Math.max(0, outline ? radius : radius - 3)
      : outline || !/^-?[\d.]+(px|rem|em)$/.test(radius.trim())
        ? radius
        : `max(0px, calc(${radius.trim()} - 3px))`;
  const iconSize = size === "sm" ? 14 : size === "lg" ? 18 : 16;

  function selectedStyle(): CSSProperties {
    if (outline) {
      if (activeBackground) {
        return {
          background: safeBackground(activeBackground),
          borderColor: optionalColor(activeBackground),
          color: optionalColor(activeColor ?? "#fff"),
          boxShadow: "none",
        };
      }
      return {
        borderColor: optionalColor(color ?? "var(--stackdiorama-coral-strong)"),
        color: optionalColor(activeColor ?? color ?? "var(--stackdiorama-text)"),
      };
    }
    if (activeBackground || color) {
      return { background: safeBackground(activeBackground ?? color), color: optionalColor(activeColor ?? "#fff"), boxShadow: "none" };
    }
    if (variant === "solid") {
      return {
        background: "var(--stackdiorama-coral-strong)",
        color: optionalColor(activeColor ?? "var(--stackdiorama-on-coral, #fff)"),
        boxShadow: "none",
      };
    }
    return activeColor ? { color: optionalColor(activeColor) } : {};
  }

  return (
    <div
      {...wrapperAttributes}
      className={`stackdiorama-toggle-group grid gap-[6px] [font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] ${attributesClassName ?? ""} ${className}`.trim()}
      style={{ ["--stackdiorama-accent" as string]: safeBackground(color), ...attributesStyle, ...style }}
    >
      {label || icon ? (
        <span className="stackdiorama-toggle-group__label inline-flex items-center gap-[6px] font-semibold [color:var(--stackdiorama-text)]" id={labelId}>
          {icon ? (
            <span className="stackdiorama-toggle-group__icon inline-flex flex-none [&_svg]:w-[16px] [&_svg]:h-[16px]" aria-hidden="true">{icon}</span>
          ) : null}
          {label}
        </span>
      ) : null}
      <div
        id={baseId}
        role={multiple ? "group" : "radiogroup"}
        aria-orientation={orientation}
        aria-labelledby={labelId}
        aria-label={label ? undefined : ariaLabel ?? attributesAriaLabel}
        aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
        aria-invalid={error ? true : undefined}
        aria-disabled={disabled || undefined}
        data-variant={variant}
        className={[
          "stackdiorama-toggle-group__tray inline-flex flex-wrap",
          // Segmented/solid tray: surface-2, 1px border, 10px radius, 4px pad.
          outline
            ? `gap-[6px] ${background || gradient ? "p-[4px] rounded-[10px]" : "p-0"} border-0 bg-transparent`
            : "gap-[2px] p-[4px] [border:1px_solid_var(--stackdiorama-border)] rounded-[10px] [background:var(--stackdiorama-surface-2)]",
          orientation === "vertical" ? "flex-col items-stretch" : "",
          `stackdiorama-toggle-group--${variant}`,
          `stackdiorama-toggle-group--${size}`,
          `stackdiorama-toggle-group--${orientation}`,
          error ? "stackdiorama-toggle-group--error" : "",
          disabled ? "is-disabled" : "",
        ].filter(Boolean).join(" ")}
        style={{
          borderRadius: radius,
          color: optionalColor(color),
          background: safeBackground(gradient
            ? safeGradient(`linear-gradient(120deg, ${safeColor(gradientFrom, "var(--stackdiorama-coral, #ff5a5f)")}, ${safeColor(gradientVia, "var(--stackdiorama-orange, #ff8a47)")} 55%, ${safeColor(gradientTo, "var(--stackdiorama-gold, #ffc145)")})`)
            : background),
        }}
      >
        {options.map((option, index) => {
          const isSelected = selected.includes(option.value);
          const optionDisabled = disabled || option.disabled;
          return (
            <button
              key={`${option.value}-${index}`}
              ref={(node) => { buttonRefs.current[index] = node; }}
              type="button"
              role={multiple ? undefined : "radio"}
              aria-checked={multiple ? undefined : isSelected}
              aria-pressed={multiple ? isSelected : undefined}
              aria-label={option.ariaLabel}
              disabled={optionDisabled}
              tabIndex={index === tabIndex ? 0 : -1}
              className={[
                "stackdiorama-toggle-group__option inline-flex items-center gap-[6px] [font:inherit] font-bold [color:var(--stackdiorama-muted)] cursor-pointer transition-[background,color,border-color,box-shadow] duration-150",
                orientation === "vertical" ? "justify-start text-left" : "justify-center",
                outline
                  ? "[border:1px_solid_var(--stackdiorama-border)] bg-transparent"
                  : "border-0",
                size === "sm" ? "min-h-[32px] px-[10px] py-[5px] text-[12.5px]"
                  : size === "lg" ? "min-h-[44px] px-[20px] py-[10px] text-[15px]"
                  : "min-h-[38px] px-[16px] py-[8px] text-[13.5px]",
                isSelected
                  ? outline
                    ? "is-active"
                    : "is-active [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [box-shadow:var(--stackdiorama-shadow)]"
                  : `${outline ? "" : "bg-transparent"} hover:[color:var(--stackdiorama-text)]`,
                optionDisabled ? "opacity-50 cursor-not-allowed" : "",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:[outline-color:var(--stackdiorama-orange)]",
                optionClassName,
                option.className ?? "",
              ].filter(Boolean).join(" ")}
              style={{
                borderRadius: optionRadius ?? 7,
                outlineColor: optionalColor(color),
                ...option.style,
                ...(isSelected ? selectedStyle() : {}),
              }}
              onClick={(event) => { setFocusedIndex(index); option.onClick?.(event); toggle(option); }}
              onFocus={() => setFocusedIndex(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              {option.icon ? (
                <span
                  className="stackdiorama-toggle-group__icon inline-flex flex-none [&_svg]:w-full [&_svg]:h-full"
                  style={{ width: iconSize, height: iconSize }}
                  aria-hidden="true"
                >
                  {option.icon}
                </span>
              ) : null}
              <span className="stackdiorama-toggle-group__label stackdiorama-toggle-group__option-label">{option.label}</span>
            </button>
          );
        })}
        {children}
      </div>
      {hint && !error ? <p className="stackdiorama-toggle-group__hint m-0 [color:var(--stackdiorama-muted)] text-[13px]" id={hintId}>{hint}</p> : null}
      {error ? <p className="stackdiorama-toggle-group__error m-0 [color:#d92d20] text-[13px]" id={errorId} role="alert">{error}</p> : null}
    </div>
  );
}

export default ToggleGroup;
