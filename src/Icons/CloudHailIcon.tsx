import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export type CloudHailIconProps = IconProps;

/* Drawn from scratch for Stackdiorama; own proportions, no library glyph copied. */
export function CloudHailIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M6.4 16.8h11a4.2 4.2 0 0 0 .8-8.3A5.8 5.8 0 0 0 6 6.8a4.5 4.5 0 0 0 .4 10Z" />
      <path d="M8.8 18.6l-.8 2M12.6 18.6l-.8 2M16.4 18.6l-.8 2" />
      <path d="M9.6 21.6h.01M14.4 21.6h.01" strokeWidth="2.6" />
    </svg>
  );
}
export default CloudHailIcon;
