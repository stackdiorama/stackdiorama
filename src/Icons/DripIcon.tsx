import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface DripIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official Drip favicon (drip.com): magenta droplet face. Mono is one currentColor. */
export function DripIcon({ size = 24, width, height, variant = "mono", ...props }: DripIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M12 2.8c3 3.8 5.4 7 5.4 10.2a5.4 5.4 0 1 1-10.8 0C6.6 9.8 9 6.6 12 2.8Z" fill="none" stroke={original ? "#F222F2" : "currentColor"} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="9.8" cy="13.4" r="1" fill={original ? "#F222F2" : "currentColor"} />
      <circle cx="14.2" cy="13.4" r="1" fill={original ? "#F222F2" : "currentColor"} />
      <path d="M9.6 16.2a3.2 3.2 0 0 0 4.8 0" fill="none" stroke={original ? "#F222F2" : "currentColor"} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
export default DripIcon;
