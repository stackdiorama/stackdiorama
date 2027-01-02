import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function HotelIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M4 21V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v16"/><path d="M2 21h20"/><path d="M17 9h3a2 2 0 0 1 2 2v10"/><path d="M9 21v-4h4v4"/><path d="M8 7h.01M12 7h.01M8 11h.01M12 11h.01"/>
    </svg>
  );
}
export default HotelIcon;
