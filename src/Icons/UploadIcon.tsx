import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function UploadIcon({ size, width, height, ...props }: IconProps) {
  return (<svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}><path d="M12 16V4M6 10l6-6 6 6"/><path d="M4 20h16"/></svg>);
}
export default UploadIcon;
