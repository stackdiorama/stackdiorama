import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export type SnoozedIconProps = IconProps;

/* Drawn from scratch for Stackdiorama; own proportions, no library glyph copied. */
export function SnoozedIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="2.6" y="6.4" width="16.4" height="11.6" rx="2" />
      <path d="M3.8 8.2 10.8 13l7-4.8" />
      <circle cx="17.8" cy="17.8" r="4.6" fill="var(--stackdiorama-surface, #ffffff)" />
      <path d="M19.8 15.2a3.4 3.4 0 1 0 1 4.6 4.2 4.2 0 0 1-1-4.6Z" fill="currentColor" stroke="none" />
    </svg>
  );
}
export default SnoozedIcon;
