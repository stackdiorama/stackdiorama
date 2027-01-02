import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export type SearchIconProps = IconProps;

/* Drawn from scratch for Stackdiorama; own proportions, no library glyph copied. */
export function SearchIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="10.6" cy="10.6" r="6.6" />
      <path d="M15.6 15.6 20.6 20.6" strokeWidth="2.1" />
      <path d="M7.6 8.2a3.6 3.6 0 0 1 2.4-1.6" />
    </svg>
  );
}
export default SearchIcon;
