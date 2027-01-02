import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function KeyTabIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M3.5 12h13m0 0-4.5-4.5M16.5 12l-4.5 4.5"/><path d="M20.5 4.5v15"/>
    </svg>
  );
}
export default KeyTabIcon;
