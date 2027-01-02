import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface DirectAdminIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official DirectAdmin symbol artwork from directadmin.com. */
export function DirectAdminIcon({ size = 24, width, height, variant = "mono", ...props }: DirectAdminIconProps) {
  const mono = variant !== "original";
  return (
    <svg viewBox="0 0 100 100" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <g transform="rotate(-45 57.071 32.929)">
        <path fill={mono ? "currentColor" : "#31B7E9"} opacity={mono ? 0.72 : undefined} d="m20 0v20h-20v18h40v-38z" />
        <rect fill={mono ? "currentColor" : "#0682B4"} y="36" width="40" height="4" />
        <path fill={mono ? "currentColor" : "#31B7E9"} d="m50 0v50h-50v18h70v-68z" />
        <rect fill={mono ? "currentColor" : "#0682B4"} y="66" width="70" height="4" />
      </g>
    </svg>
  );
}
export default DirectAdminIcon;
