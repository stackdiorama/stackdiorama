import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface QualityHDRIconProps extends IconProps {
  variant?: "mono" | "original";
}

// Plain resolution text only: no badge and no monitor frame. Every
// label shares one cap height and the viewBox widens with the label,
// so short and long labels keep the same optical size.
export function QualityHDRIcon({ size = 24, width, height, variant = "mono", ...props }: QualityHDRIconProps) {
  const color = variant === "original" ? "#E8434A" : "currentColor";
  return (
    <svg viewBox="0 0 31.4 24" width={width ?? (typeof size === "number" ? size * 1.308 : size)} height={height ?? size} preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <text x="15.7" y="12.6" textAnchor="middle" dominantBaseline="central" fontFamily="Arial, Helvetica, sans-serif" fontSize="12.5" fontWeight="800" letterSpacing="0.3" fill={color} stroke="none">HDR</text>
    </svg>
  );
}
export default QualityHDRIcon;
