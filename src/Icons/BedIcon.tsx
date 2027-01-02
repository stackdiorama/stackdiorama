import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function BedIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M2 20v-9"/><path d="M2 15h20v5"/><path d="M2 15v-2a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2"/><path d="M5 11V8a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3"/>
    </svg>
  );
}
export default BedIcon;
