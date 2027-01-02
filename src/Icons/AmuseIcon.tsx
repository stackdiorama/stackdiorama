import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface AmuseIconProps extends IconProps {
  variant?: "mono" | "original";
}

// Amuse lowercase wordmark, redrawn as plain text from the
// official logo (amuse.io); the brand has no separate symbol mark.
export function AmuseIcon({ size = 24, width, height, variant = "mono", ...props }: AmuseIconProps) {
  const color = variant === "original" ? "#7B2FF7" : "currentColor";
  return (
    <svg viewBox="0 0 42.4 24" width={width ?? (typeof size === "number" ? size * 1.767 : size)} height={height ?? size} preserveAspectRatio="xMidYMid meet" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <text x="21.2" y="12.6" textAnchor="middle" dominantBaseline="central" fontFamily="Arial, Helvetica, sans-serif" fontSize="13" fontWeight="800" letterSpacing="0.1" fill={color} stroke="none">amuse</text>
    </svg>
  );
}
export default AmuseIcon;
