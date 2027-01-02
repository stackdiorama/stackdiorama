import type {
  CSSProperties,
  HTMLAttributes,
  MouseEvent,
  ReactNode,
} from "react";
import { customStyle, optionalColor, safeBackground, safeStyleValue } from "./customize";
import { safeHref, safeRel } from "./safeHref";

export type EmptyStateVariant = "dashed" | "solid" | "filled" | "plain";
export type EmptyStateSize = "sm" | "md" | "lg";

const variantClasses: Record<EmptyStateVariant, string> = {
  dashed: "[border:1.5px_dashed_var(--stackdiorama-border-2)]",
  solid: "[border:1.5px_solid_var(--stackdiorama-border-2)]",
  filled:
    "[border:1.5px_solid_transparent] [background:var(--stackdiorama-surface-2)]",
  plain: "[border:1.5px_solid_transparent]",
};

// The "md" scale reproduces the original rendering exactly.
const sizeClasses: Record<
  EmptyStateSize,
  { root: string; icon: string; title: string; description: string }
> = {
  sm: {
    root: "[padding:1.5rem_1rem]",
    icon: "w-[3rem] h-[3rem] [margin-bottom:0.625rem] [&_svg]:w-[1.25rem] [&_svg]:h-[1.25rem]",
    title: "text-[0.875rem]",
    description: "text-[0.8125rem]",
  },
  md: {
    root: "[padding:2.125rem_1.25rem]",
    icon: "w-[3.75rem] h-[3.75rem] [margin-bottom:0.75rem] [&_svg]:w-[1.5rem] [&_svg]:h-[1.5rem]",
    title: "text-[0.96875rem]",
    description: "text-[0.84375rem]",
  },
  lg: {
    root: "[padding:3rem_1.75rem]",
    icon: "w-[4.5rem] h-[4.5rem] [margin-bottom:1rem] [&_svg]:w-[1.75rem] [&_svg]:h-[1.75rem]",
    title: "text-[1.125rem]",
    description: "text-[0.90625rem]",
  },
};

const alignClasses = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
} as const;

const descriptionMargins = {
  left: "[margin:0.375rem_0_1rem]",
  center: "[margin:0.375rem_auto_1rem]",
  right: "[margin:0.375rem_0_1rem_auto]",
} as const;

/**
 * Extends the standard div attributes (minus `title`, which is the
 * heading content here), so event handlers (onClick, onMouseEnter,
 * onFocus, ...), id, role, tabIndex, aria-* and data-* can be passed
 * directly. The `attributes` bag is kept for backwards compatibility;
 * direct props win over it, except onClick, where both handlers fire.
 */
export interface EmptyStateProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  /** Diameter of the round icon badge. */
  iconSize?: number | string;
  iconColor?: string;
  iconBackground?: string;
  /** Custom action slot; takes precedence over `actionLabel`. */
  action?: ReactNode;
  /** Label for the built-in action button or link. */
  actionLabel?: ReactNode;
  /** Renders the built-in action as a link instead of a button. */
  actionHref?: string;
  actionTarget?: string;
  actionDisabled?: boolean;
  /** Built-in action text color. Defaults to the on-coral token. */
  actionColor?: string;
  /** Built-in action background. Defaults to the coral token. */
  actionBackground?: string;
  /** Fires when the built-in action is activated. */
  onAction?: (
    event: MouseEvent<HTMLButtonElement | HTMLAnchorElement>,
  ) => void;
  /** Extra content rendered after the action. */
  children?: ReactNode;
  variant?: EmptyStateVariant;
  size?: EmptyStateSize;
  align?: "left" | "center" | "right";
  padding?: number | string;
  borderColor?: string;
  titleColor?: string;
  descriptionColor?: string;
  /** Custom attributes spread on the root element. */
  attributes?: HTMLAttributes<HTMLElement> &
    Record<`data-${string}`, string | number | boolean | undefined>;
  background?: string;
  color?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

