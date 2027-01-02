import { useState } from "react";
import type {
  ButtonHTMLAttributes,
  CSSProperties,
  MouseEvent,
  MouseEventHandler,
  ReactNode,
} from "react";
import { CloseIcon } from "./Icons/CloseIcon";
import { remRadius, safeColor, optionalColor, safeBackground, safeGradient } from "./customize";
import { safeFormAction } from "./safeHref";

export interface ChipProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onSelect"> {
  label?: ReactNode;
  icon?: ReactNode;
  /** Controlled selected state. Omit for uncontrolled toggling. */
  selected?: boolean;
  defaultSelected?: boolean;
  onSelect?: (selected: boolean, event: MouseEvent<HTMLButtonElement>) => void;
  onRemove?: MouseEventHandler<HTMLButtonElement>;
  removeLabel?: string;
  removeIcon?: ReactNode;
  removeClassName?: string;
  removeStyle?: CSSProperties;
  color?: string;
  background?: string;
  radius?: number | string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  gradientAngle?: number;
}

export function Chip({
  label,
  icon,
  selected: selectedProp,
  defaultSelected,
  onSelect,
  onRemove,
  removeLabel,
  removeIcon,
  removeClassName = "",
  removeStyle,
  color,
  background,
  radius,
  className = "",
  style,
  children,
  type = "button",
  disabled,
  onClick,
  gradient,
  gradientFrom,
  gradientVia,
  gradientTo,
  gradientAngle = 135,
  name,
  value,
  form,
  formAction,
  formEncType,
  formMethod,
  formNoValidate,
  formTarget,
  autoFocus,
  "aria-pressed": ariaPressed,
  ...props
}: ChipProps) {
  const [internalSelected, setInternalSelected] = useState(defaultSelected ?? false);
  const selected = selectedProp ?? internalSelected;
  const gradientBackground = gradient
    ? safeGradient(`linear-gradient(${Number.isFinite(gradientAngle) ? gradientAngle : 135}deg, ${safeColor(gradientFrom, "#ff5a5f")}${gradientVia ? `, ${safeColor(gradientVia, "#ff8a47")}` : ""}, ${safeColor(gradientTo, "#ff8a47")})`)
    : undefined;
  const chipStyle: CSSProperties = {
    background: safeBackground(gradientBackground ?? background),
    color: optionalColor(color),
    borderRadius: remRadius(radius),
    ...style,
  };
  // Selected colors are utilities, not only the .is-selected rule in
  // styles.css: the utilities layer wins over the components layer, so a
  // plain background utility would hide the selected state.
  const toneClasses = selected
    ? "[background:var(--stackdiorama-coral-strong)] [color:var(--stackdiorama-on-coral)] [border-color:transparent]"
    : "[background:var(--stackdiorama-surface-2)] [color:var(--stackdiorama-text)] [border-color:var(--stackdiorama-border)]";
  const paddingClasses = onRemove
    ? "[padding:0.375rem_0.5rem_0.375rem_0.8125rem]"
    : "[padding:0.375rem_0.8125rem]";
  const classes =
    `stackdiorama-chip${selected ? " is-selected" : ""} inline-flex items-center gap-[0.375rem] box-border ${toneClasses} [border-width:0.0625rem] [border-style:solid] [border-radius:0.5rem] ${paddingClasses} text-[0.8125rem] font-bold [font-family:var(--stackdiorama-font)] [min-height:2.125rem] ${className}`.trim();
  const content = label ?? children;
  const body = (
    <>
      {icon ? (
        <span aria-hidden="true" className="inline-flex shrink-0 items-center">
          {icon}
        </span>
      ) : null}
      {content}
    </>
  );
  const handleClick: MouseEventHandler<HTMLButtonElement> = (event) => {
    if (selectedProp === undefined) setInternalSelected(!selected);
    onClick?.(event);
    onSelect?.(!selected, event);
  };
  const buttonAttrs = {
    type,
    name,
    value,
    form,
    formAction: safeFormAction(formAction),
    formEncType,
    formMethod,
    formNoValidate,
    formTarget,
    autoFocus,
    disabled,
    "aria-pressed": ariaPressed ?? (selectedProp !== undefined || defaultSelected !== undefined || onSelect ? selected : undefined),
  };

  if (onRemove) {
    const handleRemove: MouseEventHandler<HTMLButtonElement> = (event) => {
      event.stopPropagation();
      onRemove(event);
    };
    return (
      <span
        {...props}
        aria-disabled={disabled || undefined}
        className={`${classes}${disabled ? " opacity-55" : ""}`}
        style={chipStyle}
      >
        {onClick || onSelect ? (
          <button
            {...buttonAttrs}
            onClick={handleClick}
            className="inline-flex items-center gap-[0.375rem] box-border p-0 border-0 bg-transparent [font:inherit] [color:inherit] cursor-pointer focus-visible:[outline:0.125rem_solid_var(--stackdiorama-orange)] focus-visible:[outline-offset:0.125rem] disabled:cursor-not-allowed"
          >
            {body}
          </button>
        ) : (
          body
        )}
        <button
          type="button"
          aria-label={
            removeLabel ??
            (typeof content === "string" ? `Remove ${content}` : "Remove")
          }
          disabled={disabled}
          onClick={handleRemove}
          style={removeStyle}
          className={`inline-flex items-center justify-center shrink-0 box-border w-[1.25rem] h-[1.25rem] [min-height:1.25rem] p-0 border-0 rounded-full cursor-pointer [background:var(--stackdiorama-border)] [color:var(--stackdiorama-muted)] hover:[background:var(--stackdiorama-coral)] hover:text-white focus-visible:[outline:0.125rem_solid_var(--stackdiorama-orange)] focus-visible:[outline-offset:0.125rem] disabled:cursor-not-allowed disabled:opacity-55 ${removeClassName}`.trim()}
        >
          {removeIcon ?? <CloseIcon size={11} />}
        </button>
      </span>
    );
  }

  return (
    <button
      {...props}
      {...buttonAttrs}
      onClick={handleClick}
      className={`${classes} cursor-pointer disabled:cursor-not-allowed disabled:opacity-55`}
      style={chipStyle}
    >
      {body}
    </button>
  );
}

export default Chip;
