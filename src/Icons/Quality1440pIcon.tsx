import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface Quality1440pIconProps extends IconProps {
  variant?: "mono" | "original";
}

// Plain resolution text only: no badge and no monitor frame. Every
// label shares one cap height and the viewBox widens with the label,
// so short and long labels keep the same optical size.
export function Quality1440pIcon({ size = 24, width, height, variant = "mono", ...props }: Quality1440pIconProps) {
  const color = variant === "original" ? "#2D6CDF" : "currentColor";
  return (
    <svg viewBox="0 0 43.0 24" width={width ?? (typeof size === "number" ? size * 1.792 : size)} height={height ?? size} preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <text x="21.5" y="12.6" textAnchor="middle" dominantBaseline="central" fontFamily="Arial, Helvetica, sans-serif" fontSize="12.5" fontWeight="800" letterSpacing="0.3" fill={color} stroke="none">1440p</text>
    </svg>
  );
}
export default Quality1440pIcon;
