import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function KeyOptionIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M3.5 17.5h5l7-11h5"/>
    </svg>
  );
}
export default KeyOptionIcon;
