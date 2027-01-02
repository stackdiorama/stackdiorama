import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function WatchIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="12" cy="12" r="6"/><path d="M12 9v3l2 1.5M9.5 6.5 10 3h4l.5 3.5M9.5 17.5 10 21h4l.5-3.5"/>
    </svg>
  );
}
export default WatchIcon;
