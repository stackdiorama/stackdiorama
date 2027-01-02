import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function SpeakerIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="6" y="3" width="12" height="18" rx="2"/><circle cx="12" cy="14.5" r="3.6"/><circle cx="12" cy="7.5" r="1.3"/>
    </svg>
  );
}
export default SpeakerIcon;
