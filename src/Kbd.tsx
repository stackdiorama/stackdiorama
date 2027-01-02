import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { customStyle, optionalColor, safeBackground, safeGradient } from "./customize";

export interface KbdProps {
  children: ReactNode;
  background?: string;
  color?: string;
  radius?: number | string;
  gradientVia?: string;
  gradientAngle?: number;
  className?: string;
  style?: CSSProperties;
  /** Custom attributes spread on the root element. */
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}
export function Kbd({ children, background, color, radius, className = "", style, attributes, gradient, gradientFrom, gradientVia, gradientTo, gradientAngle = 135 }: KbdProps) {
  const gradientBackground = gradient ? safeGradient(`linear-gradient(${gradientAngle}deg, ${gradientFrom ?? "#ff5a5f"}${gradientVia ? `, ${gradientVia}` : ""}, ${gradientTo ?? "#ff8a47"})`) : undefined;
  return (
    <kbd {...attributes} className={`inline-flex items-center justify-center box-border whitespace-nowrap select-none align-middle [font-family:var(--stackdiorama-font-mono)] text-[11px] font-normal [color:var(--stackdiorama-muted)] [background:var(--stackdiorama-surface-2)] [border:1px_solid_var(--stackdiorama-border)] [border-bottom-width:2px] [border-radius:6px] [padding:1px_6px] ${className} ${attributes?.className ?? ""}`.trim()}
      style={customStyle({ background: safeBackground(gradientBackground ?? background), color: optionalColor(color), borderRadius: radius, ...attributes?.style }, { gradient: false, background: safeBackground(gradientBackground ?? background) }, style)}>
      {children}
    </kbd>
  );
}

export default Kbd;
