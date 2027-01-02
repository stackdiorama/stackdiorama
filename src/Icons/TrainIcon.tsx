import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function TrainIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="5" y="3" width="14" height="13" rx="2"/><path d="M5 11h14"/><path d="M8.5 13.5h.01M15.5 13.5h.01"/><path d="m8 19-2.5 2M16 19l2.5 2M8 16l-1 3M16 16l1 3"/>
    </svg>
  );
}
export default TrainIcon;
