import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface Quality720pIconProps extends IconProps {
  variant?: "mono" | "original";
}

// Plain resolution text only: no badge and no monitor frame. Every
// label shares one cap height and the viewBox widens with the label,
// so short and long labels keep the same optical size.
export function Quality720pIcon({ size = 24, width, height, variant = "mono", ...props }: Quality720pIconProps) {
  const color = variant === "original" ? "#147A6B" : "currentColor";
  return (
    <svg viewBox="0 0 34.9 24" width={width ?? (typeof size === "number" ? size * 1.454 : size)} height={height ?? size} preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <text x="17.45" y="12.6" textAnchor="middle" dominantBaseline="central" fontFamily="Arial, Helvetica, sans-serif" fontSize="12.5" fontWeight="800" letterSpacing="0.3" fill={color} stroke="none">720p</text>
    </svg>
  );
}
export default Quality720pIcon;
