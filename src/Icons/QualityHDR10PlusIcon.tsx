import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface QualityHDR10PlusIconProps extends IconProps {
  variant?: "mono" | "original";
}

// Plain resolution text only: no badge and no monitor frame. Every
// label shares one cap height and the viewBox widens with the label,
// so short and long labels keep the same optical size.
export function QualityHDR10PlusIcon({ size = 24, width, height, variant = "mono", ...props }: QualityHDR10PlusIconProps) {
  const color = variant === "original" ? "#C22E35" : "currentColor";
  return (
    <svg viewBox="0 0 55.5 24" width={width ?? (typeof size === "number" ? size * 2.312 : size)} height={height ?? size} preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <text x="27.75" y="12.6" textAnchor="middle" dominantBaseline="central" fontFamily="Arial, Helvetica, sans-serif" fontSize="12.5" fontWeight="800" letterSpacing="0.3" fill={color} stroke="none">HDR10+</text>
    </svg>
  );
}
export default QualityHDR10PlusIcon;
