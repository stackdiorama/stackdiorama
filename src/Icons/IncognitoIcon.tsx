import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function IncognitoIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M6 11a6 6 0 0 1 12 0"/><path d="M3 11h18"/><circle cx="8" cy="16.5" r="2.8"/><circle cx="16" cy="16.5" r="2.8"/><path d="M10.8 16.5h2.4"/>
    </svg>
  );
}
export default IncognitoIcon;
