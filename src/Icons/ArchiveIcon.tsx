import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface ArchiveIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Drawn from scratch for Stackdiorama; own proportions, no library glyph copied. */
export function ArchiveIcon({ size = 24, width, height, variant = "mono", ...props }: ArchiveIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="2.8" y="4.2" width="18.4" height="4.6" rx="1.2" fill={original ? "#D6A15C" : "none"} stroke={original ? "#92400E" : "currentColor"} />
      <path d="M4.8 8.8v9.4a2 2 0 0 0 2 2h10.4a2 2 0 0 0 2-2V8.8" fill={original ? "#F5D7A1" : "none"} stroke={original ? "#92400E" : "currentColor"} />
      <path d="M9.6 13.4h4.8" stroke={original ? "#92400E" : "currentColor"} />
    </svg>
  );
}
export default ArchiveIcon;
