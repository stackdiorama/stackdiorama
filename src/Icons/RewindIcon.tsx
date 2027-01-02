import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function RewindIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M11 5v14L3 12Z" fill="currentColor" stroke="none"/><path d="M21 5v14l-8-7Z" fill="currentColor" stroke="none"/>
    </svg>
  );
}
export default RewindIcon;
