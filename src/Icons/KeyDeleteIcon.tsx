import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function KeyDeleteIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="m4 8.5 7 7m0-7-7 7"/><path d="m15 7 5 5-5 5"/>
    </svg>
  );
}
export default KeyDeleteIcon;
