import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function KeyShiftIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M12 3.5 19 11h-4v9.5H9V11H5Z"/>
    </svg>
  );
}
export default KeyShiftIcon;
