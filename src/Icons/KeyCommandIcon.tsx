import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function KeyCommandIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="8.8" y="8.8" width="6.4" height="6.4"/><circle cx="6.8" cy="6.8" r="2.6"/><circle cx="17.2" cy="6.8" r="2.6"/><circle cx="6.8" cy="17.2" r="2.6"/><circle cx="17.2" cy="17.2" r="2.6"/>
    </svg>
  );
}
export default KeyCommandIcon;
