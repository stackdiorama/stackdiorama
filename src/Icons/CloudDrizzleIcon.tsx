import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export type CloudDrizzleIconProps = IconProps;

/* Drawn from scratch for Stackdiorama; own proportions, no library glyph copied. */
export function CloudDrizzleIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M6.4 16.8h11a4.2 4.2 0 0 0 .8-8.3A5.8 5.8 0 0 0 6 6.8a4.5 4.5 0 0 0 .4 10Z" />
      <path d="M8.6 19h.01M12.4 20.6h.01M16.2 19h.01" strokeWidth="2.6" />
    </svg>
  );
}
export default CloudDrizzleIcon;
