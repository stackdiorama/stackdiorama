import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface Quality8KIconProps extends IconProps {
  variant?: "mono" | "original";
}

// Plain resolution text only: no badge and no monitor frame. Every
// label shares one cap height and the viewBox widens with the label,
// so short and long labels keep the same optical size.
export function Quality8KIcon({ size = 24, width, height, variant = "mono", ...props }: Quality8KIconProps) {
  const color = variant === "original" ? "#B7791F" : "currentColor";
  return (
    <svg viewBox="0 0 20.3 24" width={width ?? (typeof size === "number" ? size * 0.846 : size)} height={height ?? size} preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <text x="10.15" y="12.6" textAnchor="middle" dominantBaseline="central" fontFamily="Arial, Helvetica, sans-serif" fontSize="12.5" fontWeight="800" letterSpacing="0.3" fill={color} stroke="none">8K</text>
    </svg>
  );
}
export default Quality8KIcon;
