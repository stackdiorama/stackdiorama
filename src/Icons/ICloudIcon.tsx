import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface ICloudIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Brand mark path from Simple Icons (CC0), sourced from the official brand page https://commons.wikimedia.org/wiki/File:ICloud_logo.svg . Original uses the official brand color; mono is one currentColor. */
export function ICloudIcon({ size = 24, width, height, variant = "mono", ...props }: ICloudIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path fill={original ? "#3693F3" : "currentColor"} d="M13.762 4.29a6.51 6.51 0 0 0-5.669 3.332 3.571 3.571 0 0 0-1.558-.36 3.571 3.571 0 0 0-3.516 3A4.918 4.918 0 0 0 0 14.796a4.918 4.918 0 0 0 4.92 4.914 4.93 4.93 0 0 0 .617-.045h14.42c2.305-.272 4.041-2.258 4.043-4.589v-.009a4.594 4.594 0 0 0-3.727-4.508 6.51 6.51 0 0 0-6.511-6.27z" />
    </svg>
  );
}
export default ICloudIcon;
