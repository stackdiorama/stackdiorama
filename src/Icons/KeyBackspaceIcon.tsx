import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function KeyBackspaceIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="m9 7-5 5 5 5"/><path d="m13 8.5 7 7m0-7-7 7"/>
    </svg>
  );
}
export default KeyBackspaceIcon;
