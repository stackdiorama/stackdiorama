import type {
  ButtonHTMLAttributes,
  CSSProperties,
  ReactNode,
  Ref,
} from "react";
import { customStyle, optionalColor, safeBackground, safeGradient, safeStyleValue } from "./customize";
import { safeFormAction } from "./safeHref";

export type ButtonVariant =
  | "solid"
  | "primary"
  | "secondary"
  | "bordered"
  | "outline"
  | "ghost"
  | "gradient"
  | "danger"
  | "soft";
export type ButtonTone = "coral" | "orange" | "gold" | "teal" | "slate" | "danger";
export type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl";

/**
 * Every native button attribute and event handler (onClick, onFocus,
 * aria-*, data-*, form*, name, value, title, ...) is forwarded to the
 * underlying <button>. `type` defaults to "button".
 *
 * Color precedence, highest first: `style`, then the explicit props
 * below, then the variant/tone defaults.
 *
 * - `color` is the accent color: the surface of solid/danger/soft, the
 *   border and text of bordered/outline/secondary/ghost, and the first
 *   gradient stop when a gradient is active and `gradientFrom` is unset.
 *   When `background` replaces the accent surface of a solid, danger,
 *   soft, or gradient-off button, `color` becomes the text color
 *   instead, so both props stay effective together.
 * - `textColor` always sets the text color and wins over `color`.
 * - `background` replaces the variant surface while no gradient is
 *   active. It is ignored while a gradient is active; use
 *   `gradient={false}` (or `style.background`) to force a flat surface.
 * - `gradient` turns the gradient on or off for any variant. The
 *   gradient variant enables it by default; `gradient={false}` renders
 *   that variant as a solid button. `gradientFrom`/`gradientTo` alone
 *   do not enable it. The variant border is kept under a gradient.
 * - `borderColor`/`borderWidth` set the border independently of
 *   `color`; setting either one shows a border on any variant.
 * - `radius` wins over `pill`; `style` wins over every prop above.
 */
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual variant. "primary" is an alias of "solid". */
  variant?: ButtonVariant;
  /** Accent palette used when `color` is not set. */
  tone?: ButtonTone;
  size?: ButtonSize;
  /** Disables the button, sets aria-busy, and shows the spinner. */
  loading?: boolean;
  /** Custom loading indicator. Replaces the default spinner. */
  spinner?: ReactNode;
  /** Single icon; placed by `iconPosition`. Prefer leftIcon/rightIcon. */
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  /** Icon before the label. Wins over `icon` on the left side. */
  leftIcon?: ReactNode;
  /** Icon after the label. Wins over `icon` on the right side. */
  rightIcon?: ReactNode;
  color?: string;
  /** Text color. Wins over the text color implied by `color`. */
  textColor?: string;
  background?: string;
  borderColor?: string;
  borderWidth?: number | string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  gradientAngle?: number;
  radius?: number | string;
  /** Fully rounded corners, unless `radius` is set. */
  pill?: boolean;
  fullWidth?: boolean;
  children?: ReactNode;
  /** Forwarded to the <button> element (React 19 ref-as-prop). */
  ref?: Ref<HTMLButtonElement>;
}

const toneBackground: Record<ButtonTone, string> = {
  coral: "var(--stackdiorama-coral)",
  orange: "var(--stackdiorama-orange)",
  gold: "var(--stackdiorama-gold)",
  teal: "var(--stackdiorama-teal)",
  slate: "var(--stackdiorama-slate)",
  danger: "#d92d20",
};
const toneText: Record<ButtonTone, string> = {
  coral: "#fff",
  orange: "#fff",
  gold: "#4a3200",
  teal: "#fff",
  slate: "#fff",
  danger: "#fff",
};
const borderedText: Record<ButtonTone, string> = {
  coral: "var(--stackdiorama-coral-dark)",
  orange: "#c75112",
  gold: "#8a5a00",
  teal: "var(--stackdiorama-teal)",
  slate: "var(--stackdiorama-text)",
  danger: "#d92d20",
};
const sizeClasses: Record<ButtonSize, string> = {
  xs: "h-[2rem] [padding:0_0.75rem] text-[0.78125rem] rounded-[0.4375rem]",
  sm: "h-[2.375rem] [padding:0_0.875rem] text-[0.84375rem] rounded-[0.5625rem]",
  md: "h-[2.75rem] [padding:0_1.125rem] text-[0.90625rem] rounded-[0.5625rem]",
  lg: "h-[3.25rem] [padding:0_1.625rem] text-[1rem] rounded-[0.6875rem]",
  xl: "h-[3.75rem] [padding:0_2rem] text-[1.0625rem] rounded-[0.75rem]",
};

