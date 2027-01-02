import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function LyricsIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M5 4h14v16H5Z"/><path d="M8.5 9h7M8.5 13h7M8.5 17h4"/>
    </svg>
  );
}
export default LyricsIcon;
