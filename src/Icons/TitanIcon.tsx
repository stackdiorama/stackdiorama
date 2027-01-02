import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface TitanIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official Titan favicon (titan.email): black cube T outline. Mono is one currentColor. */
export function TitanIcon({ size = 24, width, height, variant = "mono", ...props }: TitanIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <g fill="none" stroke={original ? "#000000" : "currentColor"} strokeWidth="1.9" strokeLinejoin="round">
        <path d="M12 3.4 20 7.8v8.4l-8 4.4-8-4.4V7.8Z" />
        <path d="M4 7.8l8 4.2 8-4.2M12 12v8.6" />
      </g>
    </svg>
  );
}
export default TitanIcon;
