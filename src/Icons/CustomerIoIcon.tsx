import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface CustomerIoIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official Customer.io favicon artwork (customer.io/favicon.svg): dark double chevron on the light green tile. Mono tile is currentColor with surface-gap chevrons. */
export function CustomerIoIcon({ size = 24, width, height, variant = "mono", ...props }: CustomerIoIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="1.8" y="1.8" width="20.4" height="20.4" rx="3.4" fill={original ? "#BDFFBD" : "currentColor"} />
      <path fill={original ? "#00262B" : "var(--stackdiorama-surface, #ffffff)"} d="M8 3.8h3.4l4.4 4.4-4.4 4.4H8l4.4-4.4Zm0 10.2h3.4l4.4 4.4-4.4 4.4H8l4.4-4.4Z" transform="translate(0.6 -1.8) scale(0.94)" />
    </svg>
  );
}
export default CustomerIoIcon;
