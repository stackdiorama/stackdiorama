import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function LaptopIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <rect x="5" y="5" width="14" height="10" rx="1.5"/><path d="M3 19h18l-1.2-3H4.2Z"/>
    </svg>
  );
}
export default LaptopIcon;
