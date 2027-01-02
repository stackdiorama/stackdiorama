import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function EuroIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M18.5 5.5A8.5 8.5 0 1 0 18.5 18.5"/><path d="M4 10h9M4 14h9"/>
    </svg>
  );
}
export default EuroIcon;
