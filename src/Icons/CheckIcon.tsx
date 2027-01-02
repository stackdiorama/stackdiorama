import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function CheckIcon({ size, width, height, ...props }: IconProps) {
  return (<svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}><path d="m4 12 5 5L20 6"/></svg>);
}
export default CheckIcon;
