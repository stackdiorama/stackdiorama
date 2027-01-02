import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface FloIconProps extends IconProps {
  variant?: "mono" | "original";
}

// FLO F with the wave of the official logotype, redrawn in
// stroke (music-flo.com).
export function FloIcon({ size = 24, width, height, variant = "mono", ...props }: FloIconProps) {
  const color = variant === "original" ? "#3F3FFF" : "currentColor";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size} preserveAspectRatio="xMidYMid meet" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M5.5 4.5v15M5.5 5h10.5M5.5 11.5h7.5" />
      <path d="M13.5 17.8c2-1.8 5.5-1.8 7.5 0M15 20.6c1.2-1.1 3.3-1.1 4.5 0" />
    </svg>
  );
}
export default FloIcon;