export function EmptyState({
  title,
  description,
  icon,
  iconSize,
  iconColor,
  iconBackground,
  action,
  actionLabel,
  actionHref,
  actionTarget,
  actionDisabled = false,
  actionColor,
  actionBackground,
  onAction,
  children,
  variant = "dashed",
  size = "md",
  align = "center",
  padding,
  borderColor,
  titleColor,
  descriptionColor,
  attributes,
  background,
  color,
  radius,
  className = "",
  style,
  gradient,
  gradientFrom,
  gradientTo,
  ...rest
}: EmptyStateProps) {
  const scale = sizeClasses[size];
  const handleClick =
    attributes?.onClick || rest.onClick
      ? (event: MouseEvent<HTMLDivElement>) => {
          attributes?.onClick?.(event);
          rest.onClick?.(event);
        }
      : undefined;
  const actionStyle: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "0.5rem 1rem",
    border: 0,
    borderRadius: "0.5rem",
    background: safeBackground(actionBackground ?? "var(--stackdiorama-coral)"),
    color: optionalColor(actionColor ?? "var(--stackdiorama-on-coral, #fff)"),
    font: "inherit",
    fontSize: "0.84375rem",
    fontWeight: 600,
    textDecoration: "none",
    cursor: safeStyleValue(actionDisabled ? "not-allowed" : "pointer"),
    opacity: actionDisabled ? 0.55 : undefined,
  };
  const builtInAction =
    actionLabel == null ? null : safeHref(actionHref) && !actionDisabled ? (
      <a
        className="stackdiorama-empty__action hover:opacity-90"
        href={safeHref(actionHref)}
        target={actionTarget}
        rel={safeRel(actionTarget, undefined)}
        onClick={onAction}
        style={actionStyle}
      >
        {actionLabel}
      </a>
    ) : (
      <button
        type="button"
        className="stackdiorama-empty__action hover:opacity-90"
        disabled={actionDisabled}
        onClick={onAction}
        style={actionStyle}
      >
        {actionLabel}
      </button>
    );
  return (
    <div
      {...attributes}
      {...rest}
      className={`stackdiorama-empty stackdiorama-empty--${variant} stackdiorama-empty--${size} stackdiorama-empty--${align} ${alignClasses[align]} ${scale.root} ${variantClasses[variant]} rounded-[0.75rem] [color:var(--stackdiorama-text)] [font-family:var(--stackdiorama-font)]${handleClick ? " cursor-pointer" : ""} ${className} ${attributes?.className ?? ""}`.trim()}
      onClick={handleClick}
      style={customStyle(
        {
          ...attributes?.style,
          ...(gradient === false &&
          background === undefined &&
          typeof attributes?.style?.background === "string" &&
          attributes.style.background.includes("linear-gradient")
            ? { background: undefined }
            : null),
          ...(padding !== undefined ? { padding } : null),
          ...(borderColor !== undefined ? { borderColor: optionalColor(borderColor) } : null),
        },
        { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius },
        style,
      )}
    >
      {icon ? (
        <span
          className={`stackdiorama-empty__icon ${scale.icon} rounded-full [background:var(--stackdiorama-surface-2)] inline-flex items-center justify-center [color:var(--stackdiorama-faint)] [font-size:var(--stackdiorama-icon-lg)]`}
          aria-hidden="true"
          style={{
            width: iconSize,
            height: iconSize,
            color: optionalColor(iconColor),
            background: safeBackground(iconBackground),
          }}
        >
          {icon}
        </span>
      ) : null}
      <strong
        className={`stackdiorama-empty__title block ${scale.title}`}
        style={{ color: optionalColor(titleColor) }}
      >
        {title}
      </strong>
      {description ? (
        <p
          className={`stackdiorama-empty__description [color:var(--stackdiorama-muted)] ${scale.description} ${descriptionMargins[align]} [max-width:21.25rem] [line-height:1.6]`}
          style={{ color: optionalColor(descriptionColor) }}
        >
          {description}
        </p>
      ) : null}
      {action ?? builtInAction}
      {children}
    </div>
  );
}

export default EmptyState;
