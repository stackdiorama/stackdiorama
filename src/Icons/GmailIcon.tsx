import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface GmailIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official Gmail product logo (Google product logos): four-color M envelope. Mono separates the four parts with opacity steps and surface gaps. */
export function GmailIcon({ size = 24, width, height, variant = "mono", ...props }: GmailIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path fill={original ? "#4285F4" : "currentColor"} d="M2.5 6.2v11.6a1.7 1.7 0 0 0 1.7 1.7h2.3V10L2.5 6.2Z" />
      <path fill={original ? "#EA4335" : "currentColor"} d="M6.5 10V4.9L2.9 7.6a2 2 0 0 0-.4-1.4L12 12.4l9.5-6.2a2 2 0 0 0-.4 1.4L17.5 4.9V10L12 14Z" />
      <path fill={original ? "#FBBC04" : "currentColor"} fillOpacity={original ? 1 : 0.55} d="M17.5 10v9.5h2.3a1.7 1.7 0 0 0 1.7-1.7V6.2Z" />
      <path fill={original ? "#34A853" : "currentColor"} fillOpacity={original ? 1 : 0.3} d="M17.5 4.9 21.1 7.6c.3-.5.4-1 .4-1.4L17.5 4.9Z" />
      <path fill={original ? "#4285F4" : "currentColor"} fillOpacity={original ? 1 : 0.85} d="M2.5 13.5v4.3a1.7 1.7 0 0 0 1.7 1.7h2.3v-6Z" />
      <path fill={original ? "#34A853" : "currentColor"} fillOpacity={original ? 1 : 0.4} d="M17.5 13.5v6h2.3a1.7 1.7 0 0 0 1.7-1.7v-4.3Z" />
    </svg>
  );
}
export default GmailIcon;
