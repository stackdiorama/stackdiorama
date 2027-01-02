import { useRef, useState } from "react";
import type { ButtonHTMLAttributes, CSSProperties, MouseEvent, ReactNode } from "react";
import { customStyle, optionalColor, safeBackground, safeGradient, safeStyleValue } from "./customize";

export type SwitchVariant = "solid" | "outline" | "soft";
export type SwitchSize = "sm" | "md" | "lg";

export interface SwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "onToggle"> {
  /** Controlled state. Leave unset for uncontrolled use with `defaultChecked`. */
  checked?: boolean;
  /** Initial state when uncontrolled. */
  defaultChecked?: boolean;
  /** Accessible name, and the visible text when `showLabel` is set. */
  label?: string;
  onCheckedChange?: (checked: boolean) => void;
  /** Alias for onCheckedChange, matching the Space usage example. */
  onChange?: (checked: boolean) => void;
  /** Called with the next state on every toggle, like onCheckedChange. */
  onToggle?: (checked: boolean) => void;
  variant?: SwitchVariant;
  size?: SwitchSize;
  /** Checked track color. Defaults to the Space teal. */
  color?: string;
  /** Track background while unchecked, or while checked when no color or gradient is set. */
  background?: string;
  /** Fill the checked track with a gradient. Setting gradientFrom or gradientTo also enables it. */
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  /** Icon inside the thumb, shown in both states unless overridden below. */
  icon?: ReactNode;
  checkedIcon?: ReactNode;
  uncheckedIcon?: ReactNode;
  showLabel?: boolean;
  /** Visible label content. Takes precedence over `label` for display. */
  children?: ReactNode;
}

/* Space geometry: md is 52x30, thumb 24, inset 3, travel 22. */
const sizes = {
  sm: { width: 44, height: 26, thumb: 20 },
  md: { width: 52, height: 30, thumb: 24 },
  lg: { width: 60, height: 34, thumb: 28 },
} as const;

