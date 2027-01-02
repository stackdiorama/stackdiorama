import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface QualityDolbyVisionIconProps extends IconProps {
  variant?: "mono" | "original";
}

// Dolby double-D brand mark with the DOLBY VISION wordmark beside it.
// Mark redrawn from the official Dolby logo (dolby.com).
export function QualityDolbyVisionIcon({ size = 24, width, height, variant = "mono", ...props }: QualityDolbyVisionIconProps) {
  const color = variant === "original" ? "#000000" : "currentColor";
  return (
    <svg viewBox="0 0 52 24" width={width ?? (typeof size === "number" ? size * 2.167 : size)} height={height ?? size} preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path fillRule="evenodd" fill={color} stroke="none" transform="translate(0.5 4) scale(0.667)" d="M0 3.564v16.872h2.488c4.648 0 8.438-3.788 8.438-8.436s-3.79-8.436-8.438-8.436H0zm21.512 0c-4.648 0-8.438 3.788-8.438 8.436s3.79 8.436 8.438 8.436H24V3.564h-2.488z" />
      <text x="19.5" y="10.6" fontFamily="Arial, Helvetica, sans-serif" fontSize="6.4" fontWeight="800" letterSpacing="0.7" fill={color} stroke="none">DOLBY</text>
      <text x="19.5" y="19.6" fontFamily="Arial, Helvetica, sans-serif" fontSize="6.4" fontWeight="800" letterSpacing="0.7" fill={color} stroke="none">VISION</text>
    </svg>
  );
}
export default QualityDolbyVisionIcon;
