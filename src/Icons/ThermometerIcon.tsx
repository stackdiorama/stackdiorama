import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface ThermometerIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Drawn from scratch for Stackdiorama; own proportions, no library glyph copied. */
export function ThermometerIcon({ size = 24, width, height, variant = "mono", ...props }: ThermometerIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M10.4 4.2a1.8 1.8 0 0 1 3.6 0v8.6a4.4 4.4 0 1 1-3.6 0Z" stroke={original ? "#0EA5E9" : "currentColor"} />
      <path d="M12.2 8v8.4" stroke={original ? "#EF4444" : "currentColor"} strokeWidth="2.4" />
      <circle cx="12.2" cy="17.8" r="2" fill={original ? "#EF4444" : "currentColor"} stroke="none" />
      <path d="M16.6 6.4h2M16.6 9.6h2M16.6 12.8h2" stroke={original ? "#0EA5E9" : "currentColor"} />
    </svg>
  );
}
export default ThermometerIcon;
