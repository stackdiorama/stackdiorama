import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface AwsLambdaIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* AWS service icon in the official AWS category color. */
export function AwsLambdaIcon({ size = 24, width, height, variant = "mono", ...props }: AwsLambdaIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill={original ? "#ED7100" : "none"} stroke={original ? "none" : "currentColor"} strokeWidth="1.7" />
      <path d="M9 7l3.2 5L9.4 17M12.2 12l3.4 5" fill="none" stroke={original ? "#ffffff" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export default AwsLambdaIcon;
