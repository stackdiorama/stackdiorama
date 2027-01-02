import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface TunecoreIconProps extends IconProps {
  variant?: "mono" | "original";
}

// TuneCore wordmark, redrawn as plain text from the official logo
// (tunecore.com); the brand has no separate symbol mark.
export function TunecoreIcon({ size = 24, width, height, variant = "mono", ...props }: TunecoreIconProps) {
  const color = variant === "original" ? "#000000" : "currentColor";
  return (
    <svg viewBox="0 0 69.7 24" width={width ?? (typeof size === "number" ? size * 2.904 : size)} height={height ?? size} preserveAspectRatio="xMidYMid meet" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <text x="34.85" y="12.6" textAnchor="middle" dominantBaseline="central" fontFamily="Arial, Helvetica, sans-serif" fontSize="13" fontWeight="800" letterSpacing="0.1" fill={color} stroke="none">TuneCore</text>
    </svg>
  );
}
export default TunecoreIcon;
