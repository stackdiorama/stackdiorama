import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface OutlookIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official Microsoft Outlook product icon: white O over the blue envelope tile. Mono tile is currentColor with surface-gap O and flap. */
export function OutlookIcon({ size = 24, width, height, variant = "mono", ...props }: OutlookIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="1.8" y="3" width="20.4" height="18" rx="3" fill={original ? "#0F6CBD" : "currentColor"} />
      <path fill={original ? "#28A8EA" : "currentColor"} fillOpacity={original ? 1 : 0.55} d="M10.5 6.5h8.8a2.9 2.9 0 0 1 2.9 2.9v5.2a2.9 2.9 0 0 1-2.9 2.9h-8.8Z" />
      <path d="M11.2 8.2 18.6 13l7.4-4.8" fill="none" stroke={original ? "#ffffff" : "var(--stackdiorama-surface, #ffffff)"} strokeWidth="1.7" transform="translate(-3.4 1.6) scale(0.82)" />
      <circle cx="8.6" cy="12" r="4.9" fill={original ? "#0F6CBD" : "currentColor"} stroke={original ? "#ffffff" : "var(--stackdiorama-surface, #ffffff)"} strokeWidth="1.6" />
      <circle cx="8.6" cy="12" r="2.5" fill={original ? "#0F6CBD" : "currentColor"} />
    </svg>
  );
}
export default OutlookIcon;
