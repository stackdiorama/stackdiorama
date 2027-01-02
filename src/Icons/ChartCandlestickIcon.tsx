import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function ChartCandlestickIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M7 3v3M7 15v6M12 5v2M12 13v6M17 2v4M17 14v7"/><rect x="5" y="6" width="4" height="9" rx=".8"/><rect x="10" y="7" width="4" height="6" rx=".8"/><rect x="15" y="6" width="4" height="8" rx=".8"/>
    </svg>
  );
}
export default ChartCandlestickIcon;
