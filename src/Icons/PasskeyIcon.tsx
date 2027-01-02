import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function PasskeyIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="9" cy="8" r="3.2"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0"/><circle cx="16.5" cy="15.5" r="2.8"/><path d="m18.5 17.5 2.5 2.5M19.7 18.7l1.3-1.3"/>
    </svg>
  );
}
export default PasskeyIcon;
