import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export type SettingsIconProps = IconProps;

/* Drawn from scratch for Stackdiorama: eight-tooth gear ring, deliberately unlike a sun. No library glyph copied. */
export function SettingsIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M19.26 10.59L21.55 11.00L21.55 13.00L19.26 13.41L18.13 16.14L19.46 18.04L18.04 19.46L16.14 18.13L13.41 19.26L13.00 21.55L11.00 21.55L10.59 19.26L7.86 18.13L5.96 19.46L4.54 18.04L5.87 16.14L4.74 13.41L2.45 13.00L2.45 11.00L4.74 10.59L5.87 7.86L4.54 5.96L5.96 4.54L7.86 5.87L10.59 4.74L11.00 2.45L13.00 2.45L13.41 4.74L16.14 5.87L18.04 4.54L19.46 5.96L18.13 7.86Z" />
      <circle cx="12" cy="12" r="3.4" />
    </svg>
  );
}
export default SettingsIcon;
