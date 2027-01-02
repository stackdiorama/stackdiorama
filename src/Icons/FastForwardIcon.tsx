import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function FastForwardIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="m3 5 8 7-8 7Z" fill="currentColor" stroke="none"/><path d="m13 5 8 7-8 7Z" fill="currentColor" stroke="none"/>
    </svg>
  );
}
export default FastForwardIcon;
