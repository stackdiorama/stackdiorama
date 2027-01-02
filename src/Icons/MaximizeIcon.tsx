import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function MaximizeIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/>
    </svg>
  );
}
export default MaximizeIcon;
