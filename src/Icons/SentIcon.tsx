import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export type SentIconProps = IconProps;

/* Drawn from scratch for Stackdiorama; own proportions, no library glyph copied. */
export function SentIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M20.6 3.8 3.4 10.8l6.6 2.8 2.6 6.6Z" />
      <path d="M20.6 3.8 10 13.6l6.4-3" />
    </svg>
  );
}
export default SentIcon;
