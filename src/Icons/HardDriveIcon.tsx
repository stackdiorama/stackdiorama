import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function HardDriveIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M5 4h14l2 9a3 3 0 0 1-3 4H6a3 3 0 0 1-3-4Z"/><path d="M3 13h6l1.5 2.5h3L15 13h6"/><circle cx="17.5" cy="16.5" r=".8" fill="currentColor" stroke="none"/>
    </svg>
  );
}
export default HardDriveIcon;
