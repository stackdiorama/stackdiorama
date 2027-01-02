import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface SESIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official Amazon SES architecture service icon (aws.amazon.com/architecture/icons): white envelope on the Mars red tile. Mono tile is currentColor with a surface-gap envelope. */
export function SESIcon({ size = 24, width, height, variant = "mono", ...props }: SESIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="1.5" y="1.5" width="21" height="21" rx="3" fill={original ? "#DD344C" : "currentColor"} />
      <path fill={original ? "#ffffff" : "var(--stackdiorama-surface, #ffffff)"} d="M5 8.2h14a1 1 0 0 1 1 1v6.6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9.2a1 1 0 0 1 1-1Zm7 4.6L5.4 8.9h13.2Z" />
      <path fill={original ? "#BD0816" : "currentColor"} fillOpacity={original ? 1 : 0.55} d="M4 15.8v-6.4l8 5.2 8-5.2v6.4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z" opacity="0.35" />
    </svg>
  );
}
export default SESIcon;
