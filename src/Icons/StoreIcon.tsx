import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function StoreIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M4.5 10 6 4h12l1.5 6a3.4 3.4 0 0 1-6.7.6A3.4 3.4 0 0 1 6 10.6 3.4 3.4 0 0 1 4.5 10Z"/><path d="M6 13.5V20h12v-6.5M10 20v-4h4v4"/>
    </svg>
  );
}
export default StoreIcon;
