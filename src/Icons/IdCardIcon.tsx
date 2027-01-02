import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function IdCardIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="2.5" y="5" width="19" height="14" rx="2"/><circle cx="8" cy="10.5" r="2"/><path d="M5 16.5c.8-1.6 5.2-1.6 6 0M14 9.5h4.5M14 13h4.5"/>
    </svg>
  );
}
export default IdCardIcon;
