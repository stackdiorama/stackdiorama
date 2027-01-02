import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export type MailUnreadIconProps = IconProps;

/* Drawn from scratch for Stackdiorama; own proportions, no library glyph copied. */
export function MailUnreadIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="2.6" y="5.6" width="18.8" height="12.8" rx="2.2" />
      <path d="M3.8 7.6 12 13.2l8.2-5.6" />
      <circle cx="19.4" cy="5.2" r="3" fill="var(--stackdiorama-surface, #ffffff)" stroke="none" />
      <circle cx="19.4" cy="5.2" r="2.1" fill="currentColor" stroke="none" />
    </svg>
  );
}
export default MailUnreadIcon;
