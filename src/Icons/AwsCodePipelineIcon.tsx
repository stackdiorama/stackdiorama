import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface AwsCodePipelineIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* AWS service icon in the official AWS category color. */
export function AwsCodePipelineIcon({ size = 24, width, height, variant = "mono", ...props }: AwsCodePipelineIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill={original ? "#C925D1" : "none"} stroke={original ? "none" : "currentColor"} strokeWidth="1.7" />
      <text x="12" y="15.2" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="8" fontWeight="900" fill={original ? "#ffffff" : "currentColor"}>CP</text>
    </svg>
  );
}
export default AwsCodePipelineIcon;
