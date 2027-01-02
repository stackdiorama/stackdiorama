import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function ArrowRightIcon({ size, width, height, ...props }: IconProps) {
  return (<svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}><path d="M4 12h16M14 6l6 6-6 6"/></svg>);
}
export default ArrowRightIcon;
