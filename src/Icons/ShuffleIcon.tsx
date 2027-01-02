import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function ShuffleIcon({ size, width, height, ...props }: IconProps) {
  return (<svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}><path d="M4 6h4l10 12h2"/><path d="m17 15 3 3-3 3"/><path d="M4 18h4l2.5-3"/><path d="m13.5 9 2.5-3h4"/><path d="m17 3 3 3-3 3"/></svg>);
}
export default ShuffleIcon;
