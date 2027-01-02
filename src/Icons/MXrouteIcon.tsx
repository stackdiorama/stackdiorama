import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface MXrouteIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official MXroute brand mark (mxroute.com/brand-mark.svg): pink-purple gradient envelope. Mono envelope is currentColor with surface-gap folds. */
export function MXrouteIcon({ size = 24, width, height, variant = "mono", ...props }: MXrouteIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <defs><linearGradient id="stackdiorama-mxroute" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ED2278" /><stop offset="1" stopColor="#A32E91" /></linearGradient></defs>
      <rect x="2" y="5" width="20" height="14" rx="1.6" fill={original ? "url(#stackdiorama-mxroute)" : "currentColor"} />
      <path d="M3.4 6.6 12 13l8.6-6.4M3.8 17.8 9.4 12M20.2 17.8 14.6 12" fill="none" stroke={original ? "#ffffff" : "var(--stackdiorama-surface, #ffffff)"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export default MXrouteIcon;
