import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function BookmarkIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <path d="M6 3.5h12V21l-6-4.5L6 21Z"/>
    </svg>
  );
}
export default BookmarkIcon;
