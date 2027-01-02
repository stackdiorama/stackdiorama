import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface CloudMoonIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Drawn from scratch for Stackdiorama. The cloud carries a surface separator gap so it stays readable over the moon in mono. */
export function CloudMoonIcon({ size = 24, width, height, variant = "mono", ...props }: CloudMoonIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M14.6 3.4a5.6 5.6 0 1 0 4.8 8.2 6.8 6.8 0 0 1-4.8-8.2Z" stroke={original ? "#6366F1" : "currentColor"} fill={original ? "#C7D2FE" : "none"} transform="translate(-6.2 -0.8) scale(0.98)" />
      <path d="M9 20.4h8.4a4 4 0 0 0 .8-7.9A5.4 5.4 0 0 0 8.6 10a4.2 4.2 0 0 0 .4 10.4Z" stroke="var(--stackdiorama-surface, #ffffff)" strokeWidth="3.8" />
      <path d="M9 20.4h8.4a4 4 0 0 0 .8-7.9A5.4 5.4 0 0 0 8.6 10a4.2 4.2 0 0 0 .4 10.4Z" stroke={original ? "#38BDF8" : "currentColor"} />
    </svg>
  );
}
export default CloudMoonIcon;