export function Switch({
  checked, defaultChecked = false, label, onCheckedChange, onChange, onToggle, onClick,
  variant = "solid", size = "md", color, background, gradient, gradientFrom, gradientTo, radius,
  icon, checkedIcon, uncheckedIcon, showLabel = false, children, disabled,
  className = "", style, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, ...props
}: SwitchProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultChecked);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isChecked = checked ?? uncontrolled;
  const { width, height, thumb } = sizes[size];
  const accent = color ?? "var(--stackdiorama-teal)";
  const gradientOn = gradient ?? (gradientFrom !== undefined || gradientTo !== undefined);
  const gradientFill = safeGradient(`linear-gradient(135deg, ${gradientFrom ?? "var(--stackdiorama-coral, #ff5a5f)"}, ${gradientTo ?? "var(--stackdiorama-orange, #ff8a47)"})`);

  const track: CSSProperties = { width: `${width / 16}rem`, height: `${height / 16}rem`, minWidth: `${width / 16}rem`, minHeight: `${height / 16}rem`, flex: "none", boxSizing: "border-box" };
  // A custom style width must move the thumb to the new end, not the size preset end.
  const customWidth = style?.width;
  const travel = customWidth !== undefined
    ? `calc(${typeof customWidth === "number" ? `${customWidth}px` : customWidth} - ${thumb / 16}rem - 0.375rem)`
    : `${(width - thumb - 6) / 16}rem`;
  let thumbBackground = "#fff";
  let iconColor = "var(--stackdiorama-muted)";
  if (variant === "outline") {
    track.padding = "0.0625rem";
    track.border = safeStyleValue(`0.125rem solid ${isChecked ? accent : "var(--stackdiorama-border-2)"}`);
    track.background = safeBackground(background ?? "transparent");
    if (isChecked && gradientOn) track.background = safeBackground(gradientFill);
    thumbBackground = isChecked ? accent : "var(--stackdiorama-border-2)";
    iconColor = isChecked ? "#fff" : "var(--stackdiorama-muted)";
  } else if (variant === "soft") {
    track.background = safeBackground(isChecked
      ? (gradientOn ? gradientFill : `color-mix(in srgb, ${accent} 24%, transparent)`)
      : (background ?? "color-mix(in srgb, var(--stackdiorama-border-2) 60%, transparent)"));
    thumbBackground = isChecked && !gradientOn ? accent : "#fff";
    iconColor = isChecked && !gradientOn ? "#fff" : accent;
  } else if (isChecked) {
    track.background = safeBackground(gradientOn ? gradientFill : (color ?? background ?? accent));
    iconColor = accent;
  } else {
    track.background = safeBackground(background ?? "var(--stackdiorama-border-2)");
  }

  const thumbIcon = isChecked ? (checkedIcon ?? icon) : (uncheckedIcon ?? icon);
  const visibleLabel = children ?? (showLabel ? label : undefined);
  const accessibleName = ariaLabelledBy
    ? undefined
    : (ariaLabel ?? label ?? (typeof children === "string" ? children : undefined));

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (disabled || event.defaultPrevented) return;
    const next = !isChecked;
    if (checked === undefined) setUncontrolled(next);
    onCheckedChange?.(next);
    onChange?.(next);
    onToggle?.(next);
  };

  const button = (
    <button
      {...props}
      ref={buttonRef}
      type="button"
      role="switch"
      aria-checked={isChecked}
      aria-label={accessibleName}
      aria-labelledby={ariaLabelledBy}
      disabled={disabled}
      data-state={isChecked ? "checked" : "unchecked"}
      data-variant={variant}
      data-size={size}
      className={`stackdiorama-switch [box-sizing:border-box] stackdiorama-switch--${variant} stackdiorama-switch--${size} relative flex flex-none items-center justify-start border-0 rounded-full p-[0.1875rem] cursor-pointer [background:var(--stackdiorama-border-2)] [transition:background_.2s,border-color_.2s] ${isChecked ? "stackdiorama-switch--checked [background:var(--stackdiorama-teal)]" : ""} ${disabled ? "stackdiorama-switch--disabled" : ""} ${className}`.trim()}
      style={customStyle(track, { radius }, style)}
      onClick={handleClick}
    >
      <span className="stackdiorama-switch__thumb flex flex-none [box-sizing:border-box] items-center justify-center rounded-full [box-shadow:0_0.125rem_0.375rem_rgba(0,0,0,.25)] [transition:transform_.2s_cubic-bezier(.25,1,.3,1),background_.2s]" aria-hidden="true"
        style={{
          width: `${thumb / 16}rem`, height: `${thumb / 16}rem`, background: safeBackground(thumbBackground), color: optionalColor(iconColor),
          borderRadius: typeof radius === "number" ? Math.max(radius - 3, 0) : (radius !== undefined && /^-?[\d.]+(px|rem|em|%)$/.test(radius.trim()) ? `calc(${radius.trim()} - 0.1875rem)` : undefined),
          transform: isChecked ? `translateX(${travel})` : "translateX(0)",
        }}>
        {thumbIcon ? (
          <span className="stackdiorama-switch__icon inline-flex items-center justify-center [&_svg]:block [&_svg]:h-full [&_svg]:w-full"
            style={{ width: `${Math.round(thumb * 0.6) / 16}rem`, height: `${Math.round(thumb * 0.6) / 16}rem`, fontSize: `${Math.round(thumb * 0.6) / 16}rem`, lineHeight: 1 }}>
            {thumbIcon}
          </span>
        ) : null}
      </span>
    </button>
  );
  if (visibleLabel === undefined || visibleLabel === null) return button;
  return (
    <span className={`stackdiorama-check stackdiorama-switch-field inline-flex items-center gap-[0.6875rem] text-[0.875rem] [color:var(--stackdiorama-text)] [font-family:var(--stackdiorama-font)] ${disabled ? "cursor-not-allowed" : ""}`.trim()}>
      {button}
      <span
        className={`stackdiorama-switch__label ${disabled ? "opacity-40" : "cursor-pointer"}`}
        onClick={(event) => {
          if (disabled) return;
          // The synthetic button click below is the one click ancestors
          // should see; letting this label click bubble too would fire
          // ancestor handlers twice for one toggle.
          event.stopPropagation();
          if ((event.target as HTMLElement).closest("a,button,input,select,textarea")) return;
          buttonRef.current?.click();
        }}
      >
        {visibleLabel}
      </span>
    </span>
  );
}

export default Switch;
