import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function FloatingIcon({ size, width, height, ...props }: IconProps) {
  return (<svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}><rect x="3" y="5" width="18" height="14" rx="2"/><rect x="12" y="12" width="6" height="4" rx="1"/></svg>);
}
export default FloatingIcon;
