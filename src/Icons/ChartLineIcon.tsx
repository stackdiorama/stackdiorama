import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function ChartLineIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M3 3v18h18"/><path d="m6 15 4-5 3.5 3L19 7"/><circle cx="6" cy="15" r=".8" fill="currentColor" stroke="none"/><circle cx="10" cy="10" r=".8" fill="currentColor" stroke="none"/><circle cx="13.5" cy="13" r=".8" fill="currentColor" stroke="none"/><circle cx="19" cy="7" r=".8" fill="currentColor" stroke="none"/>
    </svg>
  );
}
export default ChartLineIcon;
