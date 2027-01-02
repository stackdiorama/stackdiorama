import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function KeyArrowLeftIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M20 12H4m0 0 6-6m-6 6 6 6"/>
    </svg>
  );
}
export default KeyArrowLeftIcon;
