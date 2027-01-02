import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface LandrIconProps extends IconProps {
  variant?: "mono" | "original";
}

// LANDR wordmark, redrawn as plain letterspaced text from the
// official logo (landr.com); the brand has no separate symbol mark.
export function LandrIcon({ size = 24, width, height, variant = "mono", ...props }: LandrIconProps) {
  const color = variant === "original" ? "#000000" : "currentColor";
  return (
    <svg viewBox="0 0 54.3 24" width={width ?? (typeof size === "number" ? size * 2.262 : size)} height={height ?? size} preserveAspectRatio="xMidYMid meet" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <text x="27.15" y="12.6" textAnchor="middle" dominantBaseline="central" fontFamily="Arial, Helvetica, sans-serif" fontSize="13" fontWeight="800" letterSpacing="0.8" fill={color} stroke="none">LANDR</text>
    </svg>
  );
}
export default LandrIcon;
