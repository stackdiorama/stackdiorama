import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function VolumeIcon({ size, width, height, ...props }: IconProps) {
  return (<svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15 9a4 4 0 0 1 0 6"/><path d="M18 6a8 8 0 0 1 0 12"/></svg>);
}
export default VolumeIcon;
