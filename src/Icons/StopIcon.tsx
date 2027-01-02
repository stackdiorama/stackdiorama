import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function StopIcon({ size, width, height, ...props }: IconProps) {
  return (<svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}><rect x="6" y="6" width="12" height="12" rx="1"/></svg>);
}
export default StopIcon;
