import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function SailboatIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M12 3v13"/><path d="M12 3 6 13h6"/><path d="m12 7 5 6h-5"/><path d="M3 17h18l-2.5 4h-13L3 17Z"/>
    </svg>
  );
}
export default SailboatIcon;
