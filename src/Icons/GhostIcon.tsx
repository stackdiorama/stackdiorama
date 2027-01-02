import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface GhostIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official Ghost icon (github.com/TryGhost/Admin public/assets/icons/icon.svg): ghost silhouette with surface-gap eyes. Original is brand ink; mono is one currentColor. */
export function GhostIcon({ size = 24, width, height, variant = "mono", ...props }: GhostIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path fill={original ? "#15171A" : "currentColor"} d="M12 2.4a8.4 8.4 0 0 1 8.4 8.4v10.8l-2.8-2.2-2.8 2.2-2.8-2.2-2.8 2.2-2.8-2.2-2.8 2.2V10.8A8.4 8.4 0 0 1 12 2.4Z" />
      <circle cx="8.8" cy="11" r="1.5" fill="var(--stackdiorama-surface, #ffffff)" />
      <circle cx="15.2" cy="11" r="1.5" fill="var(--stackdiorama-surface, #ffffff)" />
    </svg>
  );
}
export default GhostIcon;
