import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface PurelymailIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official Purelymail favicon (purelymail.com): purple envelope with the eye badge. Mono is one currentColor with opacity fill. */
export function PurelymailIcon({ size = 24, width, height, variant = "mono", ...props }: PurelymailIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="2.4" y="7" width="19.2" height="13" rx="2.4" fill={original ? "#E8A0D8" : "currentColor"} fillOpacity={original ? 1 : 0.3} stroke={original ? "#7B1E8F" : "currentColor"} strokeWidth="1.9" />
      <path d="M4 9.4 12 15l8-5.6" fill="none" stroke={original ? "#7B1E8F" : "currentColor"} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="7" r="4" fill={original ? "#ffffff" : "var(--stackdiorama-surface, #ffffff)"} stroke={original ? "#7B1E8F" : "currentColor"} strokeWidth="1.9" />
      <path fill={original ? "#7B1E8F" : "currentColor"} d="M12 4.6a2.4 2.4 0 1 0 2.4 2.4A3.4 3.4 0 0 1 12 4.6Z" />
    </svg>
  );
}
export default PurelymailIcon;
