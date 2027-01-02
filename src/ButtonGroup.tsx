import { useEffect, useRef, useState } from "react";
import type {
  ButtonHTMLAttributes,
  CSSProperties,
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
  Ref,
} from "react";
import { ChevronDownIcon } from "./Icons/ChevronDownIcon";
import { PlusIcon } from "./Icons/PlusIcon";
import { customStyle, remRadius, optionalColor, safeBackground } from "./customize";
import { safeFormAction } from "./safeHref";

export type ButtonGroupSize = "sm" | "md" | "lg";

/**
 * Visual variant shared by every component in this file. "solid" keeps
 * the original look. "gradient" enables the background gradient unless
 * `gradient={false}` is passed explicitly.
 */
export type ButtonGroupVariant =
  | "solid"
  | "outline"
  | "ghost"
  | "soft"
  | "gradient";

const sizeClasses: Record<ButtonGroupSize, string> = {
  sm: "min-h-[2rem] [padding:0.375rem_0.75rem] text-[0.875rem]",
  md: "min-h-[2.5rem] [padding:0.5625rem_1rem] text-[0.9375rem]",
  lg: "min-h-[3rem] [padding:0.75rem_1.25rem] text-[1rem]",
};

const baseButtonClass =
  "inline-flex items-center justify-center gap-[0.5rem] [border:0.0625rem_solid_transparent] [font:inherit] font-semibold cursor-pointer [transition:filter_.15s_ease,background_.15s_ease,color_.15s_ease] [font-family:var(--stackdiorama-font)] disabled:opacity-50 disabled:cursor-not-allowed focus-visible:[outline:0.125rem_solid_var(--stackdiorama-coral)] focus-visible:[outline-offset:0.125rem]";

type DataAttributes = Record<
  `data-${string}`,
  string | number | boolean | undefined
>;

