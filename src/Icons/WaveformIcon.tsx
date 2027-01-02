import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function WaveformIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M3 12h2M7 8v8M11 5v14M15 8v8M19 10v4M21.5 12H21"/>
    </svg>
  );
}
export default WaveformIcon;
