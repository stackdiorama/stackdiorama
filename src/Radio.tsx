import type { ChangeEvent, CSSProperties, InputHTMLAttributes, ReactNode, Ref } from "react";
import { customStyle, optionalColor, safeBackground } from "./customize";

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** Label content. Takes precedence over children. */
  label?: ReactNode;
  /** Label content, used when label is not set. */
  children?: ReactNode;
  /** Checked border and dot color. Defaults to the Space coral. */
  color?: string;
  /** Dot size in pixels at a 16px root; rendered in rem so it scales. */
  size?: number;
  /** Called with the next checked value, after onChange. */
  onCheckedChange?: (checked: boolean) => void;
  /** Ref to the underlying input element. */
  ref?: Ref<HTMLInputElement>;
  /** Class for the input itself. className styles the wrapping label row. */
  inputClassName?: string;
  /** Style for the input itself. style styles the wrapping label row. */
  inputStyle?: CSSProperties;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
}
export function Radio({
  label, children, color, size, onChange, onCheckedChange, ref,
  className = "", style, inputClassName = "", inputStyle,
  background, gradient, gradientFrom, gradientTo, radius, disabled, ...props
}: RadioProps) {
  const text = label ?? children;
  const inputBoxStyle = {
    "--stackdiorama-check-color": safeBackground(color ?? "var(--stackdiorama-coral, #ff5a5f)"),
    accentColor: optionalColor(color ?? "var(--stackdiorama-coral, #ff5a5f)"),
    ...(size !== undefined && Number.isFinite(size) && size > 0
      ? { "--stackdiorama-check-size": `${size / 16}rem` }
      : null),
    ...inputStyle,
  } as CSSProperties;

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange?.(event);
    onCheckedChange?.(event.target.checked);
  }

  return (
    <label className={`stackdiorama-check stackdiorama-check--radio flex items-start gap-[0.6875rem] p-[0.625rem_0.75rem] rounded-[0.5625rem] min-h-[2.75rem] text-[0.875rem] [font-family:var(--stackdiorama-font)] ${disabled ? "cursor-not-allowed [color:var(--stackdiorama-muted)]" : "cursor-pointer [color:var(--stackdiorama-text)] hover:[background:var(--stackdiorama-surface-2)]"} ${className}`.trim()} style={customStyle(undefined, { background: safeBackground(background), gradient, gradientFrom, gradientTo, radius }, style)}>
      <input
        {...props}
        type="radio"
        disabled={disabled}
        className={inputClassName || undefined}
        style={inputBoxStyle}
        ref={ref}
        onChange={handleChange}
      />
      {text !== undefined && text !== null ? <span>{text}</span> : null}
    </label>
  );
}

export default Radio;
