import type { CSSProperties, HTMLAttributes, MouseEvent, ReactNode } from "react";

import { customStyle, optionalColor, safeBackground } from "./customize";

export interface NavbarProps {
  brand?: ReactNode;
  /** Content before the brand, for example a mobile menu button. */
  leading?: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  onBrandClick?: (event: MouseEvent<HTMLElement>) => void;
  sticky?: boolean;
  background?: string;
  color?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  /** Custom attributes spread on the root element. */
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

export function Navbar({
  brand = "Stackdio", leading, children, actions, onBrandClick, sticky = false,
  background, color, radius, className = "", style, attributes, gradient, gradientFrom, gradientTo,
}: NavbarProps) {
  return (
    <header {...attributes} className={`stackdiorama-navbar flex items-center [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] gap-[0.375rem] px-[1rem] py-[0.625rem] [border-bottom:1px_solid_var(--stackdiorama-border)] flex-wrap [font-family:var(--stackdiorama-font)]${sticky ? " sticky top-[0] z-[60] [background:color-mix(in_srgb,var(--stackdiorama-surface)_88%,transparent)] [backdrop-filter:blur(0.875rem)]" : ""} ${className} ${attributes?.className ?? ""}`.trim()}
      style={customStyle(attributes?.style, { background: safeBackground(background), color: optionalColor(color), radius, gradient, gradientFrom, gradientTo }, style)}>
      {leading}
      <strong className={`flex-none flex items-center gap-[0.5625rem] [font-weight:800] [margin-right:0.625rem] [&_svg]:h-[1.75rem] [&_svg]:w-[1.5rem] [&_svg]:flex-none${onBrandClick ? " cursor-pointer" : ""}`}
        role={onBrandClick ? "button" : undefined}
        tabIndex={onBrandClick ? 0 : undefined}
        onKeyDown={onBrandClick ? (event) => {
          if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            event.currentTarget.click();
          }
        } : undefined}
        onClick={onBrandClick ? (event) => {
          // A nested link/button inside the brand owns its click.
          const nested = (event.target as HTMLElement).closest(
            "button, a, input, select, textarea, [role='button']",
          );
          if (nested && nested !== event.currentTarget) return;
          onBrandClick(event);
        } : undefined}>{brand}</strong>
      <nav>{children}</nav>
      <span className="stackdiorama-navbar__actions [margin-left:auto] flex gap-[0.5rem] flex-none items-center">{actions}</span>
    </header>
  );
}

/** Space name for Navbar. */
export const TopNav = Navbar;
export type TopNavProps = NavbarProps;

export default Navbar;
