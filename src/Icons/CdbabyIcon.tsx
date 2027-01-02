import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface CdbabyIconProps extends IconProps {
  variant?: "mono" | "original";
}

// CD Baby lowercase wordmark in the brand teal, redrawn as plain
// text from the official logo (cdbaby.com).
export function CdbabyIcon({ size = 24, width, height, variant = "mono", ...props }: CdbabyIconProps) {
  const color = variant === "original" ? "#40BCD0" : "currentColor";
  return (
    <svg viewBox="0 0 54.8 24" width={width ?? (typeof size === "number" ? size * 2.283 : size)} height={height ?? size} preserveAspectRatio="xMidYMid meet" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <text x="27.4" y="12.6" textAnchor="middle" dominantBaseline="central" fontFamily="Arial, Helvetica, sans-serif" fontSize="13" fontWeight="800" letterSpacing="0.1" fill={color} stroke="none">cd baby</text>
    </svg>
  );
}
export default CdbabyIcon;
