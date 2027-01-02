import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface AWeberIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official AWeber favicon (aweber.com): blue oval with white wave arcs. Mono body is currentColor with surface-gap arcs. */
export function AWeberIcon({ size = 24, width, height, variant = "mono", ...props }: AWeberIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path fill={original ? "#2B7EED" : "currentColor"} d="M8.6 2.4c5.8-1 11.4 2.6 12.6 8.4 1.1 5.4-2 10.4-7.2 11.4-2 .4-4.2.1-6-.9 3.4-2.4 4.6-6.8 3.4-11C10.4 6.6 8 4 5.4 3.4c1-.5 2.1-.8 3.2-1ZM3.4 5.2C1.9 8.6 1.7 13 3 16.8c.8 2.4 2.4 4.2 4.4 5.2-2.8-3-4-7.4-3.2-11.6.3-1.8 1-3.4 2-4.8-.9.2-1.9.1-2.8-.4Z" />
      <path d="M14.8 6.4c2.4 2.6 2.8 7 .8 10.4M11.6 5.2c3.4 3.2 4 8.6 1.4 12.8" fill="none" stroke={original ? "#ffffff" : "var(--stackdiorama-surface, #ffffff)"} strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}
export default AWeberIcon;
