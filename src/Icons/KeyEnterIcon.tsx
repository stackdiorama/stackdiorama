import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function KeyEnterIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M20 4.5v8a3 3 0 0 1-3 3H6"/><path d="m10 11-4.5 4.5L10 20"/>
    </svg>
  );
}
export default KeyEnterIcon;
