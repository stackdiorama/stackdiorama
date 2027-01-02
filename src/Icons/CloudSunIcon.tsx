import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface CloudSunIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Drawn from scratch for Stackdiorama. The cloud carries a surface separator gap so it stays readable over the sun in mono. */
export function CloudSunIcon({ size = 24, width, height, variant = "mono", ...props }: CloudSunIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="7.4" cy="7.2" r="3.6" stroke={original ? "#F59E0B" : "currentColor"} fill={original ? "#FDE68A" : "none"} />
      <path d="M7.4 1.2v2M1.4 7.2h2M3.2 3l1.4 1.4M11.6 3 10.2 4.4" stroke={original ? "#F59E0B" : "currentColor"} />
      <path d="M9 20.4h8.4a4 4 0 0 0 .8-7.9A5.4 5.4 0 0 0 8.6 10a4.2 4.2 0 0 0 .4 10.4Z" stroke="var(--stackdiorama-surface, #ffffff)" strokeWidth="3.8" />
      <path d="M9 20.4h8.4a4 4 0 0 0 .8-7.9A5.4 5.4 0 0 0 8.6 10a4.2 4.2 0 0 0 .4 10.4Z" stroke={original ? "#38BDF8" : "currentColor"} />
    </svg>
  );
}
export default CloudSunIcon;
