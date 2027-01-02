import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function FolderIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M3.5 6.5A1.5 1.5 0 0 1 5 5h4l2.5 3h7A1.5 1.5 0 0 1 20 9.5v8A1.5 1.5 0 0 1 18.5 19h-13A1.5 1.5 0 0 1 4 17.5v-11Z"/>
    </svg>
  );
}
export default FolderIcon;
