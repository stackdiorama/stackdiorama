import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function UmbrellaIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M12 2v2" /><path d="M21 13a9 9 0 0 0-18 0Z" /><path d="M12 13v6a3 3 0 0 0 6 0" />
    </svg>
  );
}
export default UmbrellaIcon;
