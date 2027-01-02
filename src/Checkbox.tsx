import type { ChangeEvent, CSSProperties, InputHTMLAttributes, ReactNode, Ref } from "react";
import { customStyle, optionalColor, safeBackground } from "./customize";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** Label content. Takes precedence over children. */
  label?: ReactNode;
  /** Label content, used when label is not set. */
  children?: ReactNode;
  /** Checked and indeterminate fill and border color. Defaults to the Space coral. */
  color?: string;
  /** Box size in pixels at a 16px root; rendered in rem so it scales. Defaults to 22. */
  size?: number;
  indeterminate?: boolean;
  /** Called with the next checked value, after onChange. */
  onCheckedChange?: (checked: boolean) => void;
  /** Ref to the underlying input element. */
  ref?: Ref<HTMLInputElement>;
  /** Class for the box itself. className styles the wrapping label row. */
  inputClassName?: string;
  /** Style for the box itself. style styles the wrapping label row. */
  inputStyle?: CSSProperties;
  /** Label row background, used while the gradient is disabled. */
  background?: string;
  /** Enables the label row background gradient. */
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  /** Label row corner radius. Use inputStyle to restyle the box radius. */
  radius?: number | string;
}

export function Checkbox({
  label, children, color, size, indeterminate, onChange, onCheckedChange, ref,
  className = "", style, inputClassName = "", inputStyle,
  background, gradient, gradientFrom, gradientTo, radius, disabled,
  "aria-checked": ariaChecked, ...props
}: CheckboxProps) {
  const text = label ?? children;
  const boxStyle = {
    "--stackdiorama-check-color": safeBackground(color ?? "var(--stackdiorama-coral, #ff5a5f)"),
    accentColor: optionalColor(color ?? "var(--stackdiorama-coral, #ff5a5f)"),
    // Indeterminate is orange in the old Space, unless a color is set.
    ...(indeterminate && color !== undefined
      ? { "--stackdiorama-orange": safeBackground(color) }
      : null),
    ...(size !== undefined ? { "--stackdiorama-check-size": `${size / 16}rem` } : null),
    ...inputStyle,
  } as CSSProperties;

  function setRef(node: HTMLInputElement | null) {
    if (node) node.indeterminate = Boolean(indeterminate);
    if (typeof ref === "function") return ref(node);
    if (ref) ref.current = node;
    return undefined;
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange?.(event);
    onCheckedChange?.(event.target.checked);
  }

  return (
    <label
      className={`stackdiorama-check flex items-start gap-[0.6875rem] p-[0.625rem_0.75rem] rounded-[0.5625rem] min-h-[2.75rem] text-[0.875rem] [font-family:var(--stackdiorama-font)] ${disabled ? "cursor-not-allowed [color:var(--stackdiorama-muted)]" : "cursor-pointer [color:var(--stackdiorama-text)] hover:[background:var(--stackdiorama-surface-2)]"} ${className}`.trim()}
      style={customStyle(undefined, { background: safeBackground(background), gradient, gradientFrom, gradientTo, radius }, style)}
    >
      <input
        {...props}
        type="checkbox"
        disabled={disabled}
        aria-checked={ariaChecked ?? (indeterminate ? "mixed" : undefined)}
        className={inputClassName || undefined}
        style={boxStyle}
        ref={setRef}
        onChange={handleChange}
      />
      {text !== undefined && text !== null ? <span>{text}</span> : null}
    </label>
  );
}

export default Checkbox;
