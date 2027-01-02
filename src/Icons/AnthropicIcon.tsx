import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface AnthropicIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Anthropic mark, tight viewBox around the official artwork.
   Source: https://www.anthropic.com
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the brand ink; Mono renders
   the complete mark in one currentColor. */
const path =
  "M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7442l1.3693-3.5527h7.0052l1.3693 3.5528h3.7442L10.5363 3.5409Zm-.3712 10.2232 2.2914-5.9456 2.2914 5.9456Z";

export function AnthropicIcon({ size = 24, width, height, variant = "mono", style, ...props }: AnthropicIconProps) {
  return (
    <svg viewBox="0 3.541 24 16.918" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      style={variant === "original" ? { color: "#191919", ...style } : style} {...safeIconProps(props)}>
      <path fill="currentColor" stroke="none" d={path} />
    </svg>
  );
}
export default AnthropicIcon;
