import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface MelonIconProps extends IconProps {
  variant?: "mono" | "original";
}

// Melon M in its green roundel with the leaf, redrawn in
// stroke from the official logo (melon.com).
export function MelonIcon({ size = 24, width, height, variant = "mono", ...props }: MelonIconProps) {
  const color = variant === "original" ? "#00CD3C" : "currentColor";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size} preserveAspectRatio="xMidYMid meet" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="12" cy="13" r="8" />
      <path d="M7 17.5v-8l5 5.2 5-5.2v8" />
      <path d="M12 5c.4-1.8 1.8-3 3.8-3.2-.2 2-1.6 3.2-3.8 3.2Z" fill={color} stroke="none" />
    </svg>
  );
}
export default MelonIcon;
