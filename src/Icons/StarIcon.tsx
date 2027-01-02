import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export type StarIconProps = IconProps;

/* Drawn from scratch for Stackdiorama; own proportions, no library glyph copied. */
export function StarIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M12.0 2.8L14.4 8.9L20.9 9.3L15.9 13.5L17.5 19.8L12.0 16.3L6.5 19.8L8.1 13.5L3.1 9.3L9.6 8.9Z" />
    </svg>
  );
}
export default StarIcon;
