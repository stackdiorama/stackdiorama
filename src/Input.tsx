import { useEffect, useId, useRef, useState } from "react";
import type { ChangeEvent, CSSProperties, InputHTMLAttributes, ReactNode } from "react";

import { customStyle, optionalColor, safeBackground, safeGradient } from "./customize";
import { safeFormAction } from "./safeHref";
import { EyeIcon } from "./Icons/EyeIcon";
import { EyeOffIcon } from "./Icons/EyeOffIcon";
import { CloseIcon } from "./Icons/CloseIcon";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: ReactNode;
  hint?: ReactNode;
  /** Space name for hint. */
  helper?: ReactNode;
  error?: ReactNode;
  /** Success message, or true for the success border only. */
  success?: ReactNode;
  /** Leading icon inside the field, as in the Space inwrap pattern. */
  icon?: ReactNode;
  /** Trailing content inside the field, as in the Space suffix pattern. */
  suffix?: ReactNode;
  suffixStyle?: CSSProperties;
  /** Show a clear button while the field has text. */
  clearable?: boolean;
  onClear?: () => void;
  clearIcon?: ReactNode;
  /** Password visibility toggle. Defaults to true for type="password". */
  showPasswordToggle?: boolean;
  onPasswordVisibilityChange?: (visible: boolean) => void;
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

