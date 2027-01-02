import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function ChartPieIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M12 3a9 9 0 1 0 9 9h-9Z"/><path d="M15 2.5A9 9 0 0 1 21.5 9H15Z"/>
    </svg>
  );
}
export default ChartPieIcon;
