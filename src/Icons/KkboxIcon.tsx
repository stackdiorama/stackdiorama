import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface KkboxIconProps extends IconProps {
  variant?: "mono" | "original";
}

// KKBOX K in its rounded box, redrawn in stroke from the
// official logo (kkbox.com).
export function KkboxIcon({ size = 24, width, height, variant = "mono", ...props }: KkboxIconProps) {
  const color = variant === "original" ? "#00B8C4" : "currentColor";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size} preserveAspectRatio="xMidYMid meet" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="4.5" />
      <path d="M9.2 7.8v8.4M15.2 7.8l-5.4 4.2 5.4 4.2" />
    </svg>
  );
}
export default KkboxIcon;
