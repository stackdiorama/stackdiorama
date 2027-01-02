import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function FingerprintIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M12 11a2.5 2.5 0 0 0-2.5 2.5c0 2-.2 4-.6 5.5"/><path d="M14.5 13.5c0 2.8-.3 5.6-1 8"/><path d="M6.2 20.5c.5-2 .8-4.3.8-7a5 5 0 0 1 10 0c0 2 .1 3.8.4 5.5"/><path d="M3.5 12.5a8.5 8.5 0 0 1 15-5.6"/><path d="M20.5 12.5c0 1.8.1 3.5.3 5"/>
    </svg>
  );
}
export default FingerprintIcon;
