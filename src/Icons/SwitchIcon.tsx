import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function SwitchIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="3" y="7" width="18" height="10" rx="5"/><circle cx="16.5" cy="12" r="3" fill="currentColor" stroke="none"/>
    </svg>
  );
}
export default SwitchIcon;
