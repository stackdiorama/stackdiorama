import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export type TrashIconProps = IconProps;

/* Drawn from scratch for Stackdiorama; own proportions, no library glyph copied. */
export function TrashIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M3.6 6.4h16.8" />
      <path d="M9.4 6.4V4.6a1.4 1.4 0 0 1 1.4-1.4h2.4a1.4 1.4 0 0 1 1.4 1.4v1.8" />
      <path d="M5.4 6.4 6.6 19a2 2 0 0 0 2 1.8h6.8a2 2 0 0 0 2-1.8l1.2-12.6" />
      <path d="M10 10.4v6.4M14 10.4v6.4" />
    </svg>
  );
}
export default TrashIcon;
