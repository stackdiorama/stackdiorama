import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function TrendingUpIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>
    </svg>
  );
}
export default TrendingUpIcon;
