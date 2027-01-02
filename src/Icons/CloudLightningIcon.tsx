import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface CloudLightningIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Drawn from scratch for Stackdiorama; own proportions, no library glyph copied. */
export function CloudLightningIcon({ size = 24, width, height, variant = "mono", ...props }: CloudLightningIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M6.4 16.8h11a4.2 4.2 0 0 0 .8-8.3A5.8 5.8 0 0 0 6 6.8a4.5 4.5 0 0 0 .4 10Z" stroke={original ? "#38BDF8" : "currentColor"} />
      <path d="M12.8 15.4 9.4 20h2.6l-1.2 3 4.4-5h-2.8Z" fill={original ? "#FACC15" : "currentColor"} stroke={original ? "#F59E0B" : "currentColor"} strokeWidth="1" />
    </svg>
  );
}
export default CloudLightningIcon;
