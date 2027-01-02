import { useId, useState } from "react";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { customStyle, optionalColor, safeBackground, safeStyleValue } from "./customize";

export interface RadioCardOption {
  value: string;
  title?: string;
  /** Alias for title. */
  label?: string;
  description?: string;
  icon?: ReactNode;
  badge?: string;
  disabled?: boolean;
}

export interface RadioCardGroupProps {
  options: RadioCardOption[];
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string, option: RadioCardOption) => void;
  /** Form field name shared by every radio in the group. */
  name?: string;
  label?: string;
  hint?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  id?: string;
  "aria-label"?: string;
  columns?: number;
  orientation?: "vertical" | "horizontal";
  children?: ReactNode;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  className?: string;
  cardClassName?: string;
  style?: CSSProperties;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
}

/**
 * Important choices as selectable cards with a title and description.
 * Real radio inputs keep native group keyboard behaviour: arrow keys
 * move between cards, Space selects. Controlled with `value` +
 * `onChange`, or uncontrolled with `defaultValue`.
 */
export function RadioCardGroup({
  options, value, defaultValue = null, onChange, name, label, hint, error,
  disabled = false, required, id, columns, orientation = "vertical", children,
  color, background, gradient, gradientFrom, gradientTo, radius,
  className = "", cardClassName = "", style, attributes, ...rest
}: RadioCardGroupProps) {
  const generatedId = useId();
  const groupId = id ?? generatedId;
  const groupName = name ?? `${groupId}-radio`;
  const hintId = hint ? `${groupId}-hint` : undefined;
  const errorId = error ? `${groupId}-error` : undefined;
  const [internalValue, setInternalValue] = useState<string | null>(defaultValue);
  const selectedValue = value !== undefined ? value : internalValue;
  const accent = color ?? "var(--stackdiorama-coral)";

  function select(option: RadioCardOption) {
    if (disabled || option.disabled) return;
    if (value === undefined) setInternalValue(option.value);
    onChange?.(option.value, option);
  }

  const gridStyle: CSSProperties = columns
    ? { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }
    : orientation === "horizontal"
      ? { gridAutoFlow: "column", gridAutoColumns: "minmax(0, 1fr)" }
      : {};

  return (
    <fieldset
      {...attributes}
      id={groupId}
      aria-label={label ? undefined : rest["aria-label"]}
      aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
      aria-invalid={error ? true : undefined}
      className={`stackdiorama-radio-card-group m-0 grid gap-[0.375rem] border-0 p-0 [font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] ${attributes?.className ?? ""} ${className}`.trim()}
      style={customStyle(
        { ["--stackdiorama-accent" as string]: safeBackground(color), ...attributes?.style },
        { radius },
        style,
      )}
    >
      {label ? (
        <legend className="float-left mb-[0.375rem] font-semibold [color:var(--stackdiorama-text)]">
          {label}
        </legend>
      ) : null}
      <div className={`clear-both grid gap-[0.625rem] ${columns || orientation === "horizontal" ? "" : "grid-cols-3 max-[45rem]:grid-cols-1"}`} style={gridStyle} role="radiogroup" aria-label={label ?? rest["aria-label"]}>
        {options.map((option) => {
          const selected = option.value === selectedValue;
          const cardDisabled = disabled || option.disabled;
          const selectedStyle: CSSProperties = selected
            ? customStyle(
                {
                  borderColor: optionalColor(accent),
                  background: safeBackground(background ?? `color-mix(in srgb, ${accent} 7%, var(--stackdiorama-surface))`),
                  boxShadow: safeStyleValue(`0 0 0 3px color-mix(in srgb, ${accent} 15%, transparent)`),
                },
                { background: safeBackground(background), gradient, gradientFrom, gradientTo, radius },
              )
            : { borderRadius: radius };
          return (
            <label
              key={option.value}
              className={[
                "stackdiorama-radio-card relative block p-[0.875rem] text-left [border:1.5px_solid_var(--stackdiorama-border-2)] [border-radius:0.6875rem] [background:var(--stackdiorama-surface)] [transition:border-color_.15s,background_.15s,box-shadow_.15s]",
                cardDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
                selected ? "is-selected" : "",
                cardClassName,
              ].filter(Boolean).join(" ")}
              style={selectedStyle}
            >
              <input
                type="radio"
                name={groupName}
                value={option.value}
                checked={selected}
                disabled={cardDisabled}
                required={required}
                className="peer sr-only"
                onChange={() => select(option)}
              />
              {option.icon ? (
                <span className="mb-[0.5rem] block [color:var(--stackdiorama-orange)] [&_svg]:block [&_svg]:h-[1.5rem] [&_svg]:w-[1.5rem]" aria-hidden="true">
                  {option.icon}
                </span>
              ) : null}
              <span className="block min-w-0">
                <span className="flex flex-wrap items-center [gap:var(--stackdiorama-space-2)] text-[0.875rem] font-bold">
                  {option.title ?? option.label ?? option.value}
                  {option.badge ? (
                    <span
                      className="stackdiorama-radio-card__badge [padding:0.125rem_0.5rem] [border-radius:999px] text-[0.75rem] font-semibold text-white"
                      style={{ background: safeBackground(accent) }}
                    >
                      {option.badge}
                    </span>
                  ) : null}
                </span>
                {option.description ? (
                  <span className="mt-[0.1875rem] block text-[0.75rem] leading-[1.45] [color:var(--stackdiorama-muted)]">
                    {option.description}
                  </span>
                ) : null}
              </span>
            </label>
          );
        })}
      </div>
      {hint && !error ? (
        <p className="m-0 text-[0.8125rem] [color:var(--stackdiorama-muted)]" id={hintId}>{hint}</p>
      ) : null}
      {error ? (
        <p className="m-0 text-[0.8125rem] [color:var(--stackdiorama-danger)]" id={errorId} role="alert">{error}</p>
      ) : null}
      {children}
    </fieldset>
  );
}

export default RadioCardGroup;
