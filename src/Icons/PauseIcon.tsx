import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function PauseIcon({ size, width, height, ...props }: IconProps) {
  return (<svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}><path d="M7 5v14M17 5v14" /></svg>);
}
export default PauseIcon;
