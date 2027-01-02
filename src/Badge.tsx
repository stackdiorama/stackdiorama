import type {
  CSSProperties,
  HTMLAttributes,
  MouseEventHandler,
  ReactNode,
} from "react";
import { customStyle, optionalColor, safeBackground, safeGradient, safeStyleValue } from "./customize";
import { CloseIcon } from "./Icons/CloseIcon";

// Space .badge tones: coral, teal, gold, slate, plus the neutral default.
// Dark variants switch the tint background (and gold text) exactly as Space.
const stackdioramaBadgeClasses: Record<string, string> = {
  // light-dark() resolves from color-scheme, which styles.css sets for
  // both [data-theme="dark"] and prefers-color-scheme (unless light is
  // forced), so tones stay correct with or without an explicit theme.
  coral:
    "[background:light-dark(#ffe9e9,#3a2326)] [color:light-dark(var(--stackdiorama-coral-dark,#c22e35),#ffa3a8)]",
  danger: "[background:light-dark(#fdecea,#3a2326)] [color:light-dark(#8c1d13,#f5a9a1)]",
  gold: "[background:light-dark(#fff1d6,#3a2e14)] [color:light-dark(#8a5a00,var(--stackdiorama-gold,#ffc145))]",
  orange: "[background:light-dark(#ffe8d8,#3a2a1a)] [color:light-dark(#9a4a12,#f2b183)]",
  teal: "[background:light-dark(#dff3ef,#17332e)] [color:light-dark(var(--stackdiorama-teal,#147a6b),#8fd8c8)]",
  slate: "[background:var(--stackdiorama-slate,#282d35)] [color:#fff]",
};

export type BadgeTone =
  "neutral" | "coral" | "orange" | "gold" | "teal" | "danger" | "slate";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  variant?: "soft" | "solid" | "outline";
  color?: string;
  background?: string;
  radius?: number | string;
  icon?: ReactNode;
  onRemove?: MouseEventHandler<HTMLButtonElement>;
  removeLabel?: string;
  removeIcon?: ReactNode;
  children: ReactNode;
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  gradientAngle?: number;
}

export function Badge({
  tone = "neutral",
  variant = "soft",
  color,
  background,
  radius,
  icon,
  onRemove,
  removeLabel,
  removeIcon,
  onClick,
  className = "",
  style,
  children,
  gradient,
  gradientFrom = "#ff5a5f",
  gradientVia,
  gradientTo = "#ff8a47",
  gradientAngle = 135,
  ...props
}: BadgeProps) {
  const solidBackground =
    gradient === false && background?.includes("linear-gradient")
      ? undefined
      : background;
  const custom: CSSProperties = {};
  if (variant === "solid") {
    custom.background =
      safeBackground(solidBackground ?? color ?? "var(--stackdiorama-coral-strong, #c22e35)");
    custom.color = optionalColor(solidBackground && color ? color : "#fff");
  } else if (variant === "outline") {
    custom.background = safeBackground(solidBackground ?? "transparent");
    custom.border = safeStyleValue(`0.0625rem solid ${color ?? "var(--stackdiorama-border)"}`);
    if (color) custom.color = optionalColor(color);
  } else {
    if (solidBackground) custom.background = safeBackground(solidBackground);
    if (color) custom.color = optionalColor(color);
  }
  const resolved = customStyle(custom, { radius }, undefined);
  if (
    gradient &&
    style?.background === undefined &&
    style?.backgroundColor === undefined &&
    style?.backgroundImage === undefined
  ) {
    resolved.background = safeGradient(`linear-gradient(${gradientAngle}deg, ${gradientFrom}${gradientVia ? `, ${gradientVia}` : ""}, ${gradientTo})`);
  }
  const finalStyle: CSSProperties = { ...resolved, ...style };

  return (
    <span
      {...props}
      onClick={onClick}
      role={props.role ?? (onClick ? "button" : undefined)}
      tabIndex={props.tabIndex ?? (onClick ? 0 : undefined)}
      onKeyDown={(event) => {
        props.onKeyDown?.(event);
        // Enter/Space on the nested remove button must not also
        // activate a clickable badge through keydown bubbling.
        if (event.target !== event.currentTarget) return;
        if (onClick && !event.defaultPrevented && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          event.currentTarget.click();
        }
      }}
      className={`stackdiorama-badge inline-flex items-center gap-[0.3125rem] rounded-[0.375rem] [padding:0.1875rem_0.5625rem] text-[0.6875rem] font-extrabold uppercase tracking-[0.03em] [background:var(--stackdiorama-surface-2,#eef0f3)] [color:var(--stackdiorama-muted,#68707d)] [font-family:var(--stackdiorama-font)] ${onClick ? "cursor-pointer" : ""} ${variant === "soft" ? (stackdioramaBadgeClasses[tone] ?? "") : ""} ${className}`.trim()}
      style={finalStyle}
    >
      {icon ? (
        <span
          aria-hidden="true"
          className="stackdiorama-badge-icon inline-flex shrink-0 items-center justify-center"
        >
          {icon}
        </span>
      ) : null}
      {children}
      {onRemove ? (
        <button
          type="button"
          aria-label={
            removeLabel ??
            (typeof children === "string" ? `Remove ${children}` : "Remove")
          }
          onClick={(event) => {
            event.stopPropagation();
            onRemove(event);
          }}
          className="stackdiorama-badge-remove inline-flex h-[0.875rem] w-[0.875rem] shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-current opacity-70 hover:opacity-100 focus-visible:[outline:0.125rem_solid_currentColor] focus-visible:[outline-offset:0.0625rem]"
        >
          {removeIcon ?? <CloseIcon size={9} />}
        </button>
      ) : null}
    </span>
  );
}

export default Badge;