export function Button({
  variant = "solid",
  tone,
  size = "md",
  loading = false,
  spinner,
  icon,
  iconPosition = "left",
  leftIcon,
  rightIcon,
  color,
  textColor,
  background,
  borderColor,
  borderWidth,
  gradient,
  gradientFrom,
  gradientVia,
  gradientTo,
  gradientAngle = 120,
  radius,
  pill = false,
  fullWidth,
  disabled,
  className = "",
  style,
  children,
  type = "button",
  formAction,
  ref,
  "aria-busy": ariaBusy,
  ...props
}: ButtonProps) {
  const resolved = variant === "primary" ? "solid" : variant;
  const resolvedTone: ButtonTone =
    tone ?? (resolved === "danger" ? "danger" : "coral");
  const gradientActive =
    gradient === true || (resolved === "gradient" && gradient !== false);
  const accent = color ?? toneBackground[resolvedTone];
  // `background` replaces the accent surface, so `color` is free to act
  // as the text color in that combination instead of being dropped.
  const accentText =
    !gradientActive && background !== undefined ? color : undefined;

  const custom: CSSProperties = {
    borderRadius: typeof radius === "number" ? `${radius / 16}rem` : radius ?? (pill ? "62.4375rem" : undefined),
    width: fullWidth ? "100%" : undefined,
    // Loading is busy, not disabled-looking: keep full opacity and a
    // wait cursor even though the button is natively disabled. An
    // explicit `style` still wins over both.
    cursor: safeStyleValue(loading ? "wait" : undefined),
    opacity: loading && !disabled ? 1 : undefined,
  };
  let variantBorder: string | undefined;
  if (resolved === "solid" || resolved === "danger" || resolved === "gradient") {
    custom.background = safeBackground(accent);
    custom.color = optionalColor(textColor ?? accentText ?? toneText[resolvedTone]);
  } else if (resolved === "bordered") {
    custom.background = "transparent";
    variantBorder =
      color ??
      (resolvedTone === "slate"
        ? "var(--stackdiorama-text)"
        : toneBackground[resolvedTone]);
    custom.color = optionalColor(textColor ?? color ?? borderedText[resolvedTone]);
  } else if (resolved === "soft") {
    custom.background = safeBackground(color ?? "#ffe9e9");
    custom.color =
      optionalColor(textColor ?? accentText ?? "var(--stackdiorama-coral-dark)");
  } else if (resolved === "secondary") {
    custom.background = "var(--stackdiorama-surface)";
    variantBorder = color ?? "var(--stackdiorama-border-2)";
    custom.color = optionalColor(textColor ?? color ?? "var(--stackdiorama-text)");
  } else if (resolved === "outline") {
    custom.background = "transparent";
    variantBorder = color ?? "var(--stackdiorama-border-2)";
    custom.color = optionalColor(textColor ?? color ?? "var(--stackdiorama-text)");
  } else if (resolved === "ghost") {
    custom.background = "transparent";
    custom.color = optionalColor(textColor ?? color ?? "var(--stackdiorama-muted)");
  }
  if (
    borderColor !== undefined ||
    borderWidth !== undefined ||
    variantBorder !== undefined
  ) {
    const width =
      borderWidth === undefined
        ? resolved === "bordered"
          ? "0.09375rem"
          : "0.0625rem"
        : typeof borderWidth === "number"
          ? `${borderWidth / 16}rem`
          : borderWidth;
    custom.border = safeStyleValue(`${width} solid ${borderColor ?? variantBorder ?? "transparent"}`);
  }
  if (gradientActive) {
    // Only the surface and its default text color change; the variant
    // border computed above is kept.
    custom.background = safeGradient(`linear-gradient(${gradientAngle}deg, ${gradientFrom ?? accent}, ${gradientVia ?? "var(--stackdiorama-orange)"} 55%, ${gradientTo ?? "var(--stackdiorama-gold)"})`);
    custom.color = optionalColor(textColor ?? "#fff");
  }

  const leftIconNode =
    leftIcon ?? (iconPosition === "left" ? icon : undefined);
  const rightIconNode =
    rightIcon ?? (iconPosition === "right" ? icon : undefined);
  const hasChildren =
    children !== undefined && children !== null && children !== false;

  return (
    <button
      ref={ref}
      {...props}
      formAction={safeFormAction(formAction)}
      type={type}
      data-variant={resolved}
      data-tone={resolvedTone}
      data-loading={loading || undefined}
      className={`stackdiorama-button stackdiorama-button--${resolved}${loading ? " stackdiorama-button--loading" : ""} relative inline-flex items-center justify-center gap-[0.5rem] [border:0.0625rem_solid_transparent] font-bold cursor-pointer no-underline [transition:all_.16s_ease] [font-family:var(--stackdiorama-font)] ${sizeClasses[size]} ${className}`.trim()}
      style={customStyle(
        custom,
        // The `gradient` key is deliberately omitted: customStyle
        // treats gradient:false as "strip any gradient background",
        // which would erase the gradient computed above, and
        // gradient:true would replace it with the shared default
        // stops, losing gradientVia/gradientAngle/tone. `background`
        // only applies while no gradient is active, and `style`
        // still wins over everything.
        { background: safeBackground(gradientActive ? undefined : background) },
        style,
      )}
      disabled={disabled || loading}
      aria-busy={loading ? true : ariaBusy}
    >
      {loading ? (
        (spinner ?? (
          <span
            className="stackdiorama-spinner w-[1.0625rem] h-[1.0625rem] flex-none rounded-full [animation:stackdiorama-spin_.7s_linear_infinite]"
            style={{
              border:
                "0.15625rem solid color-mix(in srgb, currentColor 35%, transparent)",
              borderTopColor: "currentColor",
            }}
            aria-hidden="true"
          />
        ))
      ) : (
        leftIconNode
      )}
      {hasChildren ? (
        <span className="stackdiorama-button__label">{children}</span>
      ) : null}
      {!loading ? rightIconNode : null}
    </button>
  );
}

export default Button;