/** Customization fields accepted per item, option, or segment. */
interface ItemCustomization {
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Base colors for a variant. `active` is the pressed, selected, or
 * primary state; inactive buttons stay on the surface color for
 * "solid" so existing rendering is unchanged.
 */
function variantBase(
  variant: ButtonGroupVariant,
  active: boolean,
): CSSProperties {
  switch (variant) {
    case "outline":
      return {
        background: "transparent",
        color: optionalColor(active
          ? "var(--stackdiorama-coral-strong)"
          : "var(--stackdiorama-text)"),
        borderColor: optionalColor(active
          ? "var(--stackdiorama-coral-strong)"
          : "var(--stackdiorama-border)"),
      };
    case "ghost":
      return {
        background: safeBackground(active ? "var(--stackdiorama-bg)" : "transparent"),
        color: optionalColor(active
          ? "var(--stackdiorama-coral-strong)"
          : "var(--stackdiorama-text)"),
        borderColor: "transparent",
      };
    case "soft":
      return active
        ? {
            background: "var(--stackdiorama-coral-strong)",
            color: "var(--stackdiorama-on-coral, #fff)",
            borderColor: "transparent",
          }
        : {
            background: "light-dark(#ffe9e9, #3a2326)",
            color: "var(--stackdiorama-coral-dark)",
            borderColor: "transparent",
          };
    case "gradient":
    case "solid":
    default:
      return active
        ? {
            background: "var(--stackdiorama-coral-strong)",
            color: "var(--stackdiorama-on-coral, #fff)",
            borderColor: "transparent",
          }
        : {
            background: "var(--stackdiorama-surface)",
            color: "var(--stackdiorama-text)",
            borderColor: "var(--stackdiorama-border)",
          };
  }
}

/** Explicit `gradient` wins; the gradient variant turns it on. */
function effectiveGradient(
  variant: ButtonGroupVariant,
  gradient: boolean | undefined,
): boolean | undefined {
  return gradient ?? (variant === "gradient" ? true : undefined);
}

function content(icon: ReactNode, text: ReactNode, iconPosition: "left" | "right") {
  const hasText = text !== undefined && text !== null && text !== false;
  return (
    <>
      {iconPosition === "left" ? icon : null}
      {hasText ? <span>{text}</span> : null}
      {iconPosition === "right" ? icon : null}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* ToggleButton                                                        */
/* ------------------------------------------------------------------ */

export interface ToggleButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "onToggle"> {
  /** Controlled pressed state. */
  pressed?: boolean;
  /** Initial pressed state when uncontrolled. */
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  onChange?: (pressed: boolean, event: MouseEvent<HTMLButtonElement>) => void;
  /** Alias of onChange, fired with the next pressed state. */
  onToggle?: (pressed: boolean, event: MouseEvent<HTMLButtonElement>) => void;
  variant?: ButtonGroupVariant;
  size?: ButtonGroupSize;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  /** Overrides applied only while pressed; unset fields fall back to
   * the base color/background/gradient props. */
  pressedColor?: string;
  pressedBackground?: string;
  pressedGradient?: boolean;
  pressedGradientFrom?: string;
  pressedGradientTo?: string;
  radius?: number | string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  attributes?: ButtonHTMLAttributes<HTMLButtonElement> & DataAttributes;
  ref?: Ref<HTMLButtonElement>;
}

/**
 * A button that stays pressed until pressed again, like bold in a
 * toolbar. Exposes its state with aria-pressed and works controlled
 * (pressed) or uncontrolled (defaultPressed). Base color, background,
 * and gradient props apply in both states; the pressed* props
 * override them while pressed.
 */
export function ToggleButton({
  pressed,
  defaultPressed = false,
  onPressedChange,
  onChange,
  onToggle,
  variant = "solid",
  size = "md",
  icon,
  iconPosition = "left",
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  pressedColor,
  pressedBackground,
  pressedGradient,
  pressedGradientFrom,
  pressedGradientTo,
  radius,
  children,
  className = "",
  style,
  attributes,
  ref,
  type,
  disabled,
  onClick,
  ...props
}: ToggleButtonProps) {
  const [internalPressed, setInternalPressed] = useState(defaultPressed);
  const isPressed = pressed !== undefined ? pressed : internalPressed;

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    const next = !isPressed;
    if (pressed === undefined) setInternalPressed(next);
    onPressedChange?.(next);
    onChange?.(next, event);
    onToggle?.(next, event);
    attributes?.onClick?.(event);
    onClick?.(event);
  }

  const base: CSSProperties = {
    ...variantBase(variant, isPressed),
    borderRadius: remRadius(radius) ?? "var(--stackdiorama-radius)",
  };

  return (
    <button
      {...attributes}
      {...props}
      formAction={safeFormAction("formAction" in props ? props.formAction : attributes?.formAction)}
      ref={ref}
      type={type ?? attributes?.type ?? "button"}
      disabled={disabled ?? attributes?.disabled}
      aria-pressed={isPressed}
      data-variant={variant}
      data-pressed={isPressed || undefined}
      onClick={handleClick}
      className={`stackdiorama-toggle-button${isPressed ? " is-pressed" : ""} ${baseButtonClass} ${sizeClasses[size]} ${attributes?.className ?? ""} ${className}`.trim()}
      style={customStyle(
        base,
        {
          color: optionalColor(isPressed ? pressedColor ?? color : color),
          background: safeBackground(isPressed ? pressedBackground ?? background : background),
          gradient: isPressed
            ? pressedGradient ?? effectiveGradient(variant, gradient)
            : effectiveGradient(variant, gradient),
          gradientFrom: isPressed
            ? pressedGradientFrom ?? gradientFrom
            : gradientFrom,
          gradientTo: isPressed ? pressedGradientTo ?? gradientTo : gradientTo,
          radius: remRadius(radius),
        },
        { ...attributes?.style, ...style },
      )}
    >
      {content(icon, children, iconPosition)}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Fab                                                                 */
/* ------------------------------------------------------------------ */

export type FabPlacement =
  | "static"
  | "bottom-right"
  | "bottom-left"
  | "top-right"
  | "top-left";

export interface FabProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  variant?: ButtonGroupVariant;
  size?: ButtonGroupSize;
  /** Icon shown in the button. Defaults to a plus icon; pass null to hide it. */
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  /** Text label; providing one (or children) makes an extended FAB. */
  label?: ReactNode;
  /** Force the extended pill shape on or off. */
  extended?: boolean;
  /** Fixed corner placement, or static in-flow placement. */
  placement?: FabPlacement;
  /** Distance from the corner in px when placement is fixed. */
  offset?: number;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  attributes?: ButtonHTMLAttributes<HTMLButtonElement> & DataAttributes;
  ref?: Ref<HTMLButtonElement>;
}

const fabSizes: Record<ButtonGroupSize, string> = { sm: "2.5rem", md: "3.5rem", lg: "4rem" };

/**
 * Floating action button for the primary action of a screen. Icon-only
 * by default; add a label or children for the extended pill form.
 */
export function Fab({
  variant = "solid",
  size = "md",
  icon,
  iconPosition = "left",
  label,
  extended,
  placement = "static",
  offset = 24,
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  radius,
  children,
  className = "",
  style,
  attributes,
  ref,
  type,
  disabled,
  onClick,
  "aria-label": ariaLabel,
  ...props
}: FabProps) {
  const text = children ?? label;
  const isExtended = extended ?? text !== undefined;
  const dimension = fabSizes[size];

  const base: CSSProperties = {
    ...(variant === "soft"
      ? variantBase("soft", false)
      : variantBase(variant, true)),
    borderRadius: remRadius(radius) ?? "62.4375rem",
    minWidth: dimension,
    height: dimension,
    padding: isExtended ? "0 1.25rem" : 0,
    boxShadow: "0 0.25rem 0.875rem rgba(0, 0, 0, 0.18)",
  };
  if (placement !== "static") {
    base.position = "fixed";
    base.zIndex = 40;
    const inset = `${offset / 16}rem`;
    if (placement.includes("bottom")) base.bottom = inset;
    if (placement.includes("top")) base.top = inset;
    if (placement.includes("right")) base.right = inset;
    if (placement.includes("left")) base.left = inset;
  }

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    attributes?.onClick?.(event);
    onClick?.(event);
  }

  return (
    <button
      {...attributes}
      {...props}
      formAction={safeFormAction("formAction" in props ? props.formAction : attributes?.formAction)}
      ref={ref}
      type={type ?? attributes?.type ?? "button"}
      disabled={disabled ?? attributes?.disabled}
      aria-label={
        ariaLabel ??
        attributes?.["aria-label"] ??
        (isExtended
          ? undefined
          : typeof text === "string" || typeof text === "number"
            ? String(text)
            : "Primary action")
      }
      data-variant={variant}
      data-placement={placement}
      onClick={handleClick}
      className={`stackdiorama-fab${isExtended ? " is-extended" : ""} ${baseButtonClass} text-[0.9375rem] ${attributes?.className ?? ""} ${className}`.trim()}
      style={customStyle(
        base,
        {
          color: optionalColor(color),
          background: safeBackground(background),
          gradient: effectiveGradient(variant, gradient),
          gradientFrom,
          gradientTo,
          radius: remRadius(radius),
        },
        { ...attributes?.style, ...style },
      )}
    >
      {content(
        icon === undefined ? <PlusIcon size={size === "sm" ? 18 : 22} /> : icon,
        isExtended ? text : null,
        iconPosition,
      )}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* ButtonGroup                                                         */
/* ------------------------------------------------------------------ */

export interface ButtonGroupItem extends ItemCustomization {
  /** Item content; `children` is used when label is omitted. */
  label?: ReactNode;
  children?: ReactNode;
  value?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  disabled?: boolean;
  /** Overrides applied only while this item is selected; unset fields
   * fall back to the group selected props, then the item base fields. */
  selectedColor?: string;
  selectedBackground?: string;
  selectedGradient?: boolean;
  selectedGradientFrom?: string;
  selectedGradientTo?: string;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  onSelect?: (
    value: string,
    item: ButtonGroupItem,
    index: number,
    event: MouseEvent<HTMLButtonElement>,
  ) => void;
  /** Alias of the item onSelect. */
  onChange?: (
    value: string,
    item: ButtonGroupItem,
    index: number,
    event: MouseEvent<HTMLButtonElement>,
  ) => void;
  /** Alias of the item onSelect. */
  onToggle?: (
    value: string,
    item: ButtonGroupItem,
    index: number,
    event: MouseEvent<HTMLButtonElement>,
  ) => void;
  attributes?: ButtonHTMLAttributes<HTMLButtonElement> & DataAttributes;
}

export interface ButtonGroupProps
  extends Omit<
    HTMLAttributes<HTMLDivElement>,
    "onChange" | "onSelect" | "onToggle"
  > {
  /** Items rendered as joined buttons. Omit to pass buttons as children. */
  items?: ButtonGroupItem[];
  variant?: ButtonGroupVariant;
  orientation?: "horizontal" | "vertical";
  /** Join buttons edge to edge instead of spacing them apart. */
  attached?: boolean;
  size?: ButtonGroupSize;
  /** Selected item value; providing it makes the group selectable. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onSelect?: (
    value: string,
    item: ButtonGroupItem,
    index: number,
    event: MouseEvent<HTMLButtonElement>,
  ) => void;
  /** Alias of onSelect. */
  onChange?: (
    value: string,
    item: ButtonGroupItem,
    index: number,
    event: MouseEvent<HTMLButtonElement>,
  ) => void;
  /** Alias of onSelect. */
  onToggle?: (
    value: string,
    item: ButtonGroupItem,
    index: number,
    event: MouseEvent<HTMLButtonElement>,
  ) => void;
  /** Marks the group selectable even without a value. Providing
   * `value`, `defaultValue`, or `onValueChange` also makes it
   * selectable unless this is explicitly false. */
  selectable?: boolean;
  /** Disable every item button. */
  disabled?: boolean;
  "aria-label"?: string;
  /**
   * Legacy styling semantics, kept for compatibility: with `items`,
   * `color` styles unselected items and `background`/`gradient` style
   * the selected item (or every item when the group is not
   * selectable). With children, all of them style the container.
   * Use the item and selected props, or per-item fields, for explicit
   * control of each state.
   */
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  /** Styling for unselected items; overrides the legacy props. */
  itemColor?: string;
  itemBackground?: string;
  itemGradient?: boolean;
  itemGradientFrom?: string;
  itemGradientTo?: string;
  /** Styling for the selected item; overrides the legacy props. */
  selectedColor?: string;
  selectedBackground?: string;
  selectedGradient?: boolean;
  selectedGradientFrom?: string;
  selectedGradientTo?: string;
  radius?: number | string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  attributes?: HTMLAttributes<HTMLDivElement> & DataAttributes;
  ref?: Ref<HTMLDivElement>;
}

/**
 * Related actions combined into one joined control. Render from
 * `items` (optionally selectable, with aria-pressed) or pass your own
 * buttons as children. Variant, size, and item styling apply to the
 * `items` rendering; children keep their own styling and only the
 * container props apply to them.
 */
export function ButtonGroup({
  items,
  variant = "solid",
  orientation = "horizontal",
  attached = true,
  size = "md",
  value,
  defaultValue,
  onValueChange,
  onSelect,
  onChange,
  onToggle,
  selectable,
  disabled = false,
  "aria-label": ariaLabel,
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  itemColor,
  itemBackground,
  itemGradient,
  itemGradientFrom,
  itemGradientTo,
  selectedColor,
  selectedBackground,
  selectedGradient,
  selectedGradientFrom,
  selectedGradientTo,
  radius,
  children,
  className = "",
  style,
  attributes,
  ref,
  onClick,
  role,
  ...props
}: ButtonGroupProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selected = value !== undefined ? value : internalValue;
  const isSelectable =
    selectable ??
    (value !== undefined ||
      defaultValue !== undefined ||
      onValueChange !== undefined ||
      onSelect !== undefined ||
      onChange !== undefined ||
      onToggle !== undefined);
  const vertical = orientation === "vertical";

  function itemValueOf(item: ButtonGroupItem, index: number): string {
    if (item.value !== undefined) return item.value;
    const text = item.label ?? item.children;
    return typeof text === "string" || typeof text === "number"
      ? String(text)
      : String(index);
  }

  function select(
    item: ButtonGroupItem,
    index: number,
    event: MouseEvent<HTMLButtonElement>,
  ) {
    const itemValue = itemValueOf(item, index);
    if (isSelectable && value === undefined) setInternalValue(itemValue);
    onValueChange?.(itemValue);
    item.onClick?.(event);
    item.attributes?.onClick?.(event);
    item.onSelect?.(itemValue, item, index, event);
    item.onChange?.(itemValue, item, index, event);
    item.onToggle?.(itemValue, item, index, event);
    onSelect?.(itemValue, item, index, event);
    onChange?.(itemValue, item, index, event);
    onToggle?.(itemValue, item, index, event);
  }

  function handleClick(event: MouseEvent<HTMLDivElement>) {
    attributes?.onClick?.(event);
    onClick?.(event);
  }

  return (
    <div
      {...attributes}
      {...props}
      ref={ref}
      role={role ?? attributes?.role ?? "group"}
      aria-label={ariaLabel ?? attributes?.["aria-label"] ?? "Button group"}
      aria-orientation={vertical ? "vertical" : undefined}
      aria-disabled={disabled || undefined}
      data-variant={variant}
      data-orientation={orientation}
      onClick={handleClick}
      className={`stackdiorama-button-group inline-flex ${vertical ? "flex-col" : "flex-row"} ${attached ? "gap-0" : "gap-[0.5rem]"} [font-family:var(--stackdiorama-font)] ${attributes?.className ?? ""} ${className}`.trim()}
      style={customStyle(
        { borderRadius: remRadius(radius) },
        // With items, background/gradient style the selected item
        // instead of painting behind the joined buttons.
        items
          ? { color: optionalColor(color), radius: remRadius(radius) }
          : {
              color: optionalColor(color),
              background: safeBackground(background),
              gradient: effectiveGradient(variant, gradient),
              gradientFrom,
              gradientTo,
              radius: remRadius(radius),
            },
        { ...attributes?.style, ...style },
      )}
    >
      {items
        ? items.map((item, index) => {
            const itemValue = itemValueOf(item, index);
            const isSelected = isSelectable && selected === itemValue;
            const first = index === 0;
            const last = index === items.length - 1;
            const corner = remRadius(radius) ?? "var(--stackdiorama-radius)";
            const itemRadius: CSSProperties =
              item.radius !== undefined
                ? {
                    borderRadius: remRadius(item.radius),
                    marginTop: attached && vertical && !first ? -1 : undefined,
                    marginLeft:
                      attached && !vertical && !first ? -1 : undefined,
                  }
                : !attached
                  ? { borderRadius: corner }
                  : vertical
                    ? {
                        borderRadius: 0,
                        borderTopLeftRadius: first ? corner : 0,
                        borderTopRightRadius: first ? corner : 0,
                        borderBottomLeftRadius: last ? corner : 0,
                        borderBottomRightRadius: last ? corner : 0,
                        marginTop: first ? 0 : -1,
                      }
                    : {
                        borderRadius: 0,
                        borderTopLeftRadius: first ? corner : 0,
                        borderBottomLeftRadius: first ? corner : 0,
                        borderTopRightRadius: last ? corner : 0,
                        borderBottomRightRadius: last ? corner : 0,
                        marginLeft: first ? 0 : -1,
                      };
            const base: CSSProperties = {
              ...variantBase(variant, isSelected),
              ...itemRadius,
              position: "relative",
              zIndex: isSelected ? 1 : undefined,
            };
            const itemGradientValue =
              (isSelected
                ? item.selectedGradient ??
                  selectedGradient ??
                  item.gradient ??
                  gradient
                : item.gradient ??
                  itemGradient ??
                  (isSelectable ? undefined : gradient)) ??
              (variant === "gradient" ? true : undefined);
            return (
              <button
                key={`${itemValue}-${index}`}
                {...item.attributes}
                formAction={safeFormAction(item.attributes?.formAction)}
                type={item.attributes?.type ?? "button"}
                disabled={disabled || item.disabled || item.attributes?.disabled}
                aria-pressed={isSelectable ? isSelected : undefined}
                data-value={itemValue}
                onClick={(event) => select(item, index, event)}
                className={`stackdiorama-button-group__item${isSelected ? " is-selected" : ""} ${baseButtonClass} ${sizeClasses[size]} ${item.attributes?.className ?? ""} ${item.className ?? ""}`.trim()}
                style={customStyle(
                  base,
                  {
                    color: optionalColor(isSelected
                      ? item.selectedColor ?? selectedColor ?? item.color
                      : item.color ?? itemColor ?? color),
                    background: safeBackground(isSelected
                      ? item.selectedBackground ??
                        selectedBackground ??
                        item.background ??
                        background
                      : item.background ??
                        itemBackground ??
                        (isSelectable ? undefined : background)),
                    gradient: itemGradientValue,
                    gradientFrom: isSelected
                      ? item.selectedGradientFrom ??
                        selectedGradientFrom ??
                        item.gradientFrom ??
                        gradientFrom
                      : item.gradientFrom ?? itemGradientFrom ?? gradientFrom,
                    gradientTo: isSelected
                      ? item.selectedGradientTo ??
                        selectedGradientTo ??
                        item.gradientTo ??
                        gradientTo
                      : item.gradientTo ?? itemGradientTo ?? gradientTo,
                  },
                  { ...item.attributes?.style, ...item.style },
                )}
              >
                {content(
                  item.icon,
                  item.children ?? item.label,
                  item.iconPosition ?? "left",
                )}
              </button>
            );
          })
        : children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* SplitButton                                                         */
/* ------------------------------------------------------------------ */

export interface SplitButtonOption extends ItemCustomization {
  label?: ReactNode;
  children?: ReactNode;
  value?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  disabled?: boolean;
  onSelect?: (
    option: SplitButtonOption,
    index: number,
    event: MouseEvent<HTMLButtonElement>,
  ) => void;
  /** Alias of the option onSelect. */
  onChange?: (
    option: SplitButtonOption,
    index: number,
    event: MouseEvent<HTMLButtonElement>,
  ) => void;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  attributes?: ButtonHTMLAttributes<HTMLButtonElement> & DataAttributes;
}

export interface SplitButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "onSelect" | "onToggle"> {
  /** Main action label; children are used when label is omitted. */
  label?: ReactNode;
  /** Additional options shown in the dropdown menu. */
  options: SplitButtonOption[];
  onSelect?: (
    option: SplitButtonOption,
    index: number,
    event: MouseEvent<HTMLButtonElement>,
  ) => void;
  /** Alias of onSelect. */
  onChange?: (
    option: SplitButtonOption,
    index: number,
    event: MouseEvent<HTMLButtonElement>,
  ) => void;
  variant?: ButtonGroupVariant;
  size?: ButtonGroupSize;
  /** Join the segments side by side or stacked. */
  orientation?: "horizontal" | "vertical";
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  /** Icon for the menu toggle. Defaults to a chevron; pass null to hide it. */
  toggleIcon?: ReactNode;
  /** Accessible name for the menu toggle button. */
  menuLabel?: string;
  /** Controlled menu open state. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Alias of onOpenChange. */
  onToggle?: (open: boolean) => void;
  /** Menu alignment relative to the button. */
  align?: "start" | "end";
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  children?: ReactNode;
  /** className, style, and attributes apply to the root wrapper. */
  className?: string;
  style?: CSSProperties;
  attributes?: HTMLAttributes<HTMLDivElement> & DataAttributes;
  /** Per-part overrides for the main button, toggle, and menu. The
   * main* and toggle* color, background, gradient, and radius fields
   * override the shared props for that segment only. */
  mainColor?: string;
  mainBackground?: string;
  mainGradient?: boolean;
  mainGradientFrom?: string;
  mainGradientTo?: string;
  mainRadius?: number | string;
  mainClassName?: string;
  mainStyle?: CSSProperties;
  mainAttributes?: ButtonHTMLAttributes<HTMLButtonElement> & DataAttributes;
  toggleColor?: string;
  toggleBackground?: string;
  toggleGradient?: boolean;
  toggleGradientFrom?: string;
  toggleGradientTo?: string;
  toggleRadius?: number | string;
  toggleClassName?: string;
  toggleStyle?: CSSProperties;
  toggleAttributes?: ButtonHTMLAttributes<HTMLButtonElement> & DataAttributes;
  menuClassName?: string;
  menuStyle?: CSSProperties;
  menuAttributes?: HTMLAttributes<HTMLDivElement> & DataAttributes;
  menuColor?: string;
  menuBackground?: string;
  menuGradient?: boolean;
  menuGradientFrom?: string;
  menuGradientTo?: string;
  menuRadius?: number | string;
  ref?: Ref<HTMLDivElement>;
}

/**
 * A main action button joined to a toggle that opens a menu of
 * additional options. The menu closes on selection, Escape, or an
 * outside click, and supports arrow-key navigation. Color,
 * background, and gradient props style both button segments; the
 * menu* props style the dropdown.
 */
export function SplitButton({
  label,
  options,
  onSelect,
  onChange,
  variant = "solid",
  size = "md",
  orientation = "horizontal",
  icon,
  iconPosition = "left",
  toggleIcon,
  menuLabel = "More options",
  open,
  defaultOpen = false,
  onOpenChange,
  onToggle,
  align = "start",
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  radius,
  children,
  className = "",
  style,
  attributes,
  mainColor,
  mainBackground,
  mainGradient,
  mainGradientFrom,
  mainGradientTo,
  mainRadius,
  mainClassName = "",
  mainStyle,
  mainAttributes,
  toggleColor,
  toggleBackground,
  toggleGradient,
  toggleGradientFrom,
  toggleGradientTo,
  toggleRadius,
  toggleClassName = "",
  toggleStyle,
  toggleAttributes,
  menuClassName = "",
  menuStyle,
  menuAttributes,
  menuColor,
  menuBackground,
  menuGradient,
  menuGradientFrom,
  menuGradientTo,
  menuRadius,
  ref,
  type,
  disabled,
  onClick,
  ...props
}: SplitButtonProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = open !== undefined ? open : internalOpen;
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const corner = remRadius(radius) ?? "var(--stackdiorama-radius)";

  function setOpen(next: boolean) {
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
    onToggle?.(next);
  }

  useEffect(() => {
    if (!isOpen) return;
    function onDocumentPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onDocumentPointerDown);
    return () =>
      document.removeEventListener("pointerdown", onDocumentPointerDown);
    // setOpen reads the latest open and callbacks through closure.
  }, [isOpen, open, onOpenChange, onToggle]);

  function choose(
    option: SplitButtonOption,
    index: number,
    event: MouseEvent<HTMLButtonElement>,
  ) {
    if (option.disabled) return;
    option.onClick?.(event);
    option.attributes?.onClick?.(event);
    option.onSelect?.(option, index, event);
    option.onChange?.(option, index, event);
    onSelect?.(option, index, event);
    onChange?.(option, index, event);
    setOpen(false);
    toggleRef.current?.focus();
  }

  function enabledIndexes(): number[] {
    return options
      .map((option, index) => ({ option, index }))
      .filter(({ option }) => !option.disabled)
      .map(({ index }) => index);
  }

  function onMenuKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    menuAttributes?.onKeyDown?.(event);
    const enabled = enabledIndexes();
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      toggleRef.current?.focus();
      return;
    }
    if (event.key === "Tab") {
      setOpen(false);
      return;
    }
    if (enabled.length === 0) return;
    const current = enabled.indexOf(
      itemRefs.current.indexOf(document.activeElement as HTMLButtonElement),
    );
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const delta = event.key === "ArrowDown" ? 1 : -1;
      const next =
        current < 0
          ? delta > 0
            ? enabled[0]
            : enabled[enabled.length - 1]
          : enabled[(current + delta + enabled.length) % enabled.length];
      itemRefs.current[next]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      itemRefs.current[enabled[0]]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      itemRefs.current[enabled[enabled.length - 1]]?.focus();
    }
  }

  const segmentBase: CSSProperties =
    variant === "soft" ? variantBase("soft", false) : variantBase(variant, true);
  const vertical = orientation === "vertical";
  const mainCorner = remRadius(mainRadius) ?? corner;
  const toggleCorner = remRadius(toggleRadius) ?? corner;
  const mainCustomizable = {
    color: optionalColor(mainColor ?? color),
    background: safeBackground(mainBackground ?? background),
    gradient: effectiveGradient(variant, mainGradient ?? gradient),
    gradientFrom: mainGradientFrom ?? gradientFrom,
    gradientTo: mainGradientTo ?? gradientTo,
  };
  const toggleCustomizable = {
    color: optionalColor(toggleColor ?? color),
    background: safeBackground(toggleBackground ?? background),
    gradient: effectiveGradient(variant, toggleGradient ?? gradient),
    gradientFrom: toggleGradientFrom ?? gradientFrom,
    gradientTo: toggleGradientTo ?? gradientTo,
  };
  const mainCorners: CSSProperties = vertical
    ? {
        borderRadius: 0,
        borderTopLeftRadius: mainCorner,
        borderTopRightRadius: mainCorner,
      }
    : {
        borderRadius: 0,
        borderTopLeftRadius: mainCorner,
        borderBottomLeftRadius: mainCorner,
      };
  const toggleCorners: CSSProperties = vertical
    ? {
        borderRadius: 0,
        borderBottomLeftRadius: toggleCorner,
        borderBottomRightRadius: toggleCorner,
      }
    : {
        borderRadius: 0,
        borderTopRightRadius: toggleCorner,
        borderBottomRightRadius: toggleCorner,
      };

  function handleMainClick(event: MouseEvent<HTMLButtonElement>) {
    mainAttributes?.onClick?.(event);
    onClick?.(event);
  }

  function handleToggleClick(event: MouseEvent<HTMLButtonElement>) {
    toggleAttributes?.onClick?.(event);
    setOpen(!isOpen);
  }

  return (
    <div
      {...attributes}
      ref={(node) => {
        rootRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref && typeof ref === "object") {
          (ref as { current: HTMLDivElement | null }).current = node;
        }
      }}
      data-variant={variant}
      data-orientation={orientation}
      data-open={isOpen || undefined}
      className={`stackdiorama-split-button relative inline-flex ${vertical ? "flex-col" : "flex-row"} [font-family:var(--stackdiorama-font)] ${attributes?.className ?? ""} ${className}`.trim()}
      style={{ ...attributes?.style, ...style }}
    >
      <button
        {...mainAttributes}
        {...props}
        formAction={safeFormAction("formAction" in props ? props.formAction : mainAttributes?.formAction)}
        type={type ?? mainAttributes?.type ?? "button"}
        disabled={disabled ?? mainAttributes?.disabled}
        onClick={handleMainClick}
        className={`stackdiorama-split-button__main ${baseButtonClass} ${sizeClasses[size]} ${mainAttributes?.className ?? ""} ${mainClassName}`.trim()}
        style={customStyle(
          { ...segmentBase, ...mainCorners },
          mainCustomizable,
          { ...mainAttributes?.style, ...mainStyle },
        )}
      >
        {content(icon, children ?? label, iconPosition)}
      </button>
      <button
        {...toggleAttributes}
        formAction={safeFormAction(toggleAttributes?.formAction)}
        ref={toggleRef}
        type={toggleAttributes?.type ?? "button"}
        disabled={disabled ?? toggleAttributes?.disabled}
        aria-label={toggleAttributes?.["aria-label"] ?? menuLabel}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={handleToggleClick}
        onKeyDown={(event) => {
          toggleAttributes?.onKeyDown?.(event);
          if (event.key === "Escape" && isOpen) {
            event.preventDefault();
            setOpen(false);
          } else if (
            (event.key === "ArrowDown" || event.key === "ArrowUp") &&
            !isOpen
          ) {
            event.preventDefault();
            setOpen(true);
            const enabled = enabledIndexes();
            const target =
              event.key === "ArrowDown"
                ? enabled[0]
                : enabled[enabled.length - 1];
            requestAnimationFrame(() => {
              if (target !== undefined) itemRefs.current[target]?.focus();
            });
          }
        }}
        className={`stackdiorama-split-button__toggle ${baseButtonClass} ${vertical ? "[padding:0.375rem_0] [border-top:0.0625rem_solid_rgba(255,255,255,0.35)]" : "[padding:0_0.625rem] [border-left:0.0625rem_solid_rgba(255,255,255,0.35)]"} ${toggleAttributes?.className ?? ""} ${toggleClassName}`.trim()}
        style={customStyle(
          { ...segmentBase, ...toggleCorners },
          toggleCustomizable,
          { ...toggleAttributes?.style, ...toggleStyle },
        )}
      >
        {toggleIcon === undefined ? <ChevronDownIcon size={16} /> : toggleIcon}
      </button>
      {isOpen ? (
        <div
          {...menuAttributes}
          role="menu"
          aria-label={menuAttributes?.["aria-label"] ?? menuLabel}
          onKeyDown={onMenuKeyDown}
          className={`stackdiorama-split-button__menu absolute top-[calc(100%+0.375rem)] z-40 max-h-[min(20rem,70vh)] w-max min-w-[11.25rem] max-w-[calc(100vw-2rem)] overflow-y-auto [padding:0.375rem] [background:var(--stackdiorama-surface)] [border:0.0625rem_solid_var(--stackdiorama-border)] [border-radius:var(--stackdiorama-radius)] [box-shadow:0_0.5rem_1.5rem_rgba(0,0,0,0.14)] ${align === "end" ? "right-0" : "left-0"} ${menuAttributes?.className ?? ""} ${menuClassName}`.trim()}
          style={customStyle(
            { borderRadius: remRadius(menuRadius ?? radius) },
            {
              color: optionalColor(menuColor),
              background: safeBackground(menuBackground),
              gradient: menuGradient,
              gradientFrom: menuGradientFrom,
              gradientTo: menuGradientTo,
              radius: remRadius(menuRadius ?? radius),
            },
            { ...menuAttributes?.style, ...menuStyle },
          )}
        >
          {options.map((option, index) => (
            <button
              key={`${option.value ?? "option"}-${index}`}
              {...option.attributes}
              formAction={safeFormAction(option.attributes?.formAction)}
              ref={(node) => {
                itemRefs.current[index] = node;
              }}
              type={option.attributes?.type ?? "button"}
              role="menuitem"
              disabled={option.disabled || option.attributes?.disabled}
              data-value={option.value}
              onClick={(event) => choose(option, index, event)}
              className={`stackdiorama-split-button__option flex w-full items-center gap-[0.5rem] [padding:0.5rem_0.625rem] [border:0] [border-radius:var(--stackdiorama-radius-sm,0.5rem)] bg-transparent [color:var(--stackdiorama-text)] [font:inherit] text-[0.875rem] text-left cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:[background:var(--stackdiorama-bg)] focus-visible:[outline:0.125rem_solid_var(--stackdiorama-coral)] ${option.attributes?.className ?? ""} ${option.className ?? ""}`.trim()}
              style={customStyle(
                {},
                {
                  color: optionalColor(option.color),
                  background: safeBackground(option.background),
                  gradient: option.gradient,
                  gradientFrom: option.gradientFrom,
                  gradientTo: option.gradientTo,
                  radius: remRadius(option.radius),
                },
                { ...option.attributes?.style, ...option.style },
              )}
            >
              {content(
                option.icon,
                option.children ?? option.label,
                option.iconPosition ?? "left",
              )}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default ButtonGroup;
