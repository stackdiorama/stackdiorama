import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface BrazeIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official Braze favicon (braze.com): purple circled b. Mono is one currentColor. */
export function BrazeIcon({ size = 24, width, height, variant = "mono", ...props }: BrazeIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="12" cy="12" r="10" fill="none" stroke={original ? "#801CD7" : "currentColor"} strokeWidth="2" />
      <path d="M10.2 5.8v10.4c0 1.4 1 2.4 2.4 2.4 2 0 3.4-1.5 3.4-3.6s-1.4-3.5-3.3-3.5c-1 0-1.9.4-2.5 1.1" fill="none" stroke={original ? "#801CD7" : "currentColor"} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
export default BrazeIcon;
