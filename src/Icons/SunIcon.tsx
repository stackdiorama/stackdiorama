import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface SunIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Drawn from scratch for Stackdiorama; own proportions, no library glyph copied. */
export function SunIcon({ size = 24, width, height, variant = "mono", ...props }: SunIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="12" cy="12" r="4.4" stroke={original ? "#F59E0B" : "currentColor"} fill={original ? "#FDE68A" : "none"} />
      <path d="M12 2.4v2.6M12 19v2.6M2.4 12H5M19 12h2.6M5.2 5.2l1.8 1.8M17 17l1.8 1.8M18.8 5.2 17 7M7 17l-1.8 1.8" stroke={original ? "#F59E0B" : "currentColor"} />
    </svg>
  );
}
export default SunIcon;
