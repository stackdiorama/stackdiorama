import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export type WindIconProps = IconProps;

/* Drawn from scratch for Stackdiorama; own proportions, no library glyph copied. */
export function WindIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M3 8.6h9.4a2.8 2.8 0 1 0-2.8-2.8" />
      <path d="M2.4 13h14.2a3 3 0 1 1-3 3" />
      <path d="M3.6 17.8h6.6a2.2 2.2 0 1 1-2.2 2.2" />
    </svg>
  );
}
export default WindIcon;
