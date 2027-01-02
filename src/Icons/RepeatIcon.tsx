import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function RepeatIcon({ size, width, height, ...props }: IconProps) {
  return (<svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}><path d="m17 2 3 3-3 3"/><path d="M20 5H8a4 4 0 0 0-4 4v1"/><path d="m7 22-3-3 3-3"/><path d="M4 19h12a4 4 0 0 0 4-4v-1"/></svg>);
}
export default RepeatIcon;
