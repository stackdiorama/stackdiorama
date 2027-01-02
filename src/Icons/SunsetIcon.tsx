import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function SunsetIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M12 10V2" /><path d="m4.9 10.9 1.4 1.4" /><path d="M2 18h2" /><path d="M20 18h2" /><path d="M19.1 10.9l-1.4 1.4" /><path d="M22 22H2" /><path d="m16 6-4 4-4-4" /><path d="M16 18a4 4 0 0 0-8 0" />
    </svg>
  );
}
export default SunsetIcon;
