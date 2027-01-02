import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface AnghamiIconProps extends IconProps {
  variant?: "mono" | "original";
}

// Anghami flowing-lines mark in the brand purple, redrawn in
// stroke from the official logo (anghami.com).
export function AnghamiIcon({ size = 24, width, height, variant = "mono", ...props }: AnghamiIconProps) {
  const color = variant === "original" ? "#945CFF" : "currentColor";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size} preserveAspectRatio="xMidYMid meet" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M3 8.5c3-2.6 6-2.6 9 0s6 2.6 9 0" />
      <path d="M3 12.5c3-2.6 6-2.6 9 0s6 2.6 9 0" opacity=".65" />
      <path d="M3 16.5c3-2.6 6-2.6 9 0s6 2.6 9 0" opacity=".35" />
    </svg>
  );
}
export default AnghamiIcon;
