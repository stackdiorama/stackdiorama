import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface MoonIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Drawn from scratch for Stackdiorama; own proportions, no library glyph copied. */
export function MoonIcon({ size = 24, width, height, variant = "mono", ...props }: MoonIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M19.6 15.4A8.6 8.6 0 1 1 8.6 4.4a7 7 0 0 0 11 11Z" stroke={original ? "#6366F1" : "currentColor"} fill={original ? "#C7D2FE" : "none"} />
      <path d="M17.4 4.2l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6Z" fill={original ? "#F59E0B" : "currentColor"} stroke="none" />
    </svg>
  );
}
export default MoonIcon;
