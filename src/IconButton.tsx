import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";
import { customStyle, optionalColor, safeBackground, safeGradient } from "./customize";
import { safeFormAction } from "./safeHref";

export type IconButtonVariant = "solid" | "outline" | "ghost" | "soft" | "gradient";
export type IconButtonSize = "sm" | "md" | "lg";

export interface IconButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible name; falls back to `aria-label` when omitted. */
  label?: string;
  variant?: IconButtonVariant;
  /** Square size: a named size or pixels. Space default is 44. */
  size?: IconButtonSize | number;
  color?: string;
  textColor?: string;
  radius?: number | string;
  round?: boolean;
  /** Notification dot in the top-right corner. */
  dot?: boolean;
  /** Icon content. Alias for children. */
  icon?: ReactNode;
  gradientVia?: string;
  gradientAngle?: number;
  gradientFrom?: string;
  gradientTo?: string;
  background?: string;
  gradient?: boolean;
  /** Custom attributes spread on the button, including data-*. Handlers
   * in here fire in addition to the same top-level handler props. */
  attributes?: ButtonHTMLAttributes<HTMLButtonElement> &
    Record<`data-${string}`, string | number | boolean | undefined>;
}

/** Compose same-name handlers from `attributes` and top-level props. */
function mergeButtonProps(
  attributes: IconButtonProps["attributes"],
  props: ButtonHTMLAttributes<HTMLButtonElement>,
): ButtonHTMLAttributes<HTMLButtonElement> {
  const merged: Record<string, unknown> = { ...attributes, ...props };
  for (const key of Object.keys(attributes ?? {})) {
    const fromAttributes = (attributes as Record<string, unknown>)[key];
    const fromProps = (props as Record<string, unknown>)[key];
    if (typeof fromAttributes === "function" && typeof fromProps === "function") {
      merged[key] = (event: unknown) => {
        (fromAttributes as (e: unknown) => void)(event);
        (fromProps as (e: unknown) => void)(event);
      };
    }
  }
  merged.formAction = safeFormAction(merged.formAction);
  delete merged.className;
  delete merged.style;
  delete merged.type;
  return merged as ButtonHTMLAttributes<HTMLButtonElement>;
}

export function IconButton({
  label,
  variant = "outline",
  size = "md",
  color,
  textColor,
  radius,
  round = false,
  dot = false,
  gradientFrom,
  gradientVia,
  gradientTo,
  gradientAngle = 120,
  attributes,
  className = "",
  style,
  icon,
  children,
  type = "button",
  background,
  gradient,
  "aria-label": ariaLabel,
  title,
  ...props
}: IconButtonProps) {
  const accessibleLabel = label ?? ariaLabel ?? attributes?.["aria-label"];
  const pixels =
    typeof size === "number"
      ? Number.isFinite(size) && size > 0
        ? size
        : 44
      : { sm: 38, md: 44, lg: 52 }[size];
  const gradientActive =
    gradient === true || (variant === "gradient" && gradient !== false);
  const dimension = `${pixels / 16}rem`;
  const custom: CSSProperties = {
    width: dimension,
    height: dimension,
    minWidth: dimension,
    minHeight: dimension,
    padding: 0,
    flex: "none",
    aspectRatio: "1",
    borderRadius: round ? "50%" : typeof radius === "number" ? `${radius / 16}rem` : radius ?? "0.5625rem",
    color: optionalColor(textColor),
  };
  const angle = Number.isFinite(gradientAngle) ? gradientAngle : 120;
  if (gradientActive) {
    custom.background = safeGradient(`linear-gradient(${angle}deg, ${gradientFrom ?? "var(--stackdiorama-coral)"}, ${gradientVia ?? "var(--stackdiorama-orange)"} 55%, ${gradientTo ?? "var(--stackdiorama-gold)"})`);
    custom.borderColor = "transparent";
    custom.color = optionalColor(textColor ?? "#fff");
  } else if (variant === "solid") {
    custom.background = safeBackground(color ?? "var(--stackdiorama-coral)");
    custom.borderColor = optionalColor(color ?? "var(--stackdiorama-coral)");
    custom.color = optionalColor(textColor ?? "#fff");
  } else if (variant === "soft") {
    custom.background = safeBackground(background ?? "var(--stackdiorama-surface-2)");
    custom.borderColor = "transparent";
    custom.color = optionalColor(textColor ?? color ?? "var(--stackdiorama-text)");
  } else if (variant === "ghost") {
    custom.background = "transparent";
    custom.borderColor = "transparent";
    custom.color = optionalColor(textColor ?? color ?? "var(--stackdiorama-text)");
  } else {
    custom.background = "var(--stackdiorama-surface)";
    custom.borderColor = optionalColor(color ?? "var(--stackdiorama-border-2)");
    custom.color = optionalColor(textColor ?? color ?? "var(--stackdiorama-text)");
  }
  const solidBackground =
    gradient === false &&
    typeof background === "string" &&
    background.includes("linear-gradient")
      ? undefined
      : background;
  return (
    <button
      {...mergeButtonProps(attributes, props)}
      type={type}
      aria-label={accessibleLabel}
      title={title ?? attributes?.title ?? accessibleLabel}
      data-variant={variant}
      className={`stackdiorama-icon-btn stackdiorama-icon-btn--${variant} relative inline-flex items-center justify-center [border:0.0625rem_solid_var(--stackdiorama-border-2)] cursor-pointer disabled:cursor-not-allowed disabled:opacity-45 [transition:all_.16s_ease] [font-family:var(--stackdiorama-font)] ${attributes?.className ?? ""} ${className}`.trim()}
      style={customStyle(
        {
          ...attributes?.style,
          ...Object.fromEntries(
            Object.entries(custom).filter(([, value]) => value !== undefined),
          ),
        },
        // Omit `gradient`: customStyle treats gradient:false as "strip
        // any gradient background", which would erase the gradient
        // computed above (variant="gradient" rendered solid coral).
        // `background` only applies while no gradient is active, and
        // explicit `style` still wins.
        { background: safeBackground(gradientActive ? undefined : solidBackground) },
        style,
      )}
    >
      {icon ?? children}
      {dot ? (
        <span
          aria-hidden="true"
          className="absolute top-[0.5rem] right-[0.5rem] w-[0.5rem] h-[0.5rem] rounded-full [background:var(--stackdiorama-coral)] [border:0.125rem_solid_var(--stackdiorama-surface)]"
        />
      ) : null}
    </button>
  );
}

export default IconButton;
