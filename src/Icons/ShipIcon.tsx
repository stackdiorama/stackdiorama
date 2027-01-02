import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function ShipIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M3 17h18l-2.2 4H5.2L3 17Z"/><path d="M6 17v-4h12v4"/><path d="M9 13V9h6v4"/><path d="M15 9V5h3v4"/><path d="M9 15.5h.01M12 15.5h.01M15 15.5h.01"/>
    </svg>
  );
}
export default ShipIcon;
