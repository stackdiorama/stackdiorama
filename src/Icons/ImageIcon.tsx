import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface ImageIconProps extends IconProps {
  variant?: "mono" | "original";
}

export function ImageIcon({ size = 24, width, height, variant = "mono", ...props }: ImageIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size} preserveAspectRatio="xMidYMid meet" fill="none" stroke={original ? "#0F766E" : "currentColor"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="3" y="4" width="18" height="16" rx="2" fill={original ? "#CCFBF1" : "none"} />
      <circle cx="9" cy="10" r="2" fill={original ? "#F59E0B" : "none"} stroke={original ? "none" : "currentColor"} />
      <path d="m4 18 5.5-5.5 3.5 3.5L17.5 11 21 14.5" fill={original ? "#0F766E" : "none"} stroke={original ? "none" : "currentColor"} opacity={original ? 0.75 : undefined} />
    </svg>
  );
}
export default ImageIcon;
