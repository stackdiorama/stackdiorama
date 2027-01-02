import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface KitIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official Kit favicon (kit.com): black K on the brand blue tile. Mono tile is currentColor with a surface-gap K. */
export function KitIcon({ size = 24, width, height, variant = "mono", ...props }: KitIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="2" y="2" width="20" height="20" rx="2" fill={original ? "#44B1FF" : "currentColor"} />
      <path fill={original ? "#1E1E1E" : "var(--stackdiorama-surface, #ffffff)"} d="M7 5.5h3.4v5l4-5h4.1l-4.6 5.6 4.9 7.4h-4l-3.2-5-1.2 1.4v3.6H7Z" />
    </svg>
  );
}
export default KitIcon;