export function Input({ label, hint, helper, error, success, icon, suffix, suffixStyle, clearable = false, onClear, clearIcon, showPasswordToggle = true, onPasswordVisibilityChange, radius, children, id, type, className = "", style, color, background, gradient, gradientFrom, gradientVia, gradientTo, gradientAngle = 135, wrapperClassName = "", wrapperStyle, labelClassName = "", value, defaultValue, onChange, "aria-describedby": ariaDescribedBy, "aria-invalid": ariaInvalid, formAction, ...props }: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintText = hint ?? helper;
  const hintId = hintText ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const successId = success && success !== true ? `${inputId}-success` : undefined;
  const angle = Number.isFinite(gradientAngle) ? gradientAngle : 135;
  const resolvedRadius = typeof radius === "number" ? (Number.isFinite(radius) ? `${radius / 16}rem` : undefined) : radius;
  const gradientBackground = gradient ? safeGradient(`linear-gradient(${angle}deg, ${gradientFrom ?? "#ff5a5f"}${gradientVia ? `, ${gradientVia}` : ""}, ${gradientTo ?? "#ff8a47"})`) : undefined;
  // Only the message actually rendered below may be referenced: error
  // replaces success/hint and success replaces hint, so pointing at all
  // three would leave dangling aria-describedby ids.
  const messageId = error ? errorId : success && success !== true ? successId : hintId;
  const describedBy = [ariaDescribedBy, messageId].filter(Boolean).join(" ") || undefined;
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue ?? "");
  const text = value !== undefined ? value : internalValue;
  const inputRef = useRef<HTMLInputElement>(null);
  const suffixRef = useRef<HTMLSpanElement>(null);
  const [suffixWidth, setSuffixWidth] = useState(0);
  const isPassword = type === "password";
  const hasToggle = isPassword && showPasswordToggle && !props.disabled;
  const showClear = clearable && String(text ?? "").length > 0 && !props.disabled && !props.readOnly;
  const hasSuffix = Boolean(suffix) || hasToggle || showClear;

  useEffect(() => {
    const node = suffixRef.current;
    if (!node) {
      setSuffixWidth(0);
      return;
    }
    const measure = () => setSuffixWidth(node.getBoundingClientRect().width);
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasSuffix, suffix, showClear, hasToggle]);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    if (value === undefined) setInternalValue(event.target.value);
    onChange?.(event);
  }

  function clear() {
    const node = inputRef.current;
    if (node) {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
      setter?.call(node, "");
      node.dispatchEvent(new Event("input", { bubbles: true }));
      node.focus();
    } else if (value === undefined) {
      setInternalValue("");
    }
    onClear?.();
  }

  const field = (
    <input
      ref={inputRef}
      id={inputId}
      type={isPassword && passwordVisible ? "text" : type}
      className={`stackdiorama-input${error ? " stackdiorama-input--error" : success ? " stackdiorama-input--success" : ""} box-border block h-[2.875rem] w-full min-w-0 [border:0.09375rem_solid_var(--stackdiorama-border-2)] [border-radius:0.5625rem] [padding:0_0.875rem] placeholder:[color:var(--stackdiorama-faint)] text-[0.90625rem] max-[45rem]:text-[1rem] [font-family:inherit] [color:var(--stackdiorama-text)] [background:var(--stackdiorama-surface)] [transition:border-color_0.15s,box-shadow_0.15s] disabled:cursor-not-allowed ${icon ? "[padding-left:2.625rem]" : ""} ${hasSuffix ? "[padding-right:3rem]" : ""} ${className}`.trim()}
      aria-describedby={describedBy}
      aria-invalid={error ? true : ariaInvalid}
      style={customStyle({ height: "2.875rem", borderRadius: resolvedRadius ?? "0.5625rem", paddingLeft: icon ? "2.625rem" : "0.875rem", paddingRight: hasSuffix ? `${(suffixWidth + 20) / 16}rem` : "0.875rem", ...(error ? { borderColor: "var(--stackdiorama-danger)" } : success ? { borderColor: "var(--stackdiorama-teal)" } : null), ...style }, { color: optionalColor(color), background: safeBackground(gradientBackground ?? background), gradient: false }, style)}
      value={value}
      defaultValue={value === undefined ? defaultValue : undefined}
      onChange={handleChange}
      {...props}
      formAction={safeFormAction(formAction)}
    />
  );

  return (
    <div className={`block [font-family:var(--stackdiorama-font)] ${wrapperClassName}`.trim()} style={wrapperStyle}>
      {label ? (
        <label className={`mb-[0.375rem] block text-[0.8125rem] font-bold [color:var(--stackdiorama-text)] ${labelClassName}`.trim()} htmlFor={inputId}>
          {label}
        </label>
      ) : null}
      {icon || hasSuffix ? (
        <div className="relative">
          {icon ? (
              <span className="pointer-events-none absolute left-[0.8125rem] top-1/2 z-[1] flex h-[1.125rem] w-[1.125rem] -translate-y-1/2 items-center justify-center [color:var(--stackdiorama-faint)] [&>svg]:block [&>svg]:max-h-full [&>svg]:max-w-full" style={{ left: "0.8125rem", width: "1.125rem", height: "1.125rem" }} aria-hidden="true">
              {icon}
            </span>
          ) : null}
          {field}
          {hasSuffix ? (
            <span ref={suffixRef} className="absolute right-[0.375rem] top-1/2 flex -translate-y-1/2 items-center gap-[0.125rem]" style={{ right: "0.375rem", ...suffixStyle }}>
              {suffix}
              {showClear ? (
                <button
                  type="button"
                  className="inline-flex h-[2.25rem] w-[2.25rem] flex-none items-center justify-center rounded-[0.5625rem] border-none bg-transparent [color:var(--stackdiorama-muted)] hover:[background:var(--stackdiorama-surface-2)] hover:[color:var(--stackdiorama-text)]"
                  aria-label="Clear"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={clear}
                >
                  {clearIcon ?? <CloseIcon size="1rem" />}
                </button>
              ) : null}
              {hasToggle ? (
                <button
                  type="button"
                  className="inline-flex h-[2.25rem] w-[2.25rem] flex-none items-center justify-center rounded-[0.5625rem] border-none bg-transparent [color:var(--stackdiorama-muted)] hover:[background:var(--stackdiorama-surface-2)] hover:[color:var(--stackdiorama-text)]"
                  aria-label={passwordVisible ? "Hide password" : "Show password"}
                  onClick={() => { const next = !passwordVisible; setPasswordVisible(next); onPasswordVisibilityChange?.(next); }}
                >
                  {passwordVisible ? <EyeOffIcon size="1rem" /> : <EyeIcon size="1rem" />}
                </button>
              ) : null}
            </span>
          ) : null}
        </div>
      ) : (
        field
      )}
      {error ? (
        <span className="mt-[0.375rem] block text-[0.75rem] font-medium [color:var(--stackdiorama-danger)]" id={errorId} role="alert">
          {error}
        </span>
      ) : success && success !== true ? (
        <span className="mt-[0.375rem] block text-[0.75rem] font-medium [color:var(--stackdiorama-ok)]" id={successId}>
          {success}
        </span>
      ) : hintText ? (
        <span className="mt-[0.375rem] block text-[0.75rem] font-medium [color:var(--stackdiorama-muted)]" id={hintId}>
          {hintText}
        </span>
      ) : null}
      {children}
    </div>
  );
}

/** Space name for Input. */
export const TextField = Input;
export type TextFieldProps = InputProps;

export default Input;
