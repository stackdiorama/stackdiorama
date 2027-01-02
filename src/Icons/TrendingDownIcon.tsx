import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function TrendingDownIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="m3 7 6 6 4-4 8 8"/><path d="M15 17h6v-6"/>
    </svg>
  );
}
export default TrendingDownIcon;
