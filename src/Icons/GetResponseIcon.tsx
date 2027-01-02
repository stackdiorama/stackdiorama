import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface GetResponseIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official GetResponse favicon (getresponse.com): blue envelope with the white smile curve. Mono envelope is currentColor with a surface-gap smile. */
export function GetResponseIcon({ size = 24, width, height, variant = "mono", ...props }: GetResponseIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="2" y="5" width="20" height="14" rx="2.4" fill={original ? "#00B2FF" : "currentColor"} />
      <path fill={original ? "#0077C8" : "currentColor"} fillOpacity={original ? 1 : 0.55} d="M2 14.5h20v2.1a2.4 2.4 0 0 1-2.4 2.4H4.4A2.4 2.4 0 0 1 2 16.6Z" />
      <path d="M5.4 9.4a8.6 8.6 0 0 0 13.2 0" fill="none" stroke={original ? "#ffffff" : "var(--stackdiorama-surface, #ffffff)"} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
export default GetResponseIcon;
