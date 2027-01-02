import { useId, useState } from "react";
import type { CSSProperties, ChangeEvent, FocusEvent, ReactNode, Ref, TextareaHTMLAttributes } from "react";

import { customStyle, optionalColor, safeBackground, safeGradient } from "./customize";

export type TextareaVariant = "outline" | "filled" | "ghost";
export type TextareaSize = "sm" | "md" | "lg";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: ReactNode;
  hint?: ReactNode;
  /** Space name for hint. */
  helper?: ReactNode;
  /** Error message, or true for the error border only. */
  error?: ReactNode;
  /** Success message, or true for the success border only. */
  success?: ReactNode;
  /** Character counter. Defaults to true when maxLength is set. */
  counter?: boolean;
  /** Alias for counter, as used in the Space and docs. counter wins. */
  showCount?: boolean;
  /** Called with the next value on every edit, after onChange. */
  onValueChange?: (value: string, event: ChangeEvent<HTMLTextAreaElement>) => void;
  ref?: Ref<HTMLTextAreaElement>;
  /** Leading icon inside the field, aligned with the first line. */
  icon?: ReactNode;
  variant?: TextareaVariant;
  size?: TextareaSize;
  radius?: number | string;
  wrapperClassName?: string;
  wrapperStyle?: CSSProperties;
  labelClassName?: string;
  /** Extra content rendered below the field, after the hint or error. */
  children?: ReactNode;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  gradientVia?: string;
  gradientAngle?: number;
}

const variantClasses: Record<TextareaVariant, string> = {
  outline: "[border:0.09375rem_solid_var(--stackdiorama-border-2)] [background:var(--stackdiorama-surface)]",
  filled: "[border:0.09375rem_solid_transparent] [background:var(--stackdiorama-surface-2)]",
  ghost: "[border:0.09375rem_solid_transparent] [background:transparent]",
};

const sizeClasses: Record<TextareaSize, string> = {
  sm: "min-h-[4.5rem] [padding:0.5625rem_0.75rem] text-[0.84375rem]",
  md: "min-h-[6.5rem] [padding:0.75rem_0.875rem] text-[0.90625rem]",
  lg: "min-h-[8.75rem] [padding:0.875rem_1rem] text-[1rem]",
};

export function Textarea({ label, hint, helper, error, success, counter, showCount, onValueChange, ref, icon, variant = "outline", size = "md", radius, children, id, className = "", style, color, background, gradient, gradientFrom, gradientVia, gradientTo, gradientAngle = 135, wrapperClassName = "", wrapperStyle, labelClassName = "", value, defaultValue, maxLength, placeholder, rows, disabled, onChange, onFocus, onBlur, "aria-describedby": ariaDescribedBy, "aria-invalid": ariaInvalid, ...props }: TextareaProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintText = hint ?? helper;
  const errorText = error && error !== true ? error : undefined;
  const successText = !error && success && success !== true ? success : undefined;
  const message = errorText
    ? { id: `${fieldId}-error`, text: errorText, className: "[color:var(--stackdiorama-danger)]", role: "alert" as const }
    : successText
      ? { id: `${fieldId}-success`, text: successText, className: "[color:var(--stackdiorama-ok)]", role: undefined }
      : hintText
        ? { id: `${fieldId}-hint`, text: hintText, className: "[color:var(--stackdiorama-muted)]", role: undefined }
        : undefined;
  const [internalValue, setInternalValue] = useState(defaultValue ?? "");
  const text = value !== undefined ? String(value) : String(internalValue);
  const showCounter = counter ?? showCount ?? maxLength !== undefined;
  const counterId = showCounter ? `${fieldId}-counter` : undefined;
  const overLimit = maxLength !== undefined && text.length > maxLength;
  const gradientBackground = gradient ? safeGradient(`linear-gradient(${gradientAngle}deg, ${gradientFrom ?? "#ff5a5f"}${gradientVia ? `, ${gradientVia}` : ""}, ${gradientTo ?? "#ff8a47"})`) : undefined;

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    if (value === undefined) setInternalValue(event.target.value);
    onChange?.(event);
    onValueChange?.(event.target.value, event);
  }

  function handleFocus(event: FocusEvent<HTMLTextAreaElement>) {
    onFocus?.(event);
  }

  function handleBlur(event: FocusEvent<HTMLTextAreaElement>) {
    onBlur?.(event);
  }

  const field = (
    <textarea
      ref={ref}
      id={fieldId}
      value={value}
      defaultValue={value === undefined ? defaultValue : undefined}
      maxLength={maxLength}
      placeholder={placeholder}
      rows={rows}
      disabled={disabled}
      onChange={handleChange}
      onFocus={handleFocus}
      onBlur={handleBlur}
      aria-describedby={[ariaDescribedBy, message?.id, counterId].filter(Boolean).join(" ") || undefined}
      aria-invalid={error ? true : ariaInvalid}
      data-variant={variant}
      data-size={size}
      className={`stackdiorama-input stackdiorama-textarea stackdiorama-textarea--${variant} stackdiorama-textarea--${size}${error ? " stackdiorama-input--error" : success ? " stackdiorama-input--success" : ""} box-border block h-auto w-full min-w-0 resize-y [border-radius:0.625rem] leading-[1.55] max-[45rem]:text-[1rem] [font-family:inherit] [color:var(--stackdiorama-text)] [transition:border-color_0.15s,box-shadow_0.15s] disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${icon ? "[padding-left:2.625rem]" : ""} ${className}`.trim()}
      style={customStyle({ borderRadius: radius ?? "0.625rem", ...(icon ? { paddingLeft: "2.625rem" } : null), ...(error ? { borderColor: "var(--stackdiorama-danger)" } : success ? { borderColor: "var(--stackdiorama-teal)" } : null), ...style }, { color: optionalColor(color), background: safeBackground(gradientBackground ?? background), gradient: false }, style)}
      {...props}
    />
  );

  return (
    <div className={`block [font-family:var(--stackdiorama-font)] ${wrapperClassName}`.trim()} style={wrapperStyle}>
      {label ? (
        <label className={`mb-[0.375rem] block text-[0.8125rem] font-bold [color:var(--stackdiorama-text)] ${labelClassName}`.trim()} htmlFor={fieldId}>
          {label}
        </label>
      ) : null}
      {icon ? (
        <div className="relative">
          <span className={`pointer-events-none absolute left-[0.8125rem] ${size === "sm" ? "top-[0.625rem]" : size === "lg" ? "top-[0.9375rem]" : "top-[0.8125rem]"} flex h-[1.125rem] w-[1.125rem] items-center justify-center [color:var(--stackdiorama-faint)]`} aria-hidden="true">
            {icon}
          </span>
          {field}
        </div>
      ) : (
        field
      )}
      {message ? (
        <span className={`mt-[0.375rem] block text-[0.75rem] font-medium ${message.className}`} id={message.id} role={message.role}>
          {message.text}
        </span>
      ) : null}
      {showCounter ? (
        <span className={`mt-[0.3125rem] block text-right text-[0.71875rem] font-semibold ${overLimit ? "[color:var(--stackdiorama-danger)]" : "[color:var(--stackdiorama-faint)]"}`} id={counterId}>
          {text.length}
          {maxLength !== undefined ? `/${maxLength}` : ""}
        </span>
      ) : null}
      {children}
    </div>
  );
}

export default Textarea;
