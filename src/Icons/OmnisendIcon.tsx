import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface OmnisendIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official Omnisend favicon (omnisend.com): white i mark on the black tile. Mono tile is currentColor with a surface-gap mark. */
export function OmnisendIcon({ size = 24, width, height, variant = "mono", ...props }: OmnisendIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="1.8" y="1.8" width="20.4" height="20.4" rx="4" fill={original ? "#000000" : "currentColor"} />
      <circle cx="13.4" cy="7.6" r="2.1" fill={original ? "#ffffff" : "var(--stackdiorama-surface, #ffffff)"} />
      <path fill={original ? "#ffffff" : "var(--stackdiorama-surface, #ffffff)"} d="M11.4 22.2c-.4-4.6.2-8 2-10.4l2.6 1.8c-1.2 1.8-1.7 4.6-1.4 8.6Z" />
    </svg>
  );
}
export default OmnisendIcon;
