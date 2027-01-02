import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
export function PodcastIcon({ size, width, height, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size ?? "1em"} height={height ?? size ?? "1em"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...safeIconProps(props)}>
      <circle cx="12" cy="11" r="2"/><path d="M7.5 15.5a6.4 6.4 0 0 1 0-9M16.5 6.5a6.4 6.4 0 0 1 0 9M5 18a10 10 0 0 1 0-14M19 4a10 10 0 0 1 0 14M12 13v8"/>
    </svg>
  );
}
export default PodcastIcon;
