import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function KeyIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="8" cy="14" r="4.5"/><path d="m11.5 10.5 8-8M16 6l3 3M13.5 8.5l2.5 2.5"/>
    </svg>
  );
}
export default KeyIcon;
