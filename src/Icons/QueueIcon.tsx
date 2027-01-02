import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function QueueIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M4 6h16M4 12h10M4 18h10"/><path d="M17 14v7M13.5 17.5h7"/>
    </svg>
  );
}
export default QueueIcon;
