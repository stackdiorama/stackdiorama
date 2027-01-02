import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export type InboxIconProps = IconProps;

/* Drawn from scratch for Stackdiorama; own proportions, no library glyph copied. */
export function InboxIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M4.4 5.6h15.2l1.4 11a2 2 0 0 1-2 2.2H5a2 2 0 0 1-2-2.2Z" />
      <path d="M3.4 13.4h5l1.4 2.4h4.4l1.4-2.4h5" />
    </svg>
  );
}
export default InboxIcon;
