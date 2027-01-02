import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export type MailOpenIconProps = IconProps;

/* Drawn from scratch for Stackdiorama; own proportions, no library glyph copied. */
export function MailOpenIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M4.2 10.4 12 3.8l7.8 6.6" />
      <path d="M3 9.8v8a2.2 2.2 0 0 0 2.2 2.2h13.6A2.2 2.2 0 0 0 21 17.8v-8l-9 5.4Z" />
    </svg>
  );
}
export default MailOpenIcon;
