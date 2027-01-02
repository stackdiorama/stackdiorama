import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function RefreshIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M20 12a8 8 0 1 1-2.3-5.6M20 3v4.5h-4.5"/>
    </svg>
  );
}
export default RefreshIcon;
