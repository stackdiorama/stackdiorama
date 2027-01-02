import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface BoomplayIconProps extends IconProps {
  variant?: "mono" | "original";
}

// Boomplay B with its play triangle, redrawn in stroke from
// the official logo (boomplay.com).
export function BoomplayIcon({ size = 24, width, height, variant = "mono", ...props }: BoomplayIconProps) {
  const color = variant === "original" ? "#00A651" : "currentColor";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size} preserveAspectRatio="xMidYMid meet" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M6 3.8v16.4M6 4.6h6.2a3.4 3.4 0 0 1 0 6.8H6m0 0h7.2a4.2 4.2 0 0 1 0 8.4H6" />
      <path d="m15.8 9.6 4.7 2.7-4.7 2.7Z" fill={color} stroke="none" />
    </svg>
  );
}
export default BoomplayIcon;
