import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface AwsRoute53IconProps extends IconProps {
  variant?: "mono" | "original";
}

/* AWS service icon in the official AWS category color. */
export function AwsRoute53Icon({ size = 24, width, height, variant = "mono", ...props }: AwsRoute53IconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill={original ? "#8C4FFF" : "none"} stroke={original ? "none" : "currentColor"} strokeWidth="1.7" />
      <text x="12" y="15.2" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="6.2" fontWeight="900" fill={original ? "#ffffff" : "currentColor"}>R53</text>
    </svg>
  );
}
export default AwsRoute53Icon;
