import { useState } from "react";
import type { CSSProperties, HTMLAttributes, MouseEvent, ReactNode } from "react";
import { CloseIcon } from "./Icons/CloseIcon";

import { customStyle, optionalColor, safeBackground, safeStyleValue } from "./customize";
import { safeHref, safeRel } from "./safeHref";

export type BannerTone = "info" | "success" | "warning" | "danger" | "neutral" | "promo";
export type BannerVariant = "soft" | "solid" | "outline";
export type BannerSize = "sm" | "md" | "lg";

export interface BannerAction {
  label: ReactNode;
  onClick?: (event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  href?: string;
  target?: string;
  /** Link rel; defaults to "noreferrer" when target is "_blank". */
  rel?: string;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

export interface BannerProps {
  tone?: BannerTone;
  variant?: BannerVariant;
  size?: BannerSize;
  title?: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  iconClassName?: string;
  iconStyle?: CSSProperties;
  /** Primary call to action, rendered as a button or link. */
  action?: BannerAction;
  /** Custom action slot; takes precedence over `action`. */
  actions?: ReactNode;
  /** Controlled visibility. Leave unset for internal dismiss state. */
  open?: boolean;
  defaultOpen?: boolean;
  dismissible?: boolean;
  dismissLabel?: string;
  closeIcon?: ReactNode;
  onDismiss?: (event: MouseEvent<HTMLButtonElement>) => void;
  /** Alias for onDismiss; both fire when both are set. */
  onClose?: (event: MouseEvent<HTMLButtonElement>) => void;
  /** Fires with false when the banner is dismissed. */
  onOpenChange?: (open: boolean) => void;
  onAction?: (event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  /** Click on the banner body; the action and dismiss controls do not trigger it. */
  onClick?: (event: MouseEvent<HTMLDivElement>) => void;
  align?: "left" | "center";
  sticky?: boolean;
  color?: string;
  background?: string;
  radius?: number | string;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  className?: string;
  style?: CSSProperties;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

const toneClasses: Record<BannerTone, string> = {
  // light-dark() follows color-scheme: [data-theme="dark"] and
  // prefers-color-scheme both apply, [data-theme="light"] forces light.
  info: "[background:light-dark(#EFF6FF,#16283A)] [color:light-dark(#17507E,#A9CFF5)]",
  success: "[background:light-dark(#E7F5F1,#12302A)] [color:light-dark(#0B4F45,#8FD8C8)]",
  warning: "[background:light-dark(#FFF6E5,#33270F)] [color:light-dark(#7A4A00,#F2CE8A)]",
  danger: "[background:light-dark(#FDECEA,#361A17)] [color:light-dark(#8C1D13,#F5A9A1)]",
  neutral: "[background:var(--stackdiorama-surface-2,#F2F4F7)] [color:var(--stackdiorama-text,#282D35)]",
  promo: "[background:light-dark(#FFE9E9,#361A17)] [color:light-dark(#8C1D13,#F5A9A1)]",
};

const toneBorders: Record<BannerTone, string> = {
  info: "light-dark(#BFD9F5,#2A4A66)",
  success: "light-dark(#A9DCD2,#1E4A42)",
  warning: "light-dark(#F2D492,#5A4318)",
  danger: "light-dark(#F5B8B2,#5E2B27)",
  neutral: "var(--stackdiorama-border, #e4e7ec)",
  promo: "light-dark(#F5B8B2,#5E2B27)",
};

const toneColors: Record<BannerTone, string> = {
  info: "#147A6B",
  success: "#12805c",
  warning: "#b54708",
  danger: "#d92d20",
  neutral: "#282D35",
  promo: "var(--stackdiorama-coral-strong, #C22E35)",
};

const sizeStyles: Record<BannerSize, {
  padding: string; fontSize: string; titleSize: string; iconSize: string; actionPadding: string;
}> = {
  sm: { padding: "0.625rem 0.75rem", fontSize: "0.78125rem", titleSize: "0.8125rem", iconSize: "1.125rem", actionPadding: "0.375rem 0.75rem" },
  md: { padding: "0.875rem 1rem", fontSize: "0.84375rem", titleSize: "0.875rem", iconSize: "1.25rem", actionPadding: "0.5rem 1rem" },
  lg: { padding: "1.125rem 1.25rem", fontSize: "0.9375rem", titleSize: "1rem", iconSize: "1.5rem", actionPadding: "0.625rem 1.25rem" },
};

export function Banner({
  tone = "info", variant = "soft", size = "md", title, description, icon, iconClassName = "", iconStyle,
  action, actions,
  open, defaultOpen = true, dismissible = false, dismissLabel = "Dismiss banner",
  closeIcon, onDismiss, onClose, onOpenChange, onAction, onClick, align = "left", sticky = false,
  color, background, radius = "0.625rem", children, attributes, className = "", style, gradient, gradientFrom, gradientTo,
}: BannerProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const visible = open ?? internalOpen;
  if (!visible) return null;

  const {
    className: attributesClassName, style: attributesStyle, role: attributesRole,
    onClick: attributesOnClick, onKeyDown: attributesOnKeyDown,
    tabIndex: attributesTabIndex, "aria-label": attributesLabel, ...restAttributes
  } = attributes ?? {};
  const accent = color ?? toneColors[tone];
  const solid = variant === "solid";
  const outline = variant === "outline";
  const metrics = sizeStyles[size];
  const dismiss = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    if (open === undefined) setInternalOpen(false);
    onDismiss?.(event);
    onClose?.(event);
    onOpenChange?.(false);
  };
  const runAction = (event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    event.stopPropagation();
    if (action?.disabled) {
      event.preventDefault();
      return;
    }
    action?.onClick?.(event);
    onAction?.(event);
  };
  const handleClick = attributesOnClick || onClick
    ? (event: MouseEvent<HTMLDivElement>) => {
        attributesOnClick?.(event);
        onClick?.(event);
      }
    : undefined;
  const actionStyle: CSSProperties = {
    flex: "none", fontWeight: 600, borderRadius: "0.5rem", padding: metrics.actionPadding,
    background: safeBackground(solid ? "#fff" : accent), color: optionalColor(solid ? accent : "#fff"),
    ...(action?.disabled ? { opacity: 0.55, cursor: "not-allowed" } : null),
    ...action?.style,
  };

  return (
    <div
      {...restAttributes}
      className={`stackdiorama-banner ${!solid ? toneClasses[tone] : ""} [font-family:var(--stackdiorama-font)] flex [gap:var(--stackdiorama-space-3)] stackdiorama-banner--${tone} stackdiorama-banner--${variant} stackdiorama-banner--${size} stackdiorama-banner--${align}${handleClick ? " cursor-pointer" : ""} ${attributesClassName ?? ""} ${className}`.trim()}
      role={attributesRole ?? (tone === "danger" ? "alert" : "region")}
      aria-label={attributesLabel ?? (typeof title === "string" ? title : undefined)}
      tabIndex={attributesTabIndex ?? (handleClick ? 0 : undefined)}
      onClick={handleClick}
      onKeyDown={(event) => {
        attributesOnKeyDown?.(event);
        if (
          handleClick && event.target === event.currentTarget &&
          !event.defaultPrevented && (event.key === "Enter" || event.key === " ")
        ) {
          event.preventDefault();
          event.currentTarget.click();
        }
      }}
      style={customStyle({
        display: "flex", gap: "0.75rem", flexWrap: "wrap",
        justifyContent: align === "center" ? "center" : "flex-start",
        textAlign: align, padding: metrics.padding,
        fontSize: metrics.fontSize, lineHeight: 1.55,
        border: safeStyleValue(`1px solid ${solid ? "transparent" : outline ? accent : color ?? toneBorders[tone]}`),
        ...(sticky ? { position: "sticky" as const, top: 0, zIndex: 40 } : null),
      }, {
        color: optionalColor(solid && !background ? "#fff" : color),
        background: safeBackground(background ?? (solid ? accent : outline ? "transparent" : undefined)),
        gradient, gradientFrom, gradientTo, radius,
      }, { ...attributesStyle, ...style })}
    >
      {icon ? (
        <span className={`stackdiorama-banner__icon ${iconClassName}`.trim()} aria-hidden="true"
          style={{ display: "inline-flex", flex: "none", marginTop: "0.0625rem", fontSize: metrics.iconSize, color: optionalColor(solid ? "#fff" : "inherit"), ...iconStyle }}>
          {icon}
        </span>
      ) : null}
      <div className="flex-1 min-w-[0]" style={{ flex: align === "center" ? "0 1 auto" : "1 1 12.5rem", minWidth: 0 }}>
        {title ? <strong className="m-0" style={{ display: "block", fontSize: metrics.titleSize }}>{title}</strong> : null}
        {description ? <div className="m-0">{description}</div> : null}
        {children ? <div className="m-0">{children}</div> : null}
      </div>
      {actions ?? (action ? (
        action.href ? (
          <a className={`stackdiorama-banner__action ${action.className ?? ""}`.trim()}
            href={action.disabled ? undefined : safeHref(action.href)} target={action.target}
            rel={safeRel(action.target, action.rel)}
            aria-label={action.ariaLabel} aria-disabled={action.disabled || undefined}
            onClick={runAction}
            style={{ textDecoration: "none", ...actionStyle }}>
            {action.label}
          </a>
        ) : (
          <button type="button" className={`stackdiorama-banner__action ${action.className ?? ""}`.trim()}
            disabled={action.disabled} aria-label={action.ariaLabel} onClick={runAction}
            style={{ font: "inherit", border: 0, cursor: safeStyleValue(action.disabled ? "not-allowed" : "pointer"), ...actionStyle }}>
            {action.label}
          </button>
        )
      ) : null)}
      {dismissible ? (
        <button type="button" className="stackdiorama-banner__close ml-auto flex-none border-0 bg-transparent p-[0.25rem] [min-height:2rem] [color:inherit] opacity-60 cursor-pointer [font:inherit] hover:opacity-100" aria-label={dismissLabel}
          onClick={dismiss}
>
          {closeIcon ?? <CloseIcon size={16} strokeWidth={1.8} />}
        </button>
      ) : null}
    </div>
  );
}

export default Banner;
