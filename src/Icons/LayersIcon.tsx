import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function LayersIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 13 9 5 9-5"/>
    </svg>
  );
}
export default LayersIcon;
