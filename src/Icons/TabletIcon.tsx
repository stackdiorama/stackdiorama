import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function TabletIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M12 17.8h.01"/>
    </svg>
  );
}
export default TabletIcon;
