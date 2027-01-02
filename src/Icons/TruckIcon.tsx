import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";


export interface TruckIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Drawn from scratch for Stackdiorama; own proportions, no library glyph copied. */
export function TruckIcon({ size = 24, width, height, variant = "mono", ...props }: TruckIconProps) {
  const original = variant === "original";
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M2.8 6.2h11.4v9.6H2.8Z" fill={original ? "#DBEAFE" : "none"} stroke={original ? "#2563EB" : "currentColor"} />
      <path d="M14.2 9.6h3.6l3.4 3.6v2.6h-7Z" fill={original ? "#BFDBFE" : "none"} stroke={original ? "#2563EB" : "currentColor"} />
      <path d="M15.8 11.2h1.8l1.8 2h-3.6Z" fill={original ? "#93C5FD" : "none"} stroke={original ? "#2563EB" : "currentColor"} />
      <path d="M2.8 18.6h2.4M9.8 18.6h4.6M19.4 18.6h1.8" stroke={original ? "#2563EB" : "currentColor"} />
      <circle cx="7.4" cy="18.6" r="2.1" fill={original ? "#1E293B" : "none"} stroke={original ? "#1E293B" : "currentColor"} />
      <circle cx="17" cy="18.6" r="2.1" fill={original ? "#1E293B" : "none"} stroke={original ? "#1E293B" : "currentColor"} />
      <circle cx="7.4" cy="18.6" r="0.5" fill={original ? "#ffffff" : "currentColor"} stroke="none" />
      <circle cx="17" cy="18.6" r="0.5" fill={original ? "#ffffff" : "currentColor"} stroke="none" />
    </svg>
  );
}
export default TruckIcon;
