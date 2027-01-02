import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface FastmailIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official Fastmail favicon artwork (fastmail.com/favicon.svg): blue ring around the yellow and ink envelope. Mono separates ring and envelope with opacity. */
export function FastmailIcon({ size = 24, width, height, variant = "mono", ...props }: FastmailIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path fill={original ? "#69B3E7" : "currentColor"} d="M12 1.8a10.2 10.2 0 1 1-7.2 17.4l1.7-2.4A7.6 7.6 0 1 0 12 4.4c2.5 0 4.7 1.2 6.1 3l2.1-1.6A10.2 10.2 0 0 0 12 1.8Z" />
      <path fill={original ? "#2E7CC4" : "currentColor"} fillOpacity={original ? 1 : 0.55} d="M4.8 19.2A10.2 10.2 0 0 1 1.8 12c0-1.4.3-2.8.8-4l2.6.7a7.6 7.6 0 0 0 1.3 8.1Z" />
      <path fill={original ? "#FFC107" : "currentColor"} d="M7 8.6v6.8l3.1-.9L12 12Z" />
      <path fill={original ? "#1B1E20" : "currentColor"} d="M7 15.4h10v-6.8l-5 3.4Z" />
    </svg>
  );
}
export default FastmailIcon;
