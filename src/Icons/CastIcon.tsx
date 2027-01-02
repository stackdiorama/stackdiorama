import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function CastIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M4 5h16v13h-6"/><path d="M4 16a4 4 0 0 1 4 4M4 12.5A7.5 7.5 0 0 1 11.5 20"/><circle cx="5" cy="19" r="1.2" fill="currentColor" stroke="none"/>
    </svg>
  );
}
export default CastIcon;
