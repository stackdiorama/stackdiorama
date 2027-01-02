import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface KlaviyoIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Remade from the official Klaviyo favicon (klaviyo.com): black flag mark. Mono is one currentColor. */
export function KlaviyoIcon({ size = 24, width, height, variant = "mono", ...props }: KlaviyoIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path fill={original ? "#232426" : "currentColor"} d="M3 5.4h18l-4.6 6.6L21 18.6H3Z" />
    </svg>
  );
}
export default KlaviyoIcon;
