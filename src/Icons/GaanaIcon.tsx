import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GaanaIconProps extends IconProps {
  variant?: "mono" | "original";
}

// Gaana g with its music note, redrawn in stroke from the
// official logo (gaana.com).
export function GaanaIcon({ size = 24, width, height, variant = "mono", ...props }: GaanaIconProps) {
  const color = variant === "original" ? "#E72C30" : "currentColor";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size} preserveAspectRatio="xMidYMid meet" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M19.6 11.5a7.6 7.6 0 1 1-2.3-5.4" />
      <path d="M12.2 11.5h7.4v3.6" />
      <circle cx="16.9" cy="18.2" r="2.3" />
      <path d="M19.2 18.2V9.8" />
    </svg>
  );
}
export default GaanaIcon;
