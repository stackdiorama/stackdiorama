import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface ResendIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Brand mark path from Simple Icons (CC0), sourced from the official brand page https://resend.com/brand . Original uses the official brand color; mono is one currentColor. */
export function ResendIcon({ size = 24, width, height, variant = "mono", ...props }: ResendIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path fill={original ? "#000000" : "currentColor"} d="M14.679 0c4.648 0 7.413 2.765 7.413 6.434s-2.765 6.434-7.413 6.434H12.33L24 24h-8.245l-8.88-8.44c-.636-.588-.93-1.273-.93-1.86 0-.831.587-1.565 1.713-1.883l4.574-1.224c1.737-.465 2.936-1.81 2.936-3.572 0-2.153-1.761-3.4-3.939-3.4H0V0z" />
    </svg>
  );
}
export default ResendIcon;
