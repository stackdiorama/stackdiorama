import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface JiosaavnIconProps extends IconProps {
  variant?: "mono" | "original";
}

// JioSaavn note mark, redrawn in stroke from the official
// logo (jiosaavn.com).
export function JiosaavnIcon({ size = 24, width, height, variant = "mono", ...props }: JiosaavnIconProps) {
  const color = variant === "original" ? "#2BC5B4" : "currentColor";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size} preserveAspectRatio="xMidYMid meet" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M14.5 3.8v10.7a3.6 3.6 0 1 1-3.6-3.6" />
      <path d="M14.5 3.8c1 2.9 3.3 4.4 6.2 4.7" />
      <path d="M4.5 20.5c2.2-1.6 4.4-1.6 6.6 0" opacity=".6" />
    </svg>
  );
}
export default JiosaavnIcon;
