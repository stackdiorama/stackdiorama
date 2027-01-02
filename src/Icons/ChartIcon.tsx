import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function ChartIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>
    </svg>
  );
}
export default ChartIcon;
