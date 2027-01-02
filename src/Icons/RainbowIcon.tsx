import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface RainbowIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Drawn from scratch for Stackdiorama. Original is a colored rainbow; mono keeps band separation with opacity steps. */
export function RainbowIcon({ size = 24, width, height, variant = "mono", ...props }: RainbowIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M3 18a9 9 0 0 1 18 0" stroke={original ? "#EF4444" : "currentColor"} strokeWidth="2" />
      <path d="M5.6 18a6.4 6.4 0 0 1 12.8 0" stroke={original ? "#F97316" : "currentColor"} strokeOpacity={original ? 1 : 0.75} strokeWidth="2" />
      <path d="M8.2 18a3.8 3.8 0 0 1 7.6 0" stroke={original ? "#22C55E" : "currentColor"} strokeOpacity={original ? 1 : 0.5} strokeWidth="2" />
      <path d="M10.8 18a1.2 1.2 0 0 1 2.4 0" stroke={original ? "#3B82F6" : "currentColor"} strokeOpacity={original ? 1 : 0.35} strokeWidth="2" />
      <path d="M2.6 20.4h4.6M16.8 20.4h4.6" stroke={original ? "#38BDF8" : "currentColor"} />
    </svg>
  );
}
export default RainbowIcon;
