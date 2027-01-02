import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { customStyle, optionalColor, safeBackground, safeGradient } from "./customize";

export interface DividerProps extends HTMLAttributes<HTMLElement> {
  label?: ReactNode;
  /** Label content, used when label is not set. */
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> &
    Record<`data-${string}`, string | number | boolean | undefined>;
  orientation?: "horizontal" | "vertical";
  /** Bar color; with a label it also colors the text. */
  color?: string;
  className?: string;
  style?: CSSProperties;
  /** Bar background; with a label it paints the lines, winning over color. */
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
}

function chainHandlers<E>(
  first: ((event: E) => void) | undefined,
  second: ((event: E) => void) | undefined,
) {
  if (!first || !second) return second ?? first;
  return (event: E) => {
    first(event);
    second(event);
  };
}

/* Top-level HTML attributes and event handlers win over the same
   entries in `attributes`, except onClick, onMouseEnter,
   onMouseLeave, onFocus and onBlur, which run both handlers
   (attributes first). An explicit `style` wins last. */
export function Divider({
  label,
  children,
  attributes,
  orientation = "horizontal",
  color,
  className = "",
  style,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  radius,
  onClick,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  ...props
}: DividerProps) {
  const text = label ?? children;
  const hasText =
    text !== undefined && text !== null && text !== false && text !== "";
  const mergedClassName =
    `${attributes?.className ?? ""} ${className}`.trim();
  const handlers = {
    onClick: chainHandlers(attributes?.onClick, onClick),
    onMouseEnter: chainHandlers(attributes?.onMouseEnter, onMouseEnter),
    onMouseLeave: chainHandlers(attributes?.onMouseLeave, onMouseLeave),
    onFocus: chainHandlers(attributes?.onFocus, onFocus),
    onBlur: chainHandlers(attributes?.onBlur, onBlur),
  };
  const role = props.role ?? attributes?.role ?? "separator";
  const ariaOrientation =
    props["aria-orientation"] ??
    attributes?.["aria-orientation"] ??
    orientation;

  if (hasText) {
    // The horizontal label lines are the ::before/::after pseudo
    // elements; the customizable color/background/gradient paint
    // those lines through a CSS variable instead of the whole row.
    const line = gradient
      ? safeGradient(`linear-gradient(135deg, ${gradientFrom ?? "var(--stackdiorama-coral, #ff5a5f)"}, ${gradientTo ?? "var(--stackdiorama-orange, #ff8a47)"})`)
      : (background ?? color);
    const attributeStyle = { ...attributes?.style };
    if (
      gradient === false &&
      background === undefined &&
      color === undefined &&
      typeof attributeStyle.background === "string" &&
      attributeStyle.background.includes("linear-gradient")
    ) {
      // Same guard as the plain bar: gradient={false} must not leave a
      // gradient painted across the whole labelled row.
      delete attributeStyle.background;
    }
    const labelStyle = {
      ...attributeStyle,
      ...(line
        ? ({ "--stackdiorama-divider-line": safeBackground(line) } as CSSProperties)
        : null),
      ...(color ? { color: optionalColor(color) } : null),
      ...(radius !== undefined && orientation === "horizontal"
        ? ({
            "--stackdiorama-divider-radius":
              typeof radius === "number" ? `${radius}px` : radius,
          } as CSSProperties)
        : null),
      ...style,
    } as CSSProperties;
    if (orientation === "vertical") {
      // Pseudo-element lines are horizontal only, so a vertical
      // label gets real line spans painted the same way.
      const lineStyle: CSSProperties = {
        ...(line ? { background: safeBackground(line) } : null),
        ...(radius !== undefined ? { borderRadius: radius } : null),
      };
      const lineSpan = (
        <span
          aria-hidden="true"
          className="stackdiorama-divider__line w-[1px] flex-1 [background:var(--stackdiorama-border)]"
          style={lineStyle}
        />
      );
      return (
        <div
          {...attributes}
          {...props}
          {...handlers}
          className={`stackdiorama-divider stackdiorama-divider--label-vertical [margin:0_var(--stackdiorama-space-2)] flex flex-col items-center gap-[0.75rem] [align-self:stretch] [color:var(--stackdiorama-muted)] text-[0.8125rem] [font-family:var(--stackdiorama-font)] ${mergedClassName}`.trim()}
          role={role}
          aria-orientation={ariaOrientation}
          style={labelStyle}
        >
          {lineSpan}
          <span className="stackdiorama-divider__label">{text}</span>
          {lineSpan}
        </div>
      );
    }
    return (
      <div
        {...attributes}
        {...props}
        {...handlers}
        className={`stackdiorama-divider stackdiorama-divider--label stackdiorama-divider--horizontal [margin:1rem_0] flex items-center gap-[0.75rem] [color:var(--stackdiorama-muted)] text-[0.8125rem] [font-family:var(--stackdiorama-font)] ${mergedClassName}`.trim()}
        role={role}
        aria-orientation={ariaOrientation}
        style={labelStyle}
      >
        <span className="stackdiorama-divider__label">{text}</span>
      </div>
    );
  }

  // Plain divider: a 1px bar in the Space line color. The color prop
  // paints the bar when no background or gradient is set.
  const attributeStyle = { ...attributes?.style };
  if (
    gradient === false &&
    background === undefined &&
    color === undefined &&
    typeof attributeStyle.background === "string" &&
    attributeStyle.background.includes("linear-gradient")
  ) {
    // customStyle would repaint a disabled gradient coral; a divider
    // falls back to its line color instead.
    delete attributeStyle.background;
  }
  const barStyle = customStyle(
    { ...attributeStyle, ...(color ? { background: safeBackground(color) } : null) },
    { background: safeBackground(background), gradient, gradientFrom, gradientTo, radius },
    style,
  );
  if (orientation === "vertical") {
    return (
      <span
        {...attributes}
        {...props}
        {...handlers}
        className={`stackdiorama-divider stackdiorama-divider--vertical inline-block w-[1px] min-h-[1.2em] [margin:0_var(--stackdiorama-space-2)] [vertical-align:middle] [align-self:stretch] [background:var(--stackdiorama-border)] ${mergedClassName}`.trim()}
        role={role}
        aria-orientation={ariaOrientation}
        style={barStyle}
      />
    );
  }
  return (
    <hr
      {...attributes}
      {...props}
      {...handlers}
      className={`stackdiorama-divider stackdiorama-divider--horizontal border-0 h-[1px] [margin:1rem_0] [background:var(--stackdiorama-border)] ${mergedClassName}`.trim()}
      role={props.role ?? attributes?.role}
      aria-orientation={ariaOrientation}
      style={barStyle}
    />
  );
}

export default Divider;
