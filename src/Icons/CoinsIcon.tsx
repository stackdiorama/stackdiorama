import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function CoinsIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="9" cy="9" r="6"/><path d="M14.5 5.6A6 6 0 1 1 9 15.5M9 6.5v5M7.6 8c.3-.7 2.5-.7 2.8 0 .3.8-2.5 1-2.5 2 0 .9 2.3.8 2.6 0"/>
    </svg>
  );
}
export default CoinsIcon;
