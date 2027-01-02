import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function PlaylistIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M4 6h13M4 10h13M4 14h7"/><path d="M14 15v6l5-3Z" fill="currentColor" stroke="none"/>
    </svg>
  );
}
export default PlaylistIcon;
