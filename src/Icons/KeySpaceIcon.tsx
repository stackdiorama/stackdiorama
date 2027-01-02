import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function KeySpaceIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M3.5 8.5v8h17v-8"/>
    </svg>
  );
}
export default KeySpaceIcon;
