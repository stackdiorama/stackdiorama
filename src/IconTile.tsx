import { forwardRef, type ButtonHTMLAttributes, type CSSProperties, type ReactNode } from "react";
import { customStyle, type CustomizableProps, optionalColor, safeBackground, safeGradient, safeStyleValue } from "./customize";
import { safeFormAction } from "./safeHref";

export type IconTileVariant = "mono" | "original";

export interface IconTileProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color">,
    CustomizableProps {
  /** Icon node rendered above the label. */
  children?: ReactNode;
  /** Icon name shown under the icon. */
  label?: ReactNode;
  /**
   * Artwork mode. `original` paints the whole tile white with a black
   * label so original brand artwork stays readable in dark mode.
   */
  variant?: IconTileVariant;
  gradientVia?: string;
  gradientAngle?: number;
  attributes?: ButtonHTMLAttributes<HTMLButtonElement> &
    Record<`data-${string}`, string | number | boolean | undefined>;
}

/**
 * Selectable icon tile for icon galleries. The original-logo variant is
 * always a full white tile with a black name, in light and dark mode,
 * so original brand artwork stays readable; customization props and
 * `style` cannot repaint it. Mono tiles stay fully customizable.
 */
export const IconTile = forwardRef<HTMLButtonElement, IconTileProps>(function IconTile(
  {
    children,
    label,
    variant = "mono",
    color,
    background,
    gradient,
    gradientFrom,
    gradientTo,
    gradientVia,
    gradientAngle = 135,
    radius,
    className = "",
    style,
    type = "button",
    attributes,
    ...rest
  },
  ref,
) {
  const original = variant === "original";
  const base: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
    minHeight: "5.25rem",
    padding: "0.875rem 0.375rem 0.625rem",
    border: safeStyleValue(original
      ? "1px solid #e5e7eb"
      : "1px solid var(--stackdiorama-border, #e5e7eb)"),
    borderRadius: "0.75rem",
    background: safeBackground(original ? "#ffffff" : "var(--stackdiorama-surface, #ffffff)"),
    color: optionalColor(original ? "#000000" : "var(--stackdiorama-ink, #111827)"),
    cursor: safeStyleValue(rest.disabled ? "not-allowed" : "pointer"),
    opacity: rest.disabled ? 0.5 : undefined,
    font: "inherit",
  };
  const resolved = customStyle(base, {
    color: optionalColor(color),
    background: safeBackground(background),
    gradient,
    gradientFrom,
    gradientTo,
    radius:
      typeof radius === "number" && Number.isFinite(radius)
        ? `${radius / 16}rem`
        : radius,
  });
  if (gradient && (gradientVia !== undefined || gradientAngle !== 135)) {
    const angle = Number.isFinite(gradientAngle) ? gradientAngle : 135;
    const via = gradientVia ? `, ${gradientVia} 55%` : "";
    resolved.background =
      safeGradient(`linear-gradient(${angle}deg, ${gradientFrom ?? "var(--stackdiorama-coral, #ff5a5f)"}${via}, ` +
      `${gradientTo ?? "var(--stackdiorama-orange, #ff8a47)"})`);
  }
  const finalStyle: CSSProperties = original
    ? { ...resolved, ...style, background: "#ffffff", color: "#000000" }
    : { ...resolved, ...style };
  const labelColor = original ? "#000000" : (color ?? style?.color);
  return (
    <button
      ref={ref}
      type={type}
      {...attributes}
      {...rest}
      formAction={safeFormAction("formAction" in rest ? rest.formAction : attributes?.formAction)}
      className={`stackdiorama-icon-tile stackdiorama-icon-tile--${original ? "original" : "mono"} ${className}`.trim()}
      style={finalStyle}
    >
      {children}
      {label !== undefined && label !== null && (
        <small
          className="stackdiorama-icon-tile__label"
          style={{
            fontSize: "0.6875rem",
            lineHeight: 1.3,
            textAlign: "center",
            wordBreak: "break-word",
            color: optionalColor(labelColor ?? "var(--stackdiorama-muted, #6b7280)"),
          }}
        >
          {label}
        </small>
      )}
    </button>
  );
});

export default IconTile;
