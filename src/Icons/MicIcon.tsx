import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function MicIcon({ size, width, height, ...props }: IconProps) {
  return (<svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>);
}
export default MicIcon;
