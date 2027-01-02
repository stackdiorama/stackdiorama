import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function BusIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="4" y="3" width="16" height="14" rx="2"/><path d="M4 10h16"/><path d="M7.5 13.5h.01M16.5 13.5h.01"/><path d="M7 17v3M17 17v3"/><path d="M9 6.5h6"/>
    </svg>
  );
}
export default BusIcon;
