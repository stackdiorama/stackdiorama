import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function ZapIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M13 2 4 14h6l-1 8 9-12h-6Z"/>
    </svg>
  );
}
export default ZapIcon;
