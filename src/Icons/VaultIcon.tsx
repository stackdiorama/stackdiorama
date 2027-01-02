import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function VaultIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="3" y="4" width="18" height="15" rx="2"/><circle cx="12" cy="11.5" r="4.5"/><path d="M12 7v2M12 14v2M7.5 11.5h2M14.5 11.5h2M6 19v2M18 19v2"/>
    </svg>
  );
}
export default VaultIcon;
