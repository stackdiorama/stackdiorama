import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface LoopsIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official Loops favicon (loops.so): orange concentric offset loops. Mono is one currentColor. */
export function LoopsIcon({ size = 24, width, height, variant = "mono", ...props }: LoopsIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <g fill="none" stroke={original ? "#FF5500" : "currentColor"} strokeWidth="2.1">
        <circle cx="12" cy="12" r="9.6" />
        <circle cx="10.6" cy="12" r="6.7" />
        <circle cx="9.4" cy="12" r="3.9" />
      </g>
    </svg>
  );
}
export default LoopsIcon;
