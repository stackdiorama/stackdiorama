import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function MonitorIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="3" y="4" width="18" height="13" rx="2"/><path d="M9 21h6M12 17v4"/>
    </svg>
  );
}
export default MonitorIcon;
