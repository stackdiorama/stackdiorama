import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface QobuzIconProps extends IconProps {
  variant?: "mono" | "original";
}

// Qobuz Q mark: black ring with the orange tail of the official
// logo (qobuz.com), redrawn in stroke.
export function QobuzIcon({ size = 24, width, height, variant = "mono", ...props }: QobuzIconProps) {
  const color = variant === "original" ? "#000000" : "currentColor";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size} preserveAspectRatio="xMidYMid meet" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="10.8" cy="10.8" r="7.2" />
      <path d="m15.6 15.6 4.9 4.9" stroke={variant === "original" ? "#E49B2E" : "currentColor"} strokeWidth="2.6" />
    </svg>
  );
}
export default QobuzIcon;
