import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function AwardIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="12" cy="9" r="5.5"/><path d="m8.8 13.5-2 7.5 5.2-3 5.2 3-2-7.5"/>
    </svg>
  );
}
export default AwardIcon;
