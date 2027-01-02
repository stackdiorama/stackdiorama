import { useEffect, useState } from "react";
import type { CSSProperties, HTMLAttributes, MouseEvent, ReactNode } from "react";
import { AlertIcon } from "./Icons/AlertIcon";
import { CheckCircleIcon } from "./Icons/CheckCircleIcon";
import { CloseCircleIcon } from "./Icons/CloseCircleIcon";
import { InfoIcon } from "./Icons/InfoIcon";
import { CloseIcon } from "./Icons/CloseIcon";
import { customStyle, optionalColor, safeBackground } from "./customize";

export type AlertTone =
  | "info" | "success" | "warning" | "danger"
  | "teal" | "gold" | "coral" | "orange" | "slate"
  | "ok" | "warn" | "err";
type ResolvedTone = "info" | "success" | "warning" | "danger" | "coral" | "orange" | "slate";
const toneAliases: Record<AlertTone, ResolvedTone> = {
  info: "info", success: "success", warning: "warning", danger: "danger",
  teal: "success", gold: "warning", coral: "coral", orange: "orange", slate: "slate",
  ok: "success", warn: "warning", err: "danger",
};
const toneClasses: Record<ResolvedTone, string> = {
  info: "[background:#EFF6FF] [border-color:#BFD9F5] [color:#17507E] dark:[background:#16283A] dark:[color:#A9CFF5]",
  success: "[background:#E7F5F1] [border-color:#A9DCD2] [color:#0B4F45] dark:[background:#12302A] dark:[color:#8FD8C8]",
  warning: "[background:#FFF6E5] [border-color:#F2D492] [color:#7A4A00] dark:[background:#33270F] dark:[color:#F2CE8A]",
  danger: "[background:#FDECEA] [border-color:#F5B8B2] [color:#8C1D13] dark:[background:#361A17] dark:[color:#F5A9A1]",
  // Brand tones used by the Space examples: teal matches success and
  // gold matches warning, coral and orange are the warm brand fills.
  coral: "[background:#FFF0F0] [border-color:#FFC9CB] [color:#8C1D13] dark:[background:#361A17] dark:[color:#FFB3B6]",
  orange: "[background:#FFF3EA] [border-color:#FFD3B3] [color:#7A3A00] dark:[background:#33200F] dark:[color:#FFC79A]",
  slate: "[background:var(--stackdiorama-surface-2)] [border-color:var(--stackdiorama-border)] [color:var(--stackdiorama-text)]",
};
export interface AlertProps {
  tone?: AlertTone;
  title?: ReactNode;
  /** Leading icon; pass null to hide. Defaults to the Space tone icon. */
  icon?: ReactNode;
  onDismiss?: () => void;
  /** Alias for onDismiss; both fire when both are set. */
  onClose?: () => void;
  /** Click on the alert body; the dismiss button does not trigger it. */
  onClick?: (event: MouseEvent<HTMLDivElement>) => void;
  dismissLabel?: string;
  closeIcon?: ReactNode;
  background?: string;
  color?: string;
  radius?: number | string;
  children: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  className?: string;
  style?: CSSProperties;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}
export function Alert({
  tone = "info", title, icon, onDismiss, onClose, onClick, dismissLabel = "Dismiss", closeIcon,
  background, color, radius, children, attributes, className = "", style, gradient, gradientFrom, gradientTo,
}: AlertProps) {
  const resolvedTone = toneAliases[tone] ?? "info";
  const [dismissed, setDismissed] = useState(false);
  useEffect(() => { setDismissed(false); }, [title, children, tone]);
  const dismiss = onDismiss || onClose
    ? (event: MouseEvent<HTMLButtonElement>) => {
        event.stopPropagation();
        setDismissed(true);
        onDismiss?.();
        onClose?.();
      }
    : undefined;
  if (dismissed) return null;
  const toneIcon = resolvedTone === "success" ? <CheckCircleIcon size="1.25rem" />
    : resolvedTone === "warning" ? <AlertIcon size="1.25rem" />
    : resolvedTone === "danger" ? <CloseCircleIcon size="1.25rem" />
    : <InfoIcon size="1.25rem" />;
  const handleClick = attributes?.onClick || onClick
    ? (event: MouseEvent<HTMLDivElement>) => {
        attributes?.onClick?.(event);
        onClick?.(event);
      }
    : undefined;
  return (
    <div {...attributes} className={`stackdiorama-alert stackdiorama-alert--${resolvedTone}${resolvedTone !== tone ? ` stackdiorama-alert--${tone}` : ""} flex gap-[0.75rem] [border:0.0625rem_solid] rounded-[0.625rem] [padding:0.875rem_1rem] [font-size:0.84375rem] [line-height:1.55] [font-family:var(--stackdiorama-font)] ${toneClasses[resolvedTone]}${handleClick ? " cursor-pointer" : ""} ${attributes?.className ?? ""} ${className}`.trim()}
      role={attributes?.role ?? (resolvedTone === "danger" ? "alert" : "status")}
      onClick={handleClick}
      style={customStyle(attributes?.style, { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius }, style)}>
      {icon === null ? null : <span className="stackdiorama-alert__icon mt-[0.0625rem] inline-flex flex-none [font-size:var(--stackdiorama-icon-md)] [&_svg]:block" aria-hidden="true">{icon ?? toneIcon}</span>}
      <div className="stackdiorama-alert__body flex-1 min-w-[0]">
        {title ? <strong className="block [font-size:0.875rem]">{title}</strong> : null}
        <div>{children}</div>
      </div>
      {dismiss ? (
        <button type="button" aria-label={dismissLabel} onClick={dismiss}
          className="stackdiorama-alert__close ml-auto flex-none border-0 bg-transparent p-[0.25rem] [min-height:2rem] [min-width:2rem] [color:inherit] opacity-60 cursor-pointer [font:inherit] hover:opacity-100">
          {closeIcon ?? <CloseIcon size="1rem" strokeWidth={1.8} />}
        </button>
      ) : null}
    </div>
  );
}

export default Alert;
