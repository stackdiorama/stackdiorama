import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface Quality60FpsIconProps extends IconProps {
  variant?: "mono" | "original";
}

// Plain resolution text only: no badge and no monitor frame. Every
// label shares one cap height and the viewBox widens with the label,
// so short and long labels keep the same optical size.
export function Quality60FpsIcon({ size = 24, width, height, variant = "mono", ...props }: Quality60FpsIconProps) {
  const color = variant === "original" ? "#FF8A47" : "currentColor";
  return (
    <svg viewBox="0 0 47.5 24" width={width ?? (typeof size === "number" ? size * 1.979 : size)} height={height ?? size} preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <text x="23.75" y="12.6" textAnchor="middle" dominantBaseline="central" fontFamily="Arial, Helvetica, sans-serif" fontSize="12.5" fontWeight="800" letterSpacing="0.3" fill={color} stroke="none">60FPS</text>
    </svg>
  );
}
export default Quality60FpsIcon;
