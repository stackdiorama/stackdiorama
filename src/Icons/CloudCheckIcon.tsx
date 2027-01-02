import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export type CloudCheckIconProps = IconProps;

/* Drawn from scratch for Stackdiorama; own proportions, no library glyph copied. */
export function CloudCheckIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M6.8 18.6h10.6a4.4 4.4 0 0 0 .9-8.7A6.2 6.2 0 0 0 6.2 8.4 4.8 4.8 0 0 0 6.8 18.6Z" />
      <path d="M9.2 13.8l2 2 3.8-4" />
    </svg>
  );
}
export default CloudCheckIcon;
