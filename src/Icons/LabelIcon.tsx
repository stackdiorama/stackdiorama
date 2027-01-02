import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export type LabelIconProps = IconProps;

/* Drawn from scratch for Stackdiorama; own proportions, no library glyph copied. */
export function LabelIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M4 4.6A1.6 1.6 0 0 1 5.6 3h5.2L20.4 12.6a2 2 0 0 1 0 2.8l-4.6 4.6a2 2 0 0 1-2.8 0L3.4 10.4A1.6 1.6 0 0 1 4 4.6Z" transform="translate(-0.6 0.4)" />
      <circle cx="8" cy="8" r="1.7" />
    </svg>
  );
}
export default LabelIcon;
