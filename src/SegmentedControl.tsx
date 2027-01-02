import { useState } from "react";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { customStyle, optionalColor, safeBackground, safeGradient, safeStyleValue } from "./customize";

export interface SegmentedOption { value: string; label: ReactNode; icon?: ReactNode; disabled?: boolean; }
export interface SegmentedControlProps {
  options: Array<string | SegmentedOption>;
  /** Selected value. Omit it and pass `defaultValue` for uncontrolled use. */
  value?: string;
  /** Initial selected value when uncontrolled. */
  defaultValue?: string;
  onChange?: (value: string) => void;
  label?: string;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  color?: string;
  activeBackground?: string;
  activeColor?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
}
/**
 * Segmented control matching the Space `.seg`: surface-2 tray with a
 * 0.0625rem border, 0.625rem radius, 0.25rem padding and 0.125rem gap; options are 2.375rem
 * tall, 0.4375rem radius, 0.84375rem bold muted text, and the active option sits
 * on the surface color with ink text and the standard shadow. Controlled
 * with `value` + `onChange`, or uncontrolled with `defaultValue`.
 */
export function SegmentedControl({
  options, value, defaultValue, onChange, label, disabled = false, size = "md", color, activeBackground, activeColor,
  radius, className = "", style, children, attributes, background, gradient, gradientFrom, gradientVia, gradientTo,
}: SegmentedControlProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selectedValue = value !== undefined ? value : internalValue;
  const trayStyle = customStyle(
    { color: optionalColor(color), borderRadius: radius, ...attributes?.style, ...style },
    { background: safeBackground(background), gradient, gradientFrom, gradientTo },
    style,
  );
  const explicitBackground = style?.background ?? style?.backgroundImage ?? style?.backgroundColor
    ?? attributes?.style?.background ?? attributes?.style?.backgroundImage ?? attributes?.style?.backgroundColor;
  if (gradient && gradientVia && explicitBackground === undefined) {
    trayStyle.background = safeGradient(`linear-gradient(120deg, ${gradientFrom ?? "var(--stackdiorama-coral, #ff5a5f)"}, ${gradientVia} 55%, ${gradientTo ?? "var(--stackdiorama-orange, #ff8a47)"})`);
  }
  return (
    <div {...attributes} className={`stackdiorama-segmented inline-flex w-fit max-w-full flex-wrap gap-[0.125rem] p-[0.25rem] [border:0.0625rem_solid_var(--stackdiorama-border)] rounded-[0.625rem] [background:var(--stackdiorama-surface-2)] [font-family:var(--stackdiorama-font)] stackdiorama-segmented--${size} ${attributes?.className ?? ""} ${className}`.trim()}
      role="group" aria-label={attributes?.["aria-label"] ?? label} aria-disabled={disabled || undefined}
      style={trayStyle}>
      {options.map((raw) => { const option: SegmentedOption = typeof raw === "string" ? { value: raw, label: raw } : raw; const isActive = option.value === selectedValue; const optionDisabled = disabled || option.disabled; return (
        <button key={option.value} type="button" aria-pressed={isActive}
          disabled={optionDisabled}
          className={[
            "inline-flex items-center justify-center gap-[0.375rem] border-0 bg-transparent rounded-[0.4375rem] [font:inherit] font-bold text-[0.84375rem] [color:var(--stackdiorama-muted)] cursor-pointer transition-[background,color] duration-150",
            size === "sm" ? "min-h-[2rem] px-[0.625rem] py-[0.3125rem] text-[0.78125rem]"
              : size === "lg" ? "min-h-[2.75rem] px-[1.25rem] py-[0.625rem] text-[0.9375rem]"
              : "min-h-[2.375rem] px-[1rem] py-[0.5rem]",
            isActive ? "is-active [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [box-shadow:var(--stackdiorama-shadow)]" : "hover:[color:var(--stackdiorama-text)]",
            optionDisabled ? "opacity-50 cursor-not-allowed" : "",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:[outline-color:var(--stackdiorama-orange)]",
          ].filter(Boolean).join(" ")}
          style={isActive
            ? { background: safeBackground(activeBackground), color: optionalColor(activeColor), boxShadow: safeStyleValue(activeBackground ? "none" : undefined) }
            : color ? { color: optionalColor(color) } : undefined}
          onClick={() => { if (value === undefined) setInternalValue(option.value); onChange?.(option.value); }}
          onKeyDown={(event) => {
            const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"];
            if (!keys.includes(event.key)) return;
            event.preventDefault();
            const buttons = Array.from(event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)") ?? []);
            const at = buttons.indexOf(event.currentTarget);
            const next = event.key === "Home" ? buttons[0]
              : event.key === "End" ? buttons[buttons.length - 1]
              : buttons[(at + (event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length];
            next?.focus();
            next?.click();
          }}>
          {option.icon ? <span className="inline-flex flex-none [&_svg]:w-[1rem] [&_svg]:h-[1rem]" aria-hidden="true">{option.icon}</span> : null}
          {option.label}
        </button>
      ); })}
      {children}
    </div>
  );
}

export default SegmentedControl;
